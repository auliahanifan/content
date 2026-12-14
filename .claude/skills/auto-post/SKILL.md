---
name: auto-post
description: Alur otomatis satu video Reels/TikTok Aulia Rahman dari nol sampai tayang, tanpa checkpoint manusia, dengan sasaran 10 ribu views. Berangkat dari permintaan yang sudah terbukti (video AI berbahasa Indonesia yang tembus ≤90 hari), bukan dari berita. Pilih satu dari lima cetakan 10K (gratis lawan bayar, hasil viral versi sendiri, kata pembuatnya + daftar, daftar siap salin, dua alat satu syarat), lolos gerbang 10K, tulis naskah lewat naskah dan challenge, buat video kanvas lewat video-karakter, lalu posting ke Instagram dan TikTok lewat Buffer dengan jeda minimal 20 jam antar post. Gunakan ketika pengguna meminta /auto-post, auto post, posting otomatis, atau satu video dari ide sampai tayang. Tidak untuk format tutorial rekam layar Aul dan tidak untuk menjadwalkan atau mengedit post lama.
---

# Auto post (versi 10K, 14 Des 2026)

Pengguna sudah menyetujui alur ini: permintaan terbukti → ide → naskah → video → **tayang** di Instagram dan TikTok. Karena tayang tidak bisa ditarik kembali oleh skill, semua kehati-hatian ada di **gerbang** di bawah. Gerbang gagal berarti berhenti dan melapor, bukan menurunkan standar.

**Kenapa dirombak.** Versi lama memilih ide dari `/ide-konten` yang berbasis berita. Hasilnya: median sekitar 400 views, dan hanya satu dari sekitar 49 post yang lewat 10 ribu (TH-099 v3, gratis lawan bayar di topik video AI yang sedang ramai). Di niche yang sama, akun Indonesia dengan 1-12 ribu follower rutin tembus 50 ribu sampai 1,5 juta dengan lima cetakan yang berulang. Data lengkap: `dates/2026-12-14/riset-10k.md`. Cetakan dan rubrik: [cetakan-10k.md](references/cetakan-10k.md). Baca keduanya sebelum mulai.

**Batas jujur.** Skill ini menaikkan peluang, bukan menjamin 10 ribu. Jangan menulis "pasti viral" di laporan. Yang membuktikan adalah angka di `/belajar`.

Pemakaian: `/auto-post [TH-xxx] [--cetakan A|B|C|D|E] [--min-10k 70] [--label-ai ya|tidak] [--dry] [--sekarang]`
- `TH-xxx`: pakai ide itu, lewati perburuan. Gerbang 10K, naskah, video, dan jeda tetap berlaku.
- `--cetakan`: batasi perburuan ke satu cetakan.
- `--min-10k`: ambang gerbang 10K (default 70). Di bawahnya, tidak ada yang tayang.
- `--label-ai`: default `tidak`, sesuai aturan proyek di `CLAUDE.md`. Lihat bagian "Label AI".
- `--dry`: jalankan sampai `video.mp4` final dan caption, berhenti sebelum unggah ke Buffer.
- `--sekarang`: tayang langsung walaupun belum masuk jendela tayang. Aturan jeda 20 jam tetap berlaku dan tidak bisa dilewati.

Satu proses = satu video. Lama total ±1 jam.

