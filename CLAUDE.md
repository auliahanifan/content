# Content

Video konten (Reels/TikTok) per tanggal di `dates/<YYYY-MM-DD>/`. Proyek HyperFrames dan hasil render ada di folder tanggal itu. Footage mentah (MOV/MP4) ditaruh di folder tanggal itu juga, tetapi di-gitignore: simpan salinannya di luar git.

## Google Sheet content bank

https://docs.google.com/spreadsheets/d/1CWo1QCbJv_W-4L2AV5qGU3S-1JWf1CqdR0GMVnZyYMY/edit (`contentBank - aulia rahman`)

Dipakai oleh `/ide-konten`, `/ide-threads`, `/naskah`, `/challenge`, `/arsip`, dan `/belajar` (tab `Performa` dan `Pelajaran`: angka post yang sudah tayang dan aturan hasil evaluasinya). Tab: `Talking Head`, `Naskah`, `Fakta`, serta arsipnya `ArchiveTH` (dari Talking Head) dan `ArchiveN` (dari Naskah), tab `/ide-threads` (`Threads`, `Akun Threads`, `Kata Kunci Threads`), dan tab bantu tersembunyi `Cari`. Pakai link ini; tidak perlu mencari di Drive.

Tab arsip bisa berisi puluhan ribu baris. Jangan pernah membacanya penuh. Pakai query rumus di tab tersembunyi `Cari` sesuai `.claude/skills/arsip/references/baca-arsip-hemat.md`, lalu baca hanya baris yang cocok.

## Mesin konten (sejak 16 Des 2026)

Tujuan Aulia: video Reels/TikTok dengan views ratusan ribu, diproduksi otomatis. Loop harian (WIB): `/belajar` 04.30, lalu `/auto-post` 05.30, 10.30, 15.30 yang menjadwalkan ke slot 07.00, 12.00, 17.00. Rancangan, kuota, dan tabel keputusan: `.claude/skills/auto-post/references/mesin.md`; dasar dan angka: `dates/2026-12-16/mesin-konten.md`.

- **Pelajaran mengalir lewat tab `Arah`** di sheet (ditulis `/belajar`, dibaca tiap putaran `/auto-post`, `/ide-konten`, `/hook`). Run terjadwal bekerja di branch sesi yang tidak otomatis masuk `main`, jadi commit skill dari run tidak pernah sampai ke run berikutnya; Arah yang menjembatani.
- **Run terjadwal tidak mengubah kode atau skill.** `/auto-post` hanya commit `dates/<tgl>/<slug>/` ke branch sesinya; `/belajar` menaruh usulan skill di branch `belajar/<tgl>` untuk digabung Aul. Kode baru (ilustrasi, elemen) masuk lewat sesi manual ke `main`.
- **Kanal utama mesin: Instagram Reels @auliarahmanhf** (Aulia, 16 Des 2026; suara AI bawaan cukup, label AI tetap). Angka Reels yang menentukan ide, acuan, dan deteksi terobosan; video yang sama ikut ke TikTok bila `ikut_tiktok = ya` di tab Arah. Jalur utas Threads (`auto-post/references/threads.md`, `remotion/scripts/cek-utas.mjs`) ada tetapi hanya jalan bila Aul menulis `kanal_utama = threads`.
- **Arah views** (Aulia setuju 16 Des 2026): 100 juta views per video sebagai bintang utara, mesin dinilai per tahap di `auto-post/references/mesin.md`. Ekor kanan dikejar lewat Mode ikuti (susulan cepat untuk video terobosan, `remotion/scripts/terobosan.mjs`), slot besar (bukti ≥1 juta), dan YouTube Shorts bila kanalnya terhubung di Buffer.
- **Tujuannya nama + views** (Aulia, 16 Des 2026: "namaku viral"). Views tetap dikejar lewat gerbang bukti permintaan dan sepuluh detik; nama dikejar lewat aset yang sama di setiap video. Setiap video membawa aset nama yang sama (`aulia-brand/references/aset-pembeda.md`): nama lisan "Saya Aulia Rahman." hanya dengan suara Aulia sendiri (suara stok tidak menyebut nama dan tidak memakai "saya"), tanda tangan + "Aulia Rahman" + handle di header, Paper Cutout Aulia, logo seri, "Rumit jadi jelas.", penutup tetap, kartu profil. Kerangka teori di balik aturan ini: `dates/2026-12-16/nama-viral.md`.
- **Run terjadwal tidak bertanya.** Setiap keadaan punya keputusan di `mesin.md`; gerbang gagal berarti slot kosong, bukan ambang turun.

