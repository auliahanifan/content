---
name: auto-post
description: Alur otomatis satu video Reels/TikTok Aulia Rahman dari nol sampai tayang, tanpa checkpoint manusia. Cari ide (ide-konten), pilih ide Format ucap berlabel produksi cepat dengan Skor Total tertinggi, tulis naskah lewat naskah dan challenge, buat video kanvas lewat video-karakter, lalu posting ke Instagram dan TikTok lewat Buffer di slot tetap 07.00 WIB (atau langsung dengan --sekarang). Gunakan ketika pengguna meminta /auto-post, auto post, posting otomatis, atau satu video dari ide sampai tayang. Tidak untuk format tutorial (butuh rekam layar Aul) dan tidak untuk menjadwalkan atau mengedit post lama.
---

# Auto post

Pengguna sudah menyetujui alur ini: ide → naskah → video → **tayang** di Instagram dan TikTok, dijadwalkan ke slot harian 07.00 WIB sejak 15 Des 2026. Karena tayang tidak bisa ditarik kembali oleh skill, semua kehati-hatian ada di **gerbang** di bawah. Gerbang gagal berarti berhenti dan melapor, bukan menurunkan standar.

Pemakaian: `/auto-post [TH-xxx] [--bank] [--min-skor 45] [--label-ai ya|tidak] [--dry]`
- `TH-xxx`: pakai ide itu, lewati pemilihan (gerbang ide, naskah, dan video tetap berlaku).
- `--bank`: jangan jalankan `/ide-konten`; pilih dari baris `usulan` yang sudah ada. Default: jalankan `/ide-konten` dulu.
- `--min-skor`: ambang Skor Total (default 45, pita layak). Bila skor teratas di bawahnya, tidak ada yang tayang.
- `--label-ai`: default `tidak`, sesuai aturan proyek di `CLAUDE.md`. Lihat bagian "Label AI".
- `--sekarang`: tayang langsung (`shareNow`), tetap dengan syarat tidak ada video lain dalam 3 jam terakhir.
- `--dry`: jalankan sampai `video.mp4` final dan caption, berhenti sebelum unggah ke Buffer.

Satu proses = satu video. Lama total ±1 jam (ide-konten, challenge, suara ElevenLabs hitungan detik, render). Post dijadwalkan ke slot 07.00 WIB berikutnya yang kosong; dengan `--sekarang`, tayang langsung setelah render lolos cek.

## 0. Cek prasyarat (hentikan bila ada yang kurang)
Laporkan semua yang kurang sekaligus, jangan lanjut setengah jalan.
- Buffer: muat dengan ToolSearch "buffer". `get_account` lalu `list_channels`: harus ada **satu** kanal Instagram dan **satu** kanal TikTok yang terhubung. Lebih dari satu per layanan atau tidak ada: berhenti dan minta ID.
- Shell bisa membaca berkas video dan menjangkau internet (unggah ke Buffer lewat PUT, batas 100 MB).
- Suara: ElevenLabs lewat `.claude/skills/video-faceless/scripts/tts.sh` (bukan OmniVoice, jadi tidak perlu Whisper atau model lokal; bisa jalan di sesi cloud). `ELEVENLABS_API_KEY` harus ada. Klon suara Aulia sudah tidak aktif; suara default **Reza** (`2KPPJrKH5OCdxifqqdZe`, pria Indonesia, lafal istilah teknologi baik), ganti lewat env `ELEVENLABS_VOICE_ID`. Tes 1 kalimat pendek dulu; bila HTTP bukan 200, berhenti dan lapor.
- `ffmpeg`, `ffprobe`, `node`, `pnpm`, dan dependensi `remotion/`. Ruang disk cukup (cache render ±3,7 GB).
- Konektor Google Sheets (ToolSearch "google sheets") dan skill `google-workspace` untuk aturan tulis.

## 1. Cari dan pilih ide
1. Kecuali `--bank` atau ID diberikan: jalankan skill `ide-konten` sampai selesai (jendela 14 hari, tulis ke Talking Head).
2. Baca tab Talking Head (jangan baca arsip penuh; aturan di `.claude/skills/arsip/references/baca-arsip-hemat.md`).
3. Kandidat harus memenuhi **semua**:
   - Status `usulan` atau `dipilih`.
   - Format `ucap` (tutorial butuh rekam layar Aul dan tidak bisa otomatis).
   - Produksi (kolom AA) `cepat`.
   - **Bukan berita murni** (15 Des 2026): Alasan Skor tidak memuat `jenis -10`. Isi berupa berita, fitur baru, ketentuan, insiden, atau peringatan tanpa langkah praktik tidak dipilih otomatis, karena median 207 views di IG (n=13) vs 1.342 untuk cara bikin/pakai (`dates/2026-12-15/riset-hisvill-semua-reels.md`).
   - Utamakan episode berikutnya dari arc kurikulum yang sedang berjalan bila memenuhi syarat lain.
   - Kolom Padahal tidak memuat `(belum diverifikasi)`.
   - Bila bagian arc dan Episode > 1: episode sebelumnya sudah berstatus `posting`. Episode 1 atau ide lepas boleh.
   - Tidak lolos dobel terhadap post yang sudah tayang (Status `posting`).
