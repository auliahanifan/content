# Skor peluang tembus (0-100)

Dipakai oleh `/ide-konten` (skor tahap ide), `/naskah` (skor Hook tahap naskah), dan `/belajar` (kalibrasi). Dirombak bersama Aul, 2 Des 2026, menggantikan rubrik 14 Nov.

## Kenapa dirombak
Skor lama (Hook 35, Kedalaman 30, Potensi 20, Produksi 15) berkorelasi **terbalik** dengan views IG: Spearman Total -0,61 (n=8). Kedalaman -0,59, Produksi -0,60, Hook rubrik -0,44. Contohnya TH-099 dapat skor terendah (65) tapi tembus 46x median, sedangkan TH-118 berlabel prioritas (80) cuma dapat 0,45x. Masalahnya: skor lama menilai mutu tulisan dan kesiapan fakta (verifikasi dihitung tiga kali), bukan minat penonton. Skornya juga menumpuk di 65-80 sehingga tidak bisa membedakan ide.

## Prinsip
- **Skor hanya menebak satu hal:** peluang rasio views IG ≥3x median 15 post sebelumnya (`tembus` di tab Performa). Mutu dan kebenaran isi diurus gerbang, bukan skor.
- **Gerbang tetap menggugurkan dan tidak ikut skor:** tiga uji kedalaman, syarat produksi, dan bukti padahal (`tab-talking-head.md`). Status verifikasi fakta diurus `/challenge` dan `/naskah`, tidak mengurangi skor.
- **Total = Minat (45) + Hook (30) + Segmen (15) + Kesegaran (10).** Semua butir memakai ambang angka di bawah. Jangan memberi nilai tengah karena ragu; pilih tingkat yang buktinya ada.
- **Produksi bukan bagian skor.** Ditulis sebagai label terpisah (kolom AA) supaya Aul yang menimbang peluang lawan beban kerja.
- **Pita total:** ≥70 prioritas, 45-69 layak, <45 tinjau ulang. Pita hanya label dan tidak menggugurkan.
- **Label `belum terkalibrasi`** tetap tertera di kolom Tahap sampai ada 20 post IG yang dinilai **sebelum** tayang. Tiap `/belajar` menghitung Spearman Total dan tiap elemen terhadap Rasio, lalu melaporkan n. Bobot hanya diubah dengan persetujuan Aul. TikTok tidak dipakai untuk kalibrasi.
- **Nilai retro tidak dipakai untuk kalibrasi.** Ide yang dinilai setelah videonya tayang ditandai `retro` di kolom Tahap, karena penilainya sudah tahu hasilnya.
- Tiap elemen diberi alasan singkat beserta bukti angkanya. Aul boleh menimpa angka langsung di sheet; penimpaan Aul tidak ditimpa balik oleh Claude.

## Minat topik (0-45)
Mengukur berapa banyak orang yang sudah peduli dengan topik ini sebelum Aul membuatnya.

**Video serupa tembus (0-20).** Cari 1-2 kata kunci topik di TikTok lewat instan.ai (`/v1/tiktok/search/keyword`, `region=ID`, `date_posted=last-3-months`, `trim=true`). Simpan hasilnya ke file, jangan dibaca ke konteks.
- **Hanya hitung video yang relevan:** membahas tool, fitur, atau masalah yang sama dengan ide. Nilai dari caption. Video affiliate, tutorial generik "AI tools gratis", atau topik lain yang kebetulan cocok kata kuncinya **tidak dihitung**. (Pelajaran 2 Des: pencarian "AI balas komentar pelanggan" menghasilkan video affiliate 911 rb views yang tidak ada hubungannya dengan TH-174.)
- Views video relevan tertinggi: ≥500 rb = 20; ≥100 rb = 15; ≥20 rb = 8; di bawah itu atau tidak ada yang relevan = 0.
- Tulis di Alasan: views tertinggi, kata kunci, dan satu link video relevan. Tandai `ID` bila video itu berbahasa Indonesia (`serupa 450000 ID`). `/auto-post` hanya mengerjakan ide dengan video serupa berbahasa Indonesia ≥100 rb views (permintaan terbukti), jadi tanda ini menentukan.