Skill yang dipakai mesin: `auto-post` (Reels utama, Threads opsional), `belajar`, `ide-konten` (default dan `--buru`), `naskah`, `hook`, `challenge`, `aulia-brand`, `video-karakter`, `arsip`. Dipakai manual oleh Aul: `ide-threads`, `video-faceless`, `edit-video-viral`, `talking-head-recut`, skill riset ScrapeCreators (`scrapecreators-api`, `creator-profile-teardown`, `outlier-post-finder`, `trend-discovery`, `comment-mining`, `transcript-intelligence`, `competitor-social-research`, dan sejenisnya), dan keluarga `hyperframes-*`. Skill pihak ketiga yang tidak menyentuh pipeline ini (`social`, `ad-library-teardown`, `influencer-prospecting`, `product-launch-video`, `pr-to-video`, `music-to-video`, `slideshow`, `figma`, `remotion-to-hyperframes`, dan sejenisnya) tidak diubah dan tidak dipanggil mesin.

## ScrapeCreators: pakai proxy instan.ai

Semua skill ScrapeCreators (`scrapecreators-api`, `creator-profile-teardown`, `transcript-intelligence`, `ide-threads`, `belajar`, dan lainnya) memanggil API lewat HTTP. Base URL `https://api.scrapecreators.com` di skill, contoh, atau skrip **harus diganti** dengan `https://api.instan.ai/social`. Path endpoint, query, dan header `x-api-key` tidak berubah. Contoh: `https://api.instan.ai/social/v1/tiktok/profile?handle=...`. Jangan memanggil `api.scrapecreators.com` langsung.

## Transkripsi: pakai Whisper lokal

Model sudah ada di repo ini. **Jangan unduh ulang.**

- Model: `model/ggml-large-v3-turbo.bin` (multibahasa, dipakai untuk bahasa Indonesia)
- CLI: `whisper-cli` (`/opt/homebrew/bin/whisper-cli`)
- Model Whisper bawaan HyperFrames (`small.en` dkk) hanya Inggris. Parakeet tidak mendukung bahasa Indonesia. Jadi pakai model di atas.

```bash
# audio 16 kHz mono dulu
ffmpeg -v error -y -i footage.mov -ar 16000 -ac 1 a.wav
whisper-cli -m model/ggml-large-v3-turbo.bin -l id -nt -f a.wav
# tambahkan --prompt "Meta Muse, WhatsApp, VPN" untuk menjaga ejaan istilah
```

Pelajaran dari proyek `dates/2026-10-01`:

- Timestamp kata dari Whisper tidak akurat dan sering sambung-menyambung. Jangan dipakai untuk menentukan titik potong.
- Untuk memilah retake: potong audio per jeda (`ffmpeg -af silencedetect=noise=-32dB:d=0.22`), transkripsi tiap potongan, lalu pilih take terakhir yang bersih.
- Titik potong akhir ditentukan dari amplitudo (RMS per 20–50 ms), bukan dari timestamp Whisper. Jeda napas sekitar -45 dB, bicara di atas -30 dB.
- Whisper kadang membuang kata awal yang pelan (contoh "Katanya") atau mengarang kata di ujung jendela yang terpotong. Kata yang meragukan harus didengar manusia, jangan ditebak.
- Caption mengikuti yang diucapkan, bukan naskah. Ejaan istilah (Muse, WhatsApp, VPN) dirapikan.

## Render HyperFrames

- Tiap render menulis cache ±3,7 GB di `/private/var/folders/.../T/hyperframes-extract-cache-501`. Bila disk penuh (`ENOSPC`), hapus cache itu. Aman, dibuat ulang otomatis.
- Hasil render ditaruh di `dates/<tanggal>/out/`; proyek `/video-faceless` menulis ke `<proyek>/renders/`. Keduanya sudah di-gitignore.

## Remotion (video karakter)

Studio Remotion bersama ada di `remotion/` (pnpm). Dipakai skill `/video-karakter`; HyperFrames tetap dipakai `/video-faceless` dan `/edit-video-viral`.

