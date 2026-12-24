# Formal verification (16:9, 5:50)

Video penjelasan untuk programmer pemula-menengah. Suara: Gemini-TTS (Zubenelgenubi). Animasi: `remotion/src/formal/`.

- `tts/final.txt`: naskah. `tts/rapikan.py`: meratakan tempo setelah `tts-gemini.sh`.
- `contoh/`: semua kode yang tampil di video, beserta keluaran aslinya (pytest, TLC untuk TLA+, Lean 4.15.0).
- `subtitle.srt`: subtitle untuk YouTube.

Render dari `remotion/`:

```bash
npx remotion render src/formal/index.tsx FormalVerification ../dates/2026-12-24/formal-verification/out/video.mp4 --public-dir=../dates/2026-12-24/formal-verification --crf=17
```

Jumlah keadaan versi aman (TLC): 2 penarikan 4, 3 penarikan 8, 5 penarikan 32, 8 penarikan 256, 10 penarikan 1.024.

Sumber:
- AWS: https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf
- seL4: https://sel4.systems/Verification/assumptions.html
- AI menulis kode dan bukti: https://arxiv.org/abs/2509.22908
