# Mesin konten: audit /auto-post terjadwal dan rancangan loop 3x sehari

Tanggal: 16 Des 2026. Permintaan Aulia: "/auto-post yang dijalankan via schedule itu benar benar menghasilkan video yang viewernya ratusan ribu", "rencananya saya akan /auto-post 3x sehari dan /belajar 1x sehari", dan "overhaul semua skills di repo itu". Dasar perubahan di branch `claude/mesin-konten`.

## 1. Apa yang sebenarnya terjadi di jalur terjadwal (dibaca dari log run dan repo)

1. **Run /auto-post 15 Des (07.08 WIB) tidak menayangkan apa pun.** Ia memilih TH-194 (Claude Duet, topik yang sudah kalah di akun Aulia dan @hisvill), skornya turun dari 53 ke 41 setelah hook diganti (di bawah ambang 45), tetap merender, lalu berhenti di ujung dengan pertanyaan "terbitkan sekarang sebagai post ketiga hari ini, atau tahan?". Tidak ada orang yang menjawab run terjadwal. Biaya US$9,81, 17 menit.
2. **Run /belajar harian 15 Des gagal dalam 18 detik.** Sesi routine tidak punya repo, skill `belajar`, maupun konektor Buffer dan Google Sheets. Akibatnya tab Performa tidak diperbarui sejak 14 Des, dan tidak ada pelajaran baru yang mengalir.
3. **Hasil run terjadwal tidak pernah sampai ke `main`.** Routine memerintahkan commit ke "branch kerja sesi ini". Ada 38 branch di repo; branch run auto-post (`claude/affectionate-bohr-*`, `claude/youthful-edison-*`) berisi perubahan `remotion/src/kanvas/Illus.tsx` dan dua skill yang tidak ada di `main`. Satu perombakan auto-post lengkap (14 Des, "versi 10K": berburu permintaan terbukti, lima cetakan, jeda 20 jam) tidak pernah digabung. Jadi skill yang diubah oleh run tidak dibaca run berikutnya, dan storyboard yang memakai ilustrasi baru tidak bisa dirender ulang dari `main`.
4. **Tiga sumber posting saling tidak tahu.** 15 Des: sesi lain tayang 07.13, satu lagi terjadwal 11.30, dan run 07.00 hampir menambah video ketiga. Cek dobel lama hanya membandingkan caption.
5. **Prompt routine menimpa skill.** `TEMPO=1.25` membuat suara 3,1 kata/detik (skill menargetkan ±2,5), dan aturan "ambang tidak diturunkan" ada di prompt, bukan di skill.

## 2. Bukti yang dipakai untuk rancangan

- Jenis isi: cara bikin/pakai median 1.342 views IG (n=6) vs berita/fitur/ketentuan 207 (n=13); @hisvill 40,7 rb vs 8,3 rb (`riset-hisvill-semua-reels.md`, PL-015).
- Sepuluh detik pertama: penonton pergi tepat saat kalimat 2-4 menarik janji hook; langkah pertama Aulia di ±detik 40, video AI Indonesia 100 rb+ di ±detik 10 (`riset-retensi-10-detik.md`).
- Permintaan terbukti: akun 1-12 rb follower rutin tembus 50 rb sampai 1,5 juta dengan lima cetakan (`riset-10k.md`, 49 video). Uji ulang 16 Des: tiga kata kunci, 23 video, 3 lolos ≥100 rb berbahasa Indonesia (1,53 jt "Ngapain bayar ChatGPT 300 ribuan..."; 485 rb dan 126 rb animasi Claude gratis). Pasokan topik 100 rb+ ada tetapi tipis dan berulang.
- Jeda: 11 Des, lima unggahan dalam 3,5 jam, semua versi IG di bawah 160 views. Unggah ulang TH-210 13 menit kemudian: 132 vs 432 views TikTok (PL-011).
- Jam (tab Performa, tarikan 14 Des): semua post IG di atas 22.00 rendah (TH-118 22.27, TH-174 22.32, TH-193 v2 22.24, TH-210 23.15); tiga terbaik tayang 12.26 (TH-098), 15.58 (TH-099 v3), 16.40 (TH-181); @hisvill 57 dari 69 di 06.00-07.59. Bercampur dengan jenis isi, jadi jam dijadikan kenop yang diukur.
- Belum ada bukti bahwa 3 post sehari menaikkan atau menurunkan views per post di akun ini. Karena itu ada aturan rem otomatis (bagian 4).

## 3. Rancangan

