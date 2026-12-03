#!/usr/bin/env python3
"""Suara alternatif: Gemini-TTS (Google Cloud Text-to-Speech) + timestamp kata Whisper.

Pakai (lewat tts-gemini.sh):
    tts-gemini.sh tts/final.txt tts/final
Keluaran sama dengan tts-omni.sh, jadi /video-karakter tidak perlu diubah:
    tts/final.mp3, tts/words.json, tts/final.paras.json, tts/.gemini-cache/

Kredensial: GOOGLE_ADC_JSON_B64 (authorized_user ADC, base64) atau GOOGLE_APPLICATION_CREDENTIALS.
Kunci API saja tidak cukup untuk model Gemini-TTS (butuh izin Vertex AI).
Opsi env: VOICE (default Zubenelgenubi, paling mirip contoh suara Aulia per 3 Des 2026),
          MODEL (gemini-2.5-pro-tts), STYLE (instruksi gaya), TEMPO (atempo setelah sintesis, default 1.0),
          GAP (jeda antarparagraf, 0.28), WHISPER (small)."""
import base64, hashlib, json, os, re, subprocess, sys, time, difflib, urllib.request, urllib.parse
import numpy as np, soundfile as sf

txt, prefix = sys.argv[1], sys.argv[2]
VOICE = os.environ.get('VOICE', 'Zubenelgenubi')
MODEL = os.environ.get('MODEL', 'gemini-2.5-pro-tts')
STYLE = os.environ.get('STYLE', 'Bicara dalam bahasa Indonesia seperti engineer asal Jogja yang menjelaskan ke teman: '
                       'santai, hangat, yakin, tempo agak cepat dan lancar, tidak seperti penyiar atau iklan.')
TEMPO = float(os.environ.get('TEMPO', '1.0'))
GAP = float(os.environ.get('GAP', '0.28'))
SR = 24000
outdir = os.path.dirname(os.path.abspath(prefix))
cache = os.path.join(outdir, '.gemini-cache'); os.makedirs(cache, exist_ok=True)

def token():
    b64 = os.environ.get('GOOGLE_ADC_JSON_B64')
    d = json.loads(base64.b64decode(b64)) if b64 else json.load(open(os.environ['GOOGLE_APPLICATION_CREDENTIALS']))
    if d.get('type') != 'authorized_user':
        sys.exit('Hanya ADC authorized_user yang didukung skrip ini.')
    body = urllib.parse.urlencode({'client_id': d['client_id'], 'client_secret': d['client_secret'],
                                   'refresh_token': d['refresh_token'], 'grant_type': 'refresh_token'}).encode()
    return json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', body))['access_token'], d.get('quota_project_id')

paras = [re.sub(r'\[[^\]]*\]', '', p).strip() for p in open(txt).read().split('\n\n')]
paras = [re.sub(r'\s+', ' ', p) for p in paras if p]

tok = None
def synth(text):
    global tok
    if tok is None: tok = token()
    body = {'input': {'prompt': STYLE, 'text': text},
            'voice': {'languageCode': 'id-ID', 'name': VOICE, 'modelName': MODEL},
            'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': SR}}
    hdr = {'Authorization': 'Bearer ' + tok[0], 'Content-Type': 'application/json'}
    if tok[1]: hdr['x-goog-user-project'] = tok[1]
    for i in range(6):
        try:
            rq = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', json.dumps(body).encode(), hdr)
            return base64.b64decode(json.load(urllib.request.urlopen(rq, timeout=300))['audioContent'])
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == 5: raise
            time.sleep(20 * (i + 1))

def trim(a, th=0.012):
    idx = np.where(np.abs(a) > th)[0]
    if not len(idx): return a
    return a[max(0, idx[0] - int(0.01 * SR)):min(len(a), idx[-1] + int(0.025 * SR))]

