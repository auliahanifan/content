"""Ratakan tempo narasi Gemini: jeda > 0,42 dtk dipotong, tiap paragraf dipercepat ke TARGET kata/dtk (maks MAXT), lalu timestamp Whisper ulang.
Pakai dari folder video, setelah tts-gemini.sh: python tts/rapikan.py"""
import glob, json, os, re, subprocess, difflib
import numpy as np, soundfile as sf
TARGET, MAXT, JEDA, GAP, SR = 2.4, 1.18, 0.42, 0.6, 24000
prefix, outdir = 'tts/final', 'tts'
paras = [re.sub(r'\s+', ' ', p).strip() for p in open('tts/final.txt').read().split('\n\n') if p.strip()]
info, chunks, t = [], [], 0.0
for i, p in enumerate(paras):
    f = max(glob.glob(f'tts/.gemini-cache/{i:02d}-*.wav'), key=os.path.getmtime)
    a, _ = sf.read(f, dtype='float32')
    h = int(.02 * SR); n = len(a) // h
    rms = np.sqrt((a[:n * h].reshape(n, h) ** 2).mean(1)); quiet = rms < 0.006
    keep, run = [], 0
    for k in range(n):
        run = run + 1 if quiet[k] else 0
        if run <= JEDA / .02: keep.append(a[k * h:(k + 1) * h])
    b = np.concatenate(keep); w = len(p.split())
    r = min(MAXT, max(1.0, TARGET / (w / (len(b) / SR))))
    sf.write('/tmp/in.wav', b, SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/in.wav', '-af', f'atempo={r:.3f}', '-ar', str(SR), '/tmp/out.wav'], check=True)
    c, _ = sf.read('/tmp/out.wav', dtype='float32'); d = len(c) / SR
    print(f'{i:2d} {len(a)/SR:5.1f} -> jeda {len(b)/SR:5.1f} -> x{r:.2f} {d:5.1f} dtk {w/d:.2f} k/d')
    info.append({'text': p, 'start': round(t, 3), 'end': round(t + d, 3)}); chunks += [c, np.zeros(int(GAP * SR), 'float32')]; t += d + GAP
sf.write('/tmp/f.wav', np.concatenate(chunks), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/f.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100', '-b:a', '192k', prefix + '.mp3'], check=True)
json.dump(info, open(prefix + '.paras.json', 'w'), ensure_ascii=False, indent=1); print('total', t)
src = open('/home/user/content/.claude/skills/video-faceless/scripts/gemini_tts.py').read().split('# ---------- 2.')[1].split('\n', 1)[1]
src = src.replace("    sw = p['text'].split()", "    print('~', ' '.join(w[0] for w in hw))\n    sw = p['text'].split()", 1)
exec(src)