4. Urutkan menurut Skor Total (kolom W) menurun; seri: Kesegaran (V) lebih tinggi, lalu ID lebih kecil. Ambil yang teratas.
5. Skor teratas < `--min-skor`: berhenti, laporkan tiga kandidat teratas dan alasan, jangan posting.
6. Ubah Status baris itu ke `dipilih` (baca ulang baris tepat sebelum menulis).

Simpan juga 2 kandidat berikutnya sebagai cadangan untuk gerbang 2.

## 2. Naskah (gerbang fakta)
Jalankan `naskah` mode naskah penuh untuk ID itu: lembar fakta, asah hook (lewat skill `hook`, wajib; uji buta harus dinyatakan sah lewat set kalibrasi, bila tidak sah laporkan di hasil akhir), tulis, challenge teknis, review brand, uji penonton awam, cek klaim. Tanpa jalan pintas.
- **Lolos** bila verdict challenge lolos dan Status sheet menjadi `lolos-challenge`.
- **Gagal** (verdict tidak lolos, padahal ternyata keliru, atau ada "Perlu konfirmasi Aul" yang menyangkut klaim inti): satu putaran perbaikan. Masih gagal: tulis alasannya di Catatan review, kembalikan Status ke `usulan`, pindah ke kandidat cadangan berikutnya. Maksimal 3 kandidat; habis berarti berhenti dan lapor.
- Butir "Perlu konfirmasi Aul" yang hanya soal gaya atau pilihan kata boleh diselesaikan dengan default; yang soal fakta tidak.

## 3. Video
Ikuti `video-karakter` gaya `kanvas`, dalam mode otomatis. Isi dan klaim naskah tidak boleh berubah. Yang diganti dari alur interaktifnya:
- Wawancara dan semua checkpoint persetujuan dilewati. Seri dari kolom Seri baris; logo seri di `assets/<seri>.svg` harus ada, bila tidak berhenti dan lapor.
- Suara (langkah TTS) dibuat dengan `scripts/tts.sh tts/final.txt tts/final` lalu `python3 scripts/words.py tts/final.align.json tts/words.json` (lihat `video-faceless/references/suara.md`, bagian ElevenLabs), bukan `tts-omni.sh`. Tes suara (checkpoint 1) diganti pemeriksaan otomatis: `tts/final.mp3` ada, durasi 45 sampai 150 detik, jumlah kata di `tts/words.json` sama dengan naskah.
- Draf (checkpoint 2) dilewati; langsung render final. Tetap wajib: `pnpm density` exit 0, `pnpm cek ../dates/<tgl>/<slug>` exit 0 (sepuluh detik pertama; `pnpm render` juga berhenti bila gagal, dan `--paksa` **dilarang** di auto-post karena tidak ada manusia yang memeriksa), dan lihat stills (langkah 10 di skill itu) sebelum render.
- Bukti layar (langkah 7) tetap dipakai untuk klaim faktual bila sumbernya bisa dibuka.

Cek akhir `out/video.mp4` (semua harus lolos, bila tidak berhenti dan lapor):
- `ffprobe`: 1080x1920 (9:16), durasi 45 sampai 120 detik, ada trek audio, ukuran ≤ 100 MB (bila lebih, enkode ulang dengan `ffmpeg` bitrate lebih rendah dan cek ulang).
- Volume tidak senyap: `ffmpeg -af volumedetect` mean lebih tinggi dari -40 dB.
- Frame 0 (thumbnail feed), satu frame di detik 0,5, dan satu di tengah dilihat: di frame 0 benda kunci sudah terlihat, kalimat hook terbaca utuh di detik 0,5, tidak terpotong, panggung tengah tidak kosong.