| Bagian | Perubahan | File |
|---|---|---|
| Loop | `/belajar` 04.30 WIB menulis tab `Arah`; `/auto-post` 05.30, 10.30, 15.30 membacanya dan menjadwalkan ke 07.00, 12.00, 17.00. Pelajaran mengalir lewat sheet, bukan lewat commit branch. | `auto-post/references/mesin.md`, `belajar/references/tab-arah.md` |
| Slot dan jeda | Skrip deterministik: maksimal `maks_post_per_hari` per kanal per hari WIB, jeda ≥4,5 jam dari post mana pun di kanal IG dan TikTok (termasuk post manual), hanya slot hari ini, gagal keras bila data post kosong. Dicek di awal (sebelum kerja mahal) dan tepat sebelum unggah. | `remotion/scripts/slot-tayang.mjs` |
| Kunci dan jejak | Kolom baru AB `Mesin` di Talking Head (kunci baris, alasan gagal, jejak tayang dengan postId Buffer, detik langkah pertama, cetakan, bukti); tab baru `Log` (satu baris per putaran); kolom baru AD-AK di Performa. | `mesin.md`, `tab-talking-head.md`, `tab-performa-pelajaran.md` |
| Pemilihan topik | Hanya cara bikin/pakai atau penjelasan dalam seri; hanya permintaan terbukti (video Indonesia 100 rb+, post Aulia sendiri rasio ≥3, atau @hisvill 40 rb+); klaster tidak berulang 7 hari; tanpa unggah ulang 14 hari; kunci baris supaya tiga putaran tidak bentrok. | `auto-post/SKILL.md`, `ide-konten` (`--buru`), `skor-ide.md` |
| Perburuan | `ide-konten --buru` paling banyak sekali sehari, penyaring `buru.mjs` (bahasa dari `desc_language`, tanpa iklan/affiliate). | `ide-konten/SKILL.md`, `remotion/scripts/buru.mjs` |
| Naskah dan hook | Mode otomatis: tanpa pertanyaan (ide gugur), cetakan menentukan struktur dan durasi, satu putaran uji buta hanya untuk menggugurkan, skor naskah = hook tahap ide dinilai ulang, review brand harus selaras, tanpa `[ISI]`, tanpa "Saya Aulia" lisan selama suara stok. Gerbang `cek-awal` diperketat: langkah pertama harus kalimat utuh setelah hook, bukan persona atau hook, plus keluarga varian kata penarik. | `naskah`, `hook`, `skor-ide.md`, `cek-awal.mjs` |
| Video | Mode otomatis: frame 0 hasil atau bukti, tanpa mengubah kode, `pnpm cek` dan `pnpm density` wajib. | `video-karakter`, `auto-post` |
| Tanpa manusia | Tabel keputusan untuk setiap keadaan; tidak ada pertanyaan di ujung run. | `mesin.md` |
| Umpan balik | `/belajar` membaca post umur ≥24 jam, mencocokkan lewat postId Buffer yang dicatat `/auto-post`, menghitung ritme, slot, klaster, jenis, cetakan, lalu menulis kenop `Arah` dalam batas aman; usulan skill ke branch `belajar/<tgl>`. | `belajar` |

## 4. Tahap sukses dan rem

Tahap: median 5 rb per post (sekarang ±500 TikTok, ±300 IG) → satu video 100 rb dalam 30 hari → median 20 rb dan satu 100 rb tiap pekan. Rem: setelah 14 hari dan 20 post di 3 sehari, bila median per post di bawah 0,67x periode sebelumnya, `/belajar` menurunkan `maks_post_per_hari` ke 2, lalu 1. Rincian di `mesin.md`.

Batas jujur: tidak ada pipeline yang menjamin ratusan ribu views. Yang bisa dijamin: mesin tidak menayangkan topik tanpa bukti permintaan, tidak menayangkan naskah yang gagal gerbang, tidak bertabrakan jadwal, dan setiap post diukur lalu memengaruhi putaran berikutnya.

## 5. Biaya

±US$10 per putaran yang sampai render (run 15 Des US$9,81). Tiga putaran sehari ±US$30, ±US$900 per 30 hari, ditambah ElevenLabs (±1.200-1.600 karakter per video) dan kredit instan.ai (±1 per kata kunci; saldo 178 pada 16 Des, perburuan harian ±8-14 kredit, jadi saldo habis dalam ±2-3 minggu bila tidak diisi). Putaran yang `LEWATI` di langkah slot hampir tanpa biaya.

## 6. Routine (Claude Code cloud, bukan routine Claude Duet)