# ---------- 1. Gemini-TTS per paragraf (cache per isi + pengaturan) ----------
pieces = []
for i, p in enumerate(paras):
    key = hashlib.sha1(f'{p}|{VOICE}|{MODEL}|{STYLE}|{TEMPO}'.encode()).hexdigest()[:12]
    c = f'{cache}/{i:02d}-{key}.wav'
    if not os.path.exists(c):
        raw = f'{cache}/raw-{key}.wav'
        open(raw, 'wb').write(synth(p))
        if TEMPO != 1.0:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'atempo={TEMPO}', '-ar', str(SR), c], check=True)
            os.remove(raw)
        else:
            os.replace(raw, c)
        a, _ = sf.read(c); sf.write(c, trim(a.astype(np.float32)), SR)
        print(f'paragraf {i+1}/{len(paras)} dibuat ({VOICE})', flush=True)
    a, sr = sf.read(c)
    pieces.append(a.astype(np.float32))

info, chunks, t = [], [], 0.0
for p, a in zip(paras, pieces):
    d = len(a) / SR
    info.append({'text': p, 'start': round(t, 3), 'end': round(t + d, 3)})
    chunks += [a, np.zeros(int(GAP * SR), dtype=np.float32)]; t += d + GAP
wav = f'{prefix}.wav'
sf.write(wav, np.concatenate(chunks), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
                '-ar', '44100', '-b:a', '192k', f'{prefix}.mp3'], check=True)
os.remove(wav)
json.dump(info, open(f'{prefix}.paras.json', 'w'), ensure_ascii=False, indent=1)
nw = sum(len(p['text'].split()) for p in info)
print(f'audio {round(t - GAP, 1)} dtk, {nw} kata ({nw / (t - GAP):.2f} kata/dtk) -> {prefix}.mp3', flush=True)

# ---------- 2. Timestamp kata: Whisper per paragraf, dicocokkan ke kata naskah (sama dengan omni_tts.py) ----------
import librosa
from faster_whisper import WhisperModel
y, _ = librosa.load(f'{prefix}.mp3', sr=16000)
wm = WhisperModel(os.environ.get('WHISPER', 'small'), device='cpu', compute_type='int8')
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
out, total, cocok = [], 0, 0
for p in info:
    s0, s1 = p['start'], p['end']
    segs, _ = wm.transcribe(y[int(s0 * 16000):int((s1 + 0.15) * 16000)], language='id', word_timestamps=True,
                            initial_prompt=' '.join(sorted({w for w in p['text'].split() if w[:1].isupper()})))
    hw = [(w.word.strip(), w.start + s0, w.end + s0) for sg in segs for w in sg.words]
    sw = p['text'].split(); times = [None] * len(sw)
    sm = difflib.SequenceMatcher(a=[norm(w) for w in sw], b=[norm(w[0]) for w in hw], autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1): times[i1 + k] = hw[j1 + k][1:]; cocok += 1
        elif tag == 'replace':
            t0, t1 = hw[j1][1], hw[j2 - 1][2]; n = i2 - i1
            for k in range(n): times[i1 + k] = (t0 + (t1 - t0) * k / n, t0 + (t1 - t0) * (k + 1) / n)
    for i in range(len(sw)):
        if times[i]: continue
        a = next((times[k][1] for k in range(i - 1, -1, -1) if times[k]), s0)
        j = next((k for k in range(i + 1, len(sw)) if times[k]), None)
        b = times[j][0] if j is not None else s1
        n = (j if j is not None else len(sw)) - i
        times[i] = (a, a + (b - a) / n)
    total += len(sw)
    out += [[w, round(a, 2), round(b, 2)] for w, (a, b) in zip(sw, times)]
for i in range(1, len(out)):
    out[i][1] = max(out[i][1], out[i - 1][1]); out[i][2] = max(out[i][2], out[i][1] + 0.05)
json.dump(out, open(os.path.join(outdir, 'words.json'), 'w'), ensure_ascii=False)
print(f'{len(out)} kata ({cocok}/{total} cocok langsung dengan Whisper), selesai {out[-1][2]} dtk -> words.json')