## 4. Caption
Ambil dari tab Naskah (kolom Caption dan Hook cadangan), bukan menulis ulang.
- Bahasa formal saya/Anda, tanpa em dash, `#RumitJadiJelas` ditambah hashtag seri.
- Barang bawa pulang yang dijanjikan naskah (prompt, template, langkah) harus lengkap di caption. Bila belum ada, tambahkan dari naskah; bila tidak mungkin, berhenti.
- Penutup: pertanyaan yang jawabannya bisa jadi episode berikutnya.
- Judul TikTok: hook, maksimal ±90 karakter.

## 5. Label AI
`--label-ai` default `tidak` (aturan `CLAUDE.md`: jangan pasang label AI di posting Instagram lewat Buffer). Skill tidak mengubah aturan itu sendiri.
Selalu tulis di laporan akhir: label yang dipakai, dan catatan bahwa kebijakan Meta 2 Des 2026 mewajibkan label untuk "realistic-sounding audio" buatan AI, sehingga suara ElevenLabs bisa membuat post tidak direkomendasikan ke audiens baru. TikTok punya pengaturan AI-generated sendiri; nilainya mengikuti `--label-ai`. Keputusan tetap di Aul.

## 6. Posting (satu kali, tanpa ulang buta)
1. Cek dobel: `list_posts` di dua kanal itu untuk 24 jam terakhir. Bila ada post dengan caption yang sama atau video yang sama berstatus `sending`, `sent`, atau `scheduled`, jangan posting; lapor.
2. `upload_asset` dengan `file` (nama dan ukuran byte persis) lalu PUT berkas dengan `curl`. Periksa `list_assets` sampai `ready`; `failed` boleh diunggah ulang sekali.
3. **Slot tayang tetap (15 Des 2026).** Satu video per hari, pukul 07.00 WIB. @hisvill menayangkan 57 dari 69 reels di 06.00-07.59 WIB hampir setiap hari; Aulia tayang acak (07.00-23.00), jeda sampai 12 hari, dan tiga video dalam 3,5 jam pada 11 Des (semuanya di bawah 160 views IG). Cek `list_posts` 24 jam ke belakang dan ke depan: bila sudah ada video tayang atau terjadwal di hari itu, jadwalkan ke slot 07.00 WIB hari kosong berikutnya. Jangan pernah dua video dalam 3 jam. Pakai `mode: customScheduled` dengan `dueAt` 07.00 (zona waktu dari `get_account`); `shareNow` hanya bila Aul memintanya untuk proses ini.
4. `create_post` per kanal, mode sesuai butir 3, `schedulingType: automatic`, aset video yang sama:
   - Instagram: `metadata.instagram = { type: "reel", shouldShareToFeed: true, isAiGenerated: <sesuai --label-ai> }`.
   - TikTok: `metadata.tiktok = { title: <judul>, isAiGenerated: <sesuai --label-ai> }`. `isBrandOrganic` dan `isBrandedContent` tetap tidak diisi.
5. `get_post` tiap post sampai `sent` (atau `scheduled` bila dijadwalkan; tunggu sampai ±5 menit, selang 30 detik). `error`: baca pesannya dan laporkan. Buat ulang hanya bila kanal itu **tidak** punya post `sent` atau `sending` dari video ini; maksimal satu kali. Jangan pernah mengedit atau menghapus post lain.
6. Satu platform sukses dan satu gagal: laporkan apa adanya, jangan menyembunyikan.

## 7. Catat dan lapor
- Sheet: ubah Status baris itu ke `posting` hanya untuk platform yang benar-benar `sent` atau `scheduled` (minimal satu; tulis jam tayang di Catatan review). Baca ulang sebelum menulis; jangan menyentuh kolom skor.
- Laporan akhir (ringkas): ID, topik, Skor Total dan pita, seri, durasi video, tautan atau ID post tiap platform beserta statusnya, label AI yang dipakai, kandidat yang gugur beserta alasannya, folder `dates/<tanggal>/<slug>/`.
- Tutup dengan: jalankan `/belajar` 3 sampai 7 hari lagi untuk membaca performanya. Tawarkan (jangan buat otomatis) menjadwalkan skill ini berkala bila satu putaran berhasil.

## Batas keras
- Maksimal satu video per proses; tidak ada loop atau antrean.
- Jangan posting bila ada gerbang yang gagal, ada klaim yang tidak terverifikasi, atau cek video gagal. Tidak ada pengecualian "sudah terlanjur".
- Jangan mengarang pengalaman, hasil tes, atau angka di naskah dan caption (`aulia-brand`).
- Jangan membuat commit, menghapus berkas, atau menjadwalkan sesuatu tanpa diminta. `dates/` dan footage mengikuti `.gitignore`.