Aulia, 16 Des 2026: jadwal disetujui, "pakai claude cloud bukan di duet". Routine yang sekarang ada (dibaca 16 Des lewat daftar routine akun):
- `Auto post harian jam 7` (`trig_011GacCkbej8ecfTtZrXxMXM`): routine Claude Code cloud, cron `CRON_TZ=Asia/Jakarta 0 7 * * *`, aktif. Sesinya mendapat repo `auliahanifan/content` dan environment `env_01USB7w9HyUsJDd8KLW3ghzW`; render berhasil di sana pada 15 Des, jadi environment itu yang dipakai. Prompt lama memaksa `TEMPO=1.25` dan tanpa label AI.
- `Belajar harian` (`trig_01E1ZtTbXH6k6Lggj6MrMpnQ`): routine Claude Code cloud, cron `CRON_TZ=Asia/Jakarta 45 9 * * *`, aktif, tetapi **tanpa repo dan tanpa konektor**, jadi gagal tiap hari.
- `Morning brief` dan `Heartbeat` adalah routine Claude Duet (bukan bagian mesin; tidak disentuh).

Pengaturan yang dipakai (permission mode `auto`, repo `https://github.com/auliahanifan/content`, environment `env_01USB7w9HyUsJDd8KLW3ghzW`, sesi baru tiap kali jalan):

| Routine | Cron | Konektor |
|---|---|---|
| `Mesin: belajar harian` (ganti `Belajar harian`) | `CRON_TZ=Asia/Jakarta 30 4 * * *` | Buffer, Google Sheets, Google Drive, instan |
| `Mesin: auto-post` (ganti `Auto post harian jam 7`) | `CRON_TZ=Asia/Jakarta 30 5,10,15 * * *` | Buffer, Google Sheets, Google Drive, instan, ElevenLabs |

Prompt `Mesin: belajar harian`:
> Jalankan skill /belajar di repo ini dari branch main terbaru, sebagai run terjadwal tanpa manusia: tarik dan segarkan angka post dari Buffer, tulis tab Performa, Pelajaran, Arah, dan Log, lalu commit usulan perubahan skill ke branch sesi ini (jangan push ke main). Jangan bertanya; ikuti aturan run terjadwal di skill. Laporan ringkas dalam Bahasa Indonesia.

Prompt `Mesin: auto-post`:
> Jalankan skill /auto-post di repo ini dari branch main terbaru, sebagai run terjadwal tanpa manusia. Ikuti .claude/skills/auto-post/SKILL.md dan references/mesin.md apa adanya: jangan bertanya, jangan menurunkan ambang, jangan mengubah kode atau skill, pasang label AI di Instagram dan TikTok. Commit hanya folder dates/<tanggal>/<slug> ke branch sesi ini. Laporan ringkas dalam Bahasa Indonesia.

Urutan aman: gabungkan branch ke `main` dulu, baru ubah routine. Bila routine diubah sebelum digabung, run akan membaca skill lama dengan prompt baru.

## 7. Kritik ulang (peninjau independen, 16 Des 2026)

Peninjau yang tidak ikut menulis menyimulasikan satu putaran `/auto-post` 10.30 dan satu `/belajar` 05.00 hanya dari teks skill, dan mencoba membobol skrip. 40 temuan; yang diperbaiki di branch ini antara lain: kolom "Catatan review" yang dirujuk ternyata tidak ada di Talking Head (diganti kolom `Mesin`); `slot-tayang.mjs` lolos saat berkas post kosong atau terbungkus (sekarang gagal keras, `--kanal` wajib, hanya slot hari ini, jam divalidasi); `cek-awal --naskah` bisa dibobol dengan `Langkah pertama: Saya Aulia.` atau kalimat yang sama dengan hook, dan varian ejaan ("sama saja", "gak kerasa bedanya", "butuh paket Pro") lolos (semua sekarang gagal, diuji); payoff video bisa diisi sembarang (sekarang dicocokkan ke `langkahPertama`); review brand tidak menggugurkan; skor naskah dihukum uji buta; perburuan bisa berulang tiga kali sehari; tes suara berbayar sebelum cek slot; path `words.py` salah; logo putih Katanya Nyatanya tidak ada; suara stok mengucapkan "Saya Aulia".

Sesudah itu Aul memutuskan label AI dipasang (16 Des 2026, aturan `CLAUDE.md` diubah). Yang masih keputusan Aul: apakah 3 post sehari sepadan dengan biayanya.

## 8. Yang belum teruji

- Render belum dijalankan di sesi ini (tidak ada Chromium). `slot-tayang.mjs` dan `buru.mjs` diuji dengan data Buffer dan instan.ai nyata.
- Belum ada data apakah 3 post sehari menurunkan views per post; aturan rem yang menjaganya.
- Pasokan topik 100 rb+ tipis. Dengan aturan klaster 7 hari, kemungkinan besar beberapa slot akan kosong. Itu disengaja: slot kosong lebih murah daripada video yang menurunkan median.
