# Verifikasi di TypeScript (16:9, 3:56)

Versi sederhana dari video 24 Des: bedanya unit test dan formal verification, caranya di TypeScript, dan cara memeriksa yang lain. Satu contoh (`hargaAkhir`) dari awal sampai akhir. Suara: Gemini-TTS. Animasi: `remotion/src/verifikasi/` (memakai `remotion/src/formal/lib.tsx`).

`contoh/` berisi kode di video dan keluaran aslinya (vitest, fast-check, tsc, Dafny 4.11.0, dan hasil terjemahan JavaScript yang dipanggil lewat `jembatan.cjs`).

Render dari `remotion/`:

```bash
npx remotion render src/verifikasi/index.tsx VerifikasiTypescript ../dates/2026-12-25/verifikasi-typescript/out/video.mp4 --public-dir=../dates/2026-12-25/verifikasi-typescript --crf=17
```