- Tiap video = `dates/<tanggal>/<slug>/storyboard.json` (+ `tts/final.mp3`, `tts/words.json`). Tidak ada kode per video; jenis papan baru ditambahkan ke `remotion/src/boards/`.
- Perintah dari `remotion/`: `pnpm studio <folder-video>`, `pnpm still <folder-video> <detik>...`, `pnpm render <folder-video> [--draft]`. Hasil ke `<folder-video>/out/`.
- `scripts/run.mjs` mengarahkan symlink `remotion/public/video` ke folder video aktif. `remotion/public/shared` adalah symlink ke `assets/` (karakter `assets/pixel-aulia/`, logo, `assets/props/`).
- Gaya default **kanvas** v4 Tactile Explainer: dunia Paper Cutout v3 + 1-2 adegan metafora khusus per video (`illus`), bukti asli scrapbook (`evidence`, tangkapan layar dari `.claude/skills/video-faceless/scripts/bukti.mjs`), gerak pegas, hanya yang membantu paham yang bergerak. Dasarnya v3 Paper Cutout (`remotion/src/kanvas/`, skema `.claude/skills/video-karakter/references/kanvas.md`): dunia kertas kraft, kartu krem bertumpuk, judul Fraunces, hook kalimat utuh di lembar kertas sejak frame 0 (benda kunci juga), headline kinetik dua tingkat pengganti caption, **satu elemen di panggung dalam satu waktu**, ilustrasi beranimasi dan simulasi chat, kamera pelan, Paper Cutout Aulia (`assets/paper-cutout-aulia/`) dengan gerak idle, SFX minimal (`pop`, `tick`, `soft-hit` di `remotion/public/sfx/v2/`), rekaman layar asli dalam bingkai HP untuk tutorial (`<folder-video>/rekam/`). Dasar keputusan: `dates/2026-11-04/riset-hisvill.md`.
- Tempo standar (revisi 15 Des 2026, `dates/2026-12-15/riset-hisvill-semua-reels.md`): durasi mengikuti muatan, tutorial 90-150 detik (220-380 kata), penjelasan 80-130 detik; yang dipangkas pengulangan dan kalimat pengaman, bukan langkah dan contoh. Detail sekunder dan sumber di layar dan caption. Suara SPEED 1,0 (±2,5 kata/dtk), satu perubahan visual per kalimat, hook terbaca utuh di frame 0, rekaman layar asli untuk tutorial. Jenis isi menentukan views: cara bikin/pakai di aplikasi yang sudah dipakai penonton menang, berita kalah (lihat `ide-konten`). Sampai tiga video per hari di slot 07.00, 12.00, 17.00 WIB dengan jeda minimal 4,5 jam (`auto-post`, kenop di tab `Arah`).
- **Sepuluh detik pertama (sejak 16 Des 2026, `dates/2026-12-15/riset-retensi-10-detik.md`):** langkah atau hasil pertama terucap sebelum detik 10, tanpa syarat, batasan, bantahan hook, pengecil taruhan, atau rujukan sumber lisan di antara kalimat pertama dan langkah itu. Gerbang otomatis: `node remotion/scripts/cek-awal.mjs --naskah -` untuk teks naskah (dipakai `/naskah` sebelum menulis ke sheet), `pnpm cek <folder-video>` untuk video (dipanggil otomatis oleh `pnpm render`, yang berhenti bila gagal; lewati hanya dengan `--paksa`). `--avg <detik>` membaca kalimat di titik rata-rata tonton untuk `/belajar`.
- **Suara default produksi manual di Mac: OmniVoice lokal** (sejak 22 Nov 2026; sesi cloud dan `/auto-post` memakai ElevenLabs Reza lewat `tts.sh` karena tidak ada model lokal), klon suara Aulia dari `assets/voice/aulia-ref.wav` + `.txt`. `.claude/skills/video-faceless/scripts/tts-omni.sh tts/final.txt tts/final` → `final.mp3` + `words.json` (timestamp Whisper). Pasang sekali: `setup-voice.sh` (venv `.venv-voice/`, di-gitignore). Tanpa kunci API; di CPU ±15x durasi audio. Bobot model CC-BY-NC (non-komersial). Di luar sesi cloud, ElevenLabs (`tts.sh`) hanya cadangan bila diminta. Detail: `.claude/skills/video-faceless/references/suara.md`.
- Posting Instagram dan TikTok lewat Buffer: **pasang label konten AI** (`isAiGenerated: true`) selama suara atau visual dibuat AI (Aulia, 16 Des 2026: "its fine pakai label AI"; menggantikan aturan lama "jangan pasang label"). Dasarnya kebijakan Meta 2 Des 2026: konten realistis buatan AI yang wajib berlabel tetapi tidak dilabeli bisa tidak direkomendasikan ke non-follower (`dates/2026-12-14/label-ai-instagram/`).
- Gaya opsional **game** (`"style": "game"` atau storyboard `scenes`): dunia pixel game, papan RPG, interupsi epik anime. Untuk konten hiburan. SFX 8-bit dibuat ulang dengan `remotion/scripts/sfx8bit.sh`.
- Lisensi: Remotion gratis untuk individu (konten personal brand). Bila dipakai atas nama perusahaan dengan lebih dari 3 orang, perlu company license.

## Aset turunan (tidak di-commit)

`dates/<tanggal>/muse-video/assets/take.mp4` dan `take-cut.webm` dibuat dari footage mentah dan ada di `.gitignore`. Buat ulang bila hilang:

```bash
cd dates/<tanggal>/muse-video
ffmpeg -y -i ../IMG_XXXX.MOV -c copy assets/take.mp4
npx hyperframes remove-background assets/take.mp4 -o assets/take-cut.webm   # ±10 menit, mengunduh model sekali
```