**Keramaian sosmed (0-15).** Dari post pemicu (thread, tweet, Reddit) yang benar-benar dibuka:
- ≥1.000 like/upvote atau ≥200 balasan = 15; ≥200 like atau ≥50 balasan = 10; ada keramaian kecil = 5; tidak ada pemicu sosmed = 0.
- Bila pemicunya video (TikTok, Reels): ≥500 rb views = 15; ≥100 rb views = 10. Video pemicu itu juga dihitung sebagai Video serupa.
- Angka pemicu yang tidak tercatat di baris (Kenapa bisa viral, Sudut Aul, Alasan) dinilai 0 dan ditulis "angka pemicu tidak tercatat". Jangan menebak. Karena itu, `/ide-konten` wajib menulis angka keramaian pemicu di kolom Kenapa bisa viral.

**Pertanyaan nyata (0-10).** Orang yang benar-benar bertanya atau meminta topik ini, di komentar akun Aul (ditempel pengguna) atau di balasan post pemicu:
- ≥3 orang = 10; 1-2 orang = 6; tidak ada = 0. Jangan mengarang pertanyaan.

**Potongan jenuh (0 sampai -10).** Bila ada ≥5 video relevan berbahasa Indonesia dengan ≥20 rb views dalam 30 hari terakhir **dan** sudut ide tidak berbeda dari video-video itu: -10. Bila sudutnya jelas berbeda (sebutkan bedanya di Alasan): tanpa potongan. (Pelajaran TH-118: topik "limit Claude" punya video relevan 634 rb views, tapi versi Aul hanya 0,45x median.)

**Potongan jenis isi (0 sampai -10).** Ditambahkan 15 Des 2026 atas permintaan Aul ("perbaiki semua skill"), dari riset `dates/2026-12-15/riset-hisvill-semua-reels.md`: berita, fitur baru, ketentuan, insiden, dan peringatan risiko median 207 views di IG Aulia (n=13) dan 6-8 rb di @hisvill, sedangkan cara bikin/pakai median 1.342 dan 40 rb. Ide yang isi utamanya menjelaskan apa yang berubah atau apa yang berisiko, tanpa langkah yang bisa dipraktikkan hari itu: -10. Berita yang ditulis sebagai tutorial (langkah memakai atau mematikan fiturnya): tanpa potongan. Alat niche atau repo GitHub yang belum dipakai penonton: -5.

Minat minimal 0.

## Hook (0-30)
Dinilai dengan **membandingkan hook ide dengan bank hook tembus**, bukan dari jumlah kata.

**Bank hook tembus:**
1. Hook tayang di tab Performa (Instagram) dengan Rasio ≥3. Per 2 Des 2026: TH-098 ("Lagi ramai 'bikin video animasi pakai Claude gratisan'."), TH-099 v3 ("Dua-duanya gratis. Satu berhenti gratis di orang keempat."), TH-099 v2 (hook "sama aja... kecuali di empat kasus", menurut Catatan Performa), TH-071 (kalimat caption "Sejak 7 Oktober 2026, paket Claude Max dan Team menyertakan kredit API...", masih `dugaan`). Hook tayang di Performa diambil dari caption; bila ucapan videonya berbeda, pakai ucapan videonya.
2. Kalimat pembuka video relevan berviews tertinggi dari cek Video serupa di batch yang sama.

Bukti bahwa hook menentukan: TH-099 diposting dua kali dengan isi hampir sama. Hook "Dua-duanya gratis. Satu berhenti gratis di orang keempat" dapat 16.076 views; versi satunya 983.

**Butir:**
- **Pola sama dengan hook tembus (0-12).** 12: mekanismenya sama dengan hook tembus milik Aul (sebut ID-nya), misalnya pilihan dua tool yang dikenal, "gratis" dengan syarat tersembunyi, atau sesuatu yang lagi ramai lalu dibongkar. 8: sama dengan hook video serupa yang tembus (sebut link-nya). 0: tidak ada padanannya.
- **Benda yang dikenal di kalimat pertama (0-8).** 8: nama tool, fitur, atau benda yang sudah dipakai atau dicari penonton (Claude, ChatGPT, CapCut, WhatsApp, limit, gratis). 4: kategori umum ("AI", "chatbot"). 0: istilah yang belum dikenal penonton.
- **Celah penasaran (0-10).** 10: hook memancing pertanyaan yang baru terjawab di tengah video ("satu berhenti gratis di orang keempat": yang mana, kenapa?). 5: ada janji manfaat tapi jawabannya bisa ditebak. 0: hook sudah berisi jawabannya atau hanya mengumumkan fakta ("Sejak 6 Oktober, X tersedia untuk...").