## 0. Cek prasyarat (hentikan bila ada yang kurang)
Laporkan semua yang kurang sekaligus, jangan lanjut setengah jalan.
- Buffer: muat dengan ToolSearch "buffer". `get_account` (catat zona waktu dan `currentTime`) lalu `list_channels`: harus ada **satu** kanal Instagram dan **satu** kanal TikTok yang terhubung. Lebih dari satu per layanan atau tidak ada: berhenti dan minta ID.
- **Jeda:** `list_posts` dua kanal itu untuk 20 jam terakhir dan yang terjadwal ke depan. Catat waktu post terakhir dan antrean. Dipakai di langkah 7.
- instan.ai (`mcp__instan__v1_tiktok_search_keyword`, muat lewat ToolSearch) untuk perburuan. Bila tidak tersedia, pakai `https://api.instan.ai/social/v1/tiktok/search/keyword` (aturan proxy di `CLAUDE.md`).
- Shell bisa membaca berkas video dan menjangkau internet (unggah ke Buffer lewat PUT, batas 100 MB).
- Suara: ElevenLabs lewat `.claude/skills/video-faceless/scripts/tts.sh`. `ELEVENLABS_API_KEY` harus ada. Suara default **Reza** (`2KPPJrKH5OCdxifqqdZe`), ganti lewat env `ELEVENLABS_VOICE_ID`. Tes 1 kalimat pendek dulu; bila HTTP bukan 200, berhenti dan lapor.
- `ffmpeg`, `ffprobe`, `node`, `pnpm`, dan dependensi `remotion/`. Ruang disk cukup (cache render ±3,7 GB).
- Konektor Google Sheets (ToolSearch "google sheets") dan skill `google-workspace` untuk aturan tulis.

## 1. Berburu permintaan yang sudah terbukti
Kecuali `TH-xxx` diberikan. Tujuannya menemukan **video berbahasa Indonesia yang sudah tembus**, bukan berita.

1. Baca tab `Pelajaran` (baris `indikasi`/`terbukti`) dan 15 baris terakhir tab `Performa` (hanya kolom ID, Hook tayang, Views, Tingkat) supaya topik yang baru saja tayang tidak diulang.
2. Jalankan pencarian TikTok instan.ai, `region=ID`, `date_posted=last-3-months`, `trim=true`, untuk minimal 8 kata kunci. Selalu sertakan kata kunci dasar: `claude gratis`, `chatgpt gratis`, `gemini gratis`, `bikin pakai ai gratis`, `prompt ai`, `ai tools gratis`, `bikin video ai`, `cara pakai ai`. Tambah 2-4 kata kunci dari tool atau topik yang sedang ramai di Performa dan Pelajaran. Kata kunci per cetakan di `cetakan-10k.md`.
3. **Simpan hasil ke scratchpad, jangan dibaca ke konteks.** Saring dengan skrip: bahasa Indonesia, bukan akun brand atau iklan, views ≥30 rb. Keluarkan baris ringkas: views, follower akun, durasi, simpan, share, 130 karakter caption, link.
4. Kelompokkan video yang membahas tool atau hasil yang sama. Tiap kelompok = satu calon topik, dengan views tertinggi, jumlah video ≥30 rb, dan cetakan yang dipakai pemenangnya.
5. Untuk tiap calon topik, tentukan **sudut Aulia** yang belum dipakai pemenangnya: hitungan rupiah yang lebih jujur, mekanisme yang belum dijelaskan, koreksi klaim yang berlebihan, atau versi untuk alat lain yang dipakai penonton. Sudut yang sama persis dengan pemenang = jenuh; cari sudut lain atau buang.
6. Cek dobel terhadap Talking Head, Naskah, dan arsip (query di tab `Cari`, `.claude/skills/arsip/references/baca-arsip-hemat.md`) serta post yang tayang 30 hari terakhir.
7. Juga baca baris Talking Head berstatus `usulan`/`dipilih` berformat `ucap`, produksi `cepat`. Baris lama boleh ikut, tetapi harus dinilai ulang dengan gerbang 10K (langkah 2); skor lama tidak dipakai.

