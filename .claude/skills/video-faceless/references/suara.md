# Suara Aulia

## Default: OmniVoice lokal (sejak 22 Nov 2026)

- **Perintah:** `scripts/tts-omni.sh tts/final.txt tts/final` → `tts/final.mp3` + `tts/words.json` (+ `tts/final.paras.json`). Satu perintah, tanpa kunci API, tanpa biaya per pemakaian.
- **Pasang sekali:** `scripts/setup-voice.sh` membuat `.venv-voice/` di root repo (Mac: torch MPS; Linux tanpa GPU: torch CPU). Model OmniVoice (±3 GB) dan Whisper `small` diunduh dari Hugging Face saat pertama dipakai.
- **Cara kerja:** OmniVoice (k2-fsa) mengklon suara dari contoh pendek, langsung bicara bahasa Indonesia (data latih ±6.300 jam). Naskah dibuat per paragraf (cache di `tts/.omni-cache/`, jadi mengubah satu paragraf hanya membuat ulang paragraf itu), digabung dengan jeda 0,28 detik, lalu loudnorm -14 LUFS.
- **Timestamp kata dari Whisper** (faster-whisper `small`, per paragraf) yang dicocokkan ke kata naskah; kata yang tidak tertangkap (mis. "Satu." ditulis "1") dibagi rata atau diinterpolasi. Indeks kata = urutan kata naskah, jadi storyboard tetap cocok.
- **Contoh suara:** `assets/voice/aulia-ref.wav` (13 detik) + `aulia-ref.txt` (transkrip persis). Saat ini diambil dari voice over ElevenLabs video 5 Nov 2026, jadi yang ditiru adalah "Aulia versi ElevenLabs". Ganti dengan rekaman asli 10-20 detik (bersih, tanpa musik) dengan nama yang sama untuk hasil yang lebih mirip suara asli; transkripnya harus persis.
- **Kecepatan:** default `SPEED=1.0` (±2,8 kata/dtk, setara standar lama `[confident]` 1,1x). Jangan di atas 1,15.
- **Tag:** `[confident]`, `[curious]`, dll. dibuang otomatis (tidak diucapkan); boleh tetap ada di `final.txt`. OmniVoice tidak memakai tag emosi; nada mengikuti contoh suara.
- **Waktu:** di CPU 4 core ±15x waktu audio (naskah 110 detik ±30 menit). Di Mac Apple Silicon jauh lebih cepat.
- **Hasil uji TH-150 (22 Nov 2026):** kemiripan warna suara dengan ElevenLabs 0,919 (dua rekaman ElevenLabs saling 0,924), kejelasan Whisper terbaik dari semua cara yang dicoba (Seed-VC dari Google Chirp/Gemini, Gemini-TTS asli). Seed-VC dari suara Google ditinggalkan karena intonasinya ikut gaya penyiar Google.
- **Lisensi:** kode OmniVoice Apache 2.0, **bobot model CC-BY-NC (non-komersial)**. Untuk konten yang menjual jasa/produk, putuskan dulu atau ganti mesin.
- Ucapan: tulis angka sebagai kata; kata asing (Claude, effort, API) tes dengar. Ejaan tampilan diatur di caption/headline (`captionFix`/`captionMerge`), bukan lewat teks TTS.

## Alternatif: Gemini-TTS (`scripts/tts-gemini.sh`, sejak 3 Des 2026)

Hanya bila pengguna memintanya. Keluarannya sama dengan `tts-omni.sh` (`final.mp3`, `words.json`, `final.paras.json`), jadi storyboard tidak berubah.
- **Perintah:** `TEMPO=1.18 PY=<python dengan faster-whisper> scripts/tts-gemini.sh tts/final.txt tts/final`. Kredensial dari `GOOGLE_ADC_JSON_B64` (ADC authorized_user); kunci API saja ditolak untuk model Gemini-TTS.
- **Suara default `Zubenelgenubi`:** paling mirip contoh suara Aulia dari 16 suara pria Gemini (uji 3 Des 2026, ECAPA speechbrain: 0,45; Alnilam 0,42; Puck 0,39; dua potongan rekaman Aulia sendiri 0,84; nada 150 Hz vs Aulia 160 Hz). Semua suara bawaan Gemini masih jauh dari suara Aulia.
- **Tempo:** Gemini lebih lambat (±2,4 kata/dtk dengan instruksi gaya santai) dan berubah-ubah antar panggilan. Cek kata/dtk di keluaran; bila di bawah 2,6, percepat `final.mp3` dengan `atempo` dan bagi timestamp `words.json` dengan faktor yang sama (TH-181: 1,08).
- **Gaya:** env `STYLE` (default: engineer Jogja menjelaskan ke teman, santai, hangat, tidak seperti penyiar). Cache per paragraf di `tts/.gemini-cache/` (di-gitignore).

## ElevenLabs suara bawaan (`scripts/tts.sh`), dipakai `/auto-post` sejak 11 Des 2026

`tts.sh` memakai suara bawaan bila `ELEVENLABS_VOICE_ID` kosong: default **Reza - Chill, Clear & Confident** (`2KPPJrKH5OCdxifqqdZe`, pria Indonesia, lafal Claude/AI/Excel baik). Ganti dengan env `ELEVENLABS_VOICE_ID`; kandidat lain: Jeffry `enL2MRep2LslKeCh9PrW`, Dimson `Wl48miSliEp5Wo5dQJ29`, Arya `FL4swkpmqEDckTPKFxHV`. Kemiripan dengan suara Aulia belum diuji. Tes 11 Des: API key lama masih bisa memanggil suara bawaan (HTTP 200 plus alignment).

## ElevenLabs klon suara Aulia (`scripts/tts.sh`), jalur utama `/auto-post` bila diaktifkan (16 Des 2026)

Klon "Aulia Rahman" (kategori cloned) masih tercantum di workspace ElevenLabs yang terhubung (dicek 16 Des 2026), tetapi pemakaiannya lewat API belum dites sejak langganan berhenti. Untuk tujuan "namaku viral", klon ini adalah satu-satunya cara mesin mengucapkan "Saya Aulia Rahman.". **Mengaktifkan:** Aul menyalakan langganan yang mendukung klon, lalu mengisi `ELEVENLABS_AULIA_RAHMAN_VOICEID` dan `SUARA_KLON=aktif` di environment routine (variabel id saja tidak mengaktifkan klon, karena bisa tertinggal dari masa langganan lama). Begitu keduanya terisi, `/auto-post` memakai klon di setiap putaran dan tidak pernah turun ke suara stok (`auto-post` langkah 0). Caption: "Suara Aulia pada video ini dibuat dengan AI." Setiap pemanggilan `tts.sh` menulis id suara yang dipakai ke `<prefix>.voice`. Kunci `ELEVENLABS_API_KEY`, `ELEVENLABS_AULIA_RAHMAN_VOICEID` dari environment atau `.env` (Mac); jangan dicetak/dikomit.
- `scripts/tts.sh tts/final.txt tts/final` lalu `python3 scripts/words.py tts/final.align.json tts/words.json` (timestamp dari alignment ElevenLabs).
- Standar lama (5 Nov 2026): model eleven_v4, stability 0,5 · similarity 1,0 · style 0,2 · tag `[confident]` per paragraf · tempo 1,1x (`TEMPO`). `[energetic]` terdengar kurang mirip (nada +37%): jangan dipakai. `[curious]` di pertanyaan, `[chuckles]` bila lucu.