**Tahap naskah** (diperbarui `/naskah` setelah uji buta): Hook = 50% skor Hook tahap ide di atas (dinilai ulang dari hook utama yang terpilih) + 50% hasil uji buta yang diskalakan ke 30 (rata-rata persona Owner dan Pemula AI: BERHENTI putaran 1 = 30, putaran 2 = 18, SCROLL = 0). Bila uji buta asli tidak ada, pakai label Potensi tab Naskah dan tandai `proksi`: Tertinggi 30, Tinggi 25, Tinggi (pemula) 25, Sedang (owner) 12, Rendah 0. **Mode otomatis (`/auto-post`)**, apa pun hasil uji buta: Hook = skor Hook tahap ide yang dinilai ulang dari hook final (100%), tandai `proksi`, karena di mode itu uji buta hanya dipakai untuk menggugurkan (skill `hook`). **Di sesi manual, bila uji buta dijalankan tetapi tidak sah** (kalibrasi gagal, Potensi `proksi: belum diuji`): Hook = skor Hook tahap ide yang dinilai ulang dari hook final (100%), tandai `proksi`. Uji yang tidak sah tidak membawa informasi, jadi tidak boleh dihitung nol; aturan lama menurunkan TH-194 dari 53 ke 41 hanya karena kalibrasi persona gagal (15 Des 2026).

## Segmen (0-15)
Data Performa Okt-Nov 2026: ide untuk pemula (TH-098, TH-099) tembus, ide khusus owner (TH-095, TH-118, TH-174) rendah.
- Pemula AI atau umum (siapa pun yang memakai tool AI) = 15.
- Campuran: pemula bisa memakai, tapi contohnya soal usaha = 8.
- Khusus owner atau tim (chatbot toko, operasional, rekrutmen) = 3.

Segmen tidak menggugurkan ide owner; owner tetap audiens brand. Skor hanya mencatat bahwa peluang tembusnya lebih kecil.

## Kesegaran (0-10)
Dihitung ulang dari Tanggal pemicu terhadap hari penilaian: ≤3 hari = 10; ≤7 hari = 7; ≤14 hari = 4; Evergreen = 2; Basi = 0.

## Label produksi (kolom AA, di luar skor)
- `cepat`: ≤15 menit kerja Aul, akun gratis atau paket yang umum, fakta sudah dari sumber primer.
- `sedang`: ≤45 menit, perlu rekam layar beberapa langkah, atau butuh paket berbayar yang disebut jelas.
- `berat`: lebih dari 45 menit, banyak rekaman, butuh paket mahal atau region khusus, atau butuh hasil tes (cenderung ide CORE).

## Kolom di tab Talking Head
S Skor Minat, T Skor Hook, U Skor Segmen, V Skor Kesegaran, W Skor Total, X Tahap Skor (`ide`, `naskah`, atau `retro`, ditambah `belum terkalibrasi` dan `proksi` bila berlaku), Y Skor Diperbarui (`YYYY-MM-DD`), Z Alasan Skor, AA Produksi (`cepat`/`sedang`/`berat`).

Alasan Skor memakai format tetap supaya bisa dibaca `/belajar`:
`Minat: serupa <views> [ID] (<kata kunci>, <link>), sosmed <angka>, tanya <n>, jenuh <0/-10>, jenis <0/-5/-10>. Hook: pola <ID/link/->, benda <8/4/0>, celah <10/5/0>. Segmen: <pemula/campuran/owner>. Segar: <n> hari. STEPPS: <elemen kuat>. Jenis: <cara-bikin/penjelasan-seri/penjelasan-lepas/tips/berita/risiko/persona>. Klaster: <alat/tugas>. Cetakan: <A-E/->.`

Tiga penanda terakhir (sejak 16 Des 2026) dibaca mesin: `/auto-post` menolak jenis berita dan risiko, mencegah klaster yang sama tayang dua kali dalam 7 hari, dan menambah bobot jenis dan cetakan dari tab `Arah`; `/belajar` mengelompokkan post dengannya. Klaster ditulis `alat/tugas` dengan huruf kecil dan kata yang sama untuk hal yang sama (`claude/video-animasi`, bukan kadang `claude/animasi`); sebelum membuat klaster baru, cek klaster yang sudah ada di Alasan Skor baris lain.

STEPPS tetap dicatat untuk analisis share dan simpan di `/belajar`, tapi tidak lagi menambah skor.

Ide berstatus `arsip` tidak dinilai. Kolom S sampai AA ikut dipindah oleh `/arsip` (jumlah kolom sumber dan arsip harus sama). Baris yang dinilai dengan rubrik lama (sebelum 2 Des 2026) tidak dipakai untuk kalibrasi.