## 2. Gerbang 10K
Nilai tiap calon dengan rubrik di `cetakan-10k.md` (Bukti permintaan, Cetakan, Hook, Bukti di detik 0-2, Bawa pulang).
- Gugur otomatis: Bukti permintaan di bawah 20, tidak cocok satu pun cetakan, topik berita murni, atau butuh rekam layar Aul.
- Urutkan skor menurun; seri: views pemicu tertinggi, lalu cetakan yang sudah pernah tembus di akun Aul (A, E, lalu D).
- Skor teratas < `--min-10k`: berhenti, laporkan tiga calon teratas beserta butir yang kurang, jangan posting.
- Calon dari perburuan ditulis sebagai baris baru di Talking Head mengikuti format `/ide-konten` (`.claude/skills/naskah/references/tab-talking-head.md`): Kenapa bisa viral berisi link dan views video pemicu; Sudut Aul berisi sudut dari langkah 1.5; Format `ucap`; Produksi `cepat`. Skor peluang tembus (S-AA) diisi seperti biasa, lalu kolom Alasan Skor diawali `10K: <skor> (<cetakan>; bukti <views> <link>; hook <n>; detik0 <n>; bawa <n>)`. Status `dipilih`. Baca ulang baris sebelum menulis.

Simpan dua calon berikutnya sebagai cadangan.

## 3. Naskah (gerbang fakta + cetakan)
Jalankan `naskah` mode naskah penuh untuk ID itu: lembar fakta, asah hook lewat `hook` (wajib; uji buta harus sah lewat set kalibrasi, bila tidak sah laporkan), tulis, challenge teknis, review brand, uji penonton awam, cek klaim. Tanpa jalan pintas. Tambahan wajib dari cetakan:
- **Durasi mengikuti cetakan**, bukan tabel umum `naskah`: A, C 35-55 dtk; D 30-50 dtk; B 90-120 dtk; E 75-110 dtk. Rentang 56-85 dtk dihindari kecuali cetakan E, karena hampir semua post Aul yang gagal ada di rentang itu tanpa hasil yang terlihat.
- **Kalimat pertama** memuat nama tool yang dikenal penonton dan satu angka (rupiah, jumlah butir, atau angka bukti) atau hasil yang terlihat. Tidak boleh dibuka dengan tanggal, nama fitur baru, atau suasana.
- **Bukti di detik 0-2** ditulis sebagai sketsa visual di blok hook: kartu harga yang dicoret, hasil jadi, kutipan resmi, atau daftar butir.
- **Cetakan B dan D:** hasil atau prompt benar-benar dibuat dan dicoba dalam proses ini. Simpan bukti (berkas hasil, tangkapan layar) di folder video. Bila tidak bisa dibuat, gugurkan ke cadangan; jangan menggambarkan hasil yang tidak ada.
- **Kait tonton:** untuk video ≥45 dtk, janji di kalimat 2-3 ("Yang nomor lima paling sering terlewat") dan bayar di akhir, supaya rata-rata tonton di atas 16 dtk (PL-013).
- Hook tetap saya/Anda sesuai `aulia-brand`. Kata lisan santai yang diizinkan `naskah` (nggak, sih, kok, kayak) dipakai penuh.

Lolos dan gagal:
- **Lolos** bila verdict challenge lolos, Status sheet `lolos-challenge`, dan gerbang 10K dinilai ulang dari naskah final masih ≥ `--min-10k`.
- **Gagal** (verdict tidak lolos, padahal ternyata keliru, "Perlu konfirmasi Aul" pada klaim inti, atau skor 10K turun di bawah ambang): satu putaran perbaikan. Masih gagal: tulis alasannya di Catatan review, kembalikan Status ke `usulan`, pindah ke cadangan. Maksimal 3 calon; habis berarti berhenti dan lapor.
- Butir "Perlu konfirmasi Aul" yang hanya soal gaya boleh diselesaikan dengan default; yang soal fakta tidak.

## 4. Video
Ikuti `video-karakter` gaya `kanvas`, dalam mode otomatis. Isi dan klaim naskah tidak boleh berubah. Yang diganti dari alur interaktifnya:
- Wawancara dan semua checkpoint persetujuan dilewati. Seri dari kolom Seri baris; logo seri di `assets/<seri>.svg` harus ada, bila tidak berhenti dan lapor.
- Suara dibuat dengan `scripts/tts.sh tts/final.txt tts/final` lalu `python3 scripts/words.py tts/final.align.json tts/words.json` (lihat `video-faceless/references/suara.md`, bagian ElevenLabs), bukan `tts-omni.sh`. Pemeriksaan otomatis: `tts/final.mp3` ada, durasi sesuai rentang cetakan, jumlah kata di `tts/words.json` sama dengan naskah.
- **Frame pertama bukan judul kosong.** Detik 0 sudah memperlihatkan bukti dari blok hook (kartu harga, hasil jadi, kutipan, butir pertama) dan teks hook terbaca tanpa suara. Tidak ada intro logo, fade dari hitam, atau kartu seri sebelum hook.
- Cetakan B: hasil jadi (berkas dari langkah 3) dipakai sebagai `evidence` di detik 0 dan diulang di penutup. Cetakan C: kutipan resmi lewat `bukti.mjs`. Cetakan A dan E: kartu harga dari halaman harga resmi.
- Draf dilewati; langsung render final. Tetap wajib: `pnpm density` exit 0, dan lihat stills (langkah 10 di skill itu) sebelum render.

Cek akhir `out/video.mp4` (semua harus lolos, bila tidak berhenti dan lapor):
- `ffprobe`: 1080x1920 (9:16), durasi dalam rentang cetakan, ada trek audio, ukuran ≤ 100 MB (bila lebih, enkode ulang dengan `ffmpeg` bitrate lebih rendah dan cek ulang).
- Volume tidak senyap: `ffmpeg -af volumedetect` mean lebih tinggi dari -40 dB.
- Frame di detik 0,0, 0,5, dan tengah dilihat: bukti dan hook terbaca di frame 0, tidak terpotong, tidak tertutup area UI Reels/TikTok (sepertiga bawah dan tepi kanan).

## 5. Caption
Ambil dari tab Naskah (kolom Caption dan Hook cadangan), lalu sesuaikan:
- **Baris pertama = kata kunci yang dicari orang**, bukan kalimat puitis: nama tool + kegiatan + "gratis"/angka bila benar ("Cara bikin video animasi pakai Claude, tanpa bayar."). Baris ini juga jadi bahan pencarian TikTok.
- Bahasa formal saya/Anda, tanpa em dash, `#RumitJadiJelas` ditambah hashtag seri, maksimal 5 hashtag.
- Barang bawa pulang lengkap dan bernomor (prompt, langkah, daftar alat dengan batasnya, hitungan rupiah). Bila belum ada, tambahkan dari naskah; bila tidak mungkin, berhenti.
- Ajak simpan dengan alasan konkret ("Simpan dulu, daftar lengkapnya ada di caption").
- Penutup: dua pilihan episode berikutnya (A atau B), bukan pertanyaan terbuka (PL-006).
- Judul TikTok: hook, maksimal ±90 karakter, memuat nama tool.

## 6. Label AI
`--label-ai` default `tidak` (aturan `CLAUDE.md`: jangan pasang label AI di posting Instagram lewat Buffer). Skill tidak mengubah aturan itu sendiri.
Selalu tulis di laporan akhir: label yang dipakai, dan catatan bahwa kebijakan Meta 2 Des 2026 mewajibkan label untuk "realistic-sounding audio" buatan AI, sehingga suara ElevenLabs bisa membuat post tidak direkomendasikan ke audiens baru. TikTok punya pengaturan AI-generated sendiri; nilainya mengikuti `--label-ai`. Keputusan tetap di Aul.

## 7. Posting (satu kali, tanpa ulang buta, dengan jeda)
1. **Jeda 20 jam (tidak bisa dilewati).** Untuk tiap kanal, waktu tayang paling awal = post terakhir atau post terjadwal terdekat di kanal itu + 20 jam. Dua kanal boleh tayang di hari yang sama, masing-masing hanya sekali.
2. **Jendela tayang.** Tanpa `--sekarang`: bila waktu paling awal jatuh di 11.30-13.30 atau 15.30-20.30 WIB, tayang langsung (`shareNow`); bila tidak, jadwalkan ke awal jendela berikutnya yang lolos jeda (`customScheduled`, `dueAt` dengan offset zona akun, harus setelah `currentTime`). Jendela ini dugaan lemah dari jam tayang post terbaik akun (IG 12.26, 15.58, 16.40; TikTok terbaik justru 22.22), bukan aturan terbukti; `/belajar` yang menilai ulang. Yang terbukti merusak adalah banyak unggahan berdekatan (11 Des: lima unggahan dalam 3,5 jam, semuanya sepi). Jangan tayang dua video `/auto-post` di hari yang sama.
3. Cek dobel: post dengan caption sama atau video sama berstatus `sending`, `sent`, atau `scheduled` di kanal itu dalam 7 hari: jangan posting; lapor. **Jangan pernah mengunggah ulang video yang sama dengan hook lain** (PL-011).
4. `upload_asset` dengan `file` (nama dan ukuran byte persis) lalu PUT berkas dengan `curl`. Periksa `list_assets` sampai `ready`; `failed` boleh diunggah ulang sekali.
5. `create_post` per kanal, `schedulingType: automatic`, mode dari butir 2, aset video yang sama, `thumbnailOffset` di frame yang memperlihatkan bukti dan hook (biasanya 0-500 ms):
   - Instagram: `metadata.instagram = { type: "reel", shouldShareToFeed: true, isAiGenerated: <sesuai --label-ai> }`.
   - TikTok: `metadata.tiktok = { title: <judul>, isAiGenerated: <sesuai --label-ai> }`. `isBrandOrganic` dan `isBrandedContent` tetap tidak diisi.
6. Untuk `shareNow`: `get_post` tiap post sampai `sent` (tunggu sampai ±5 menit, selang 30 detik). Untuk `customScheduled`: pastikan status `scheduled` dan `dueAt` benar. `error`: baca pesannya dan laporkan. Buat ulang hanya bila kanal itu **tidak** punya post `sent`, `sending`, atau `scheduled` dari video ini; maksimal satu kali. Jangan pernah mengedit atau menghapus post lain.
7. Satu platform sukses dan satu gagal: laporkan apa adanya, jangan menyembunyikan.

## 8. Catat dan lapor
- Sheet: ubah Status baris itu ke `posting` hanya untuk platform yang `sent` atau `scheduled` (minimal satu; tulis jam tayang di Catatan bila terjadwal). Baca ulang sebelum menulis; jangan menyentuh kolom skor selain awalan `10K:` di Alasan Skor.
- Laporan akhir (ringkas): ID, topik, cetakan, skor 10K beserta video pemicu (views dan link), seri, durasi video, waktu tayang atau jadwal tiap platform beserta status, label AI, calon yang gugur beserta alasannya, folder `dates/<tanggal>/<slug>/`.
- Tutup dengan: jalankan `/belajar` 3 sampai 7 hari lagi. Setelah 10 post `/auto-post` versi ini, `/belajar` menilai apakah gerbang 10K meramalkan views (Spearman) dan apakah median sudah di atas 1.000. Tawarkan (jangan buat otomatis) menjadwalkan skill ini sekali sehari.

## Batas keras
- Maksimal satu video per proses; tidak ada loop atau antrean.
- Jangan posting bila ada gerbang yang gagal, ada klaim yang tidak terverifikasi, cek video gagal, atau jeda 20 jam belum lewat. Tidak ada pengecualian "sudah terlanjur".
- Jangan mengarang pengalaman, hasil tes, harga, atau angka views di naskah dan caption (`aulia-brand`). Angka views video pemicu hanya disebut bila diambil dari data hari itu.
- Jangan menyalin naskah, visual, atau hasil video pemicu. Yang ditiru adalah cetakan dan topiknya; isi, hitungan, dan hasilnya milik Aul.
- Jangan membuat commit, menghapus berkas, atau menjadwalkan skill tanpa diminta. `dates/` dan footage mengikuti `.gitignore`.
