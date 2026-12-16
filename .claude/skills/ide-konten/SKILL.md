---
name: ide-konten
description: Dua mode. Default: cari sampai 20 ide Reels yang dalam (pola anggapan → padahal → kenapa) dan mudah diproduksi untuk personal brand Aulia Rahman, format ucap maupun tutorial rekam layar, disusun jadi arc bersambung, dari sosmed (Reddit, X, Threads), berita AI ≤14 hari, berita bisnis/UMKM Indonesia, kerangka evergreen, komentar/pertanyaan audiens, dan episode lanjutan, lalu tulis ke tab "Talking Head" di Google Sheet content bank. Mode `--buru` (dipakai /auto-post saat bank tipis): berburu video AI berbahasa Indonesia yang sudah tembus 100 rb+ dalam 90 hari lewat instan.ai, lalu menulis 4-8 ide versi Aulia dengan cetakan yang terbukti; `--buru --besar` untuk slot besar (≥1 juta). Mode `--ikuti <TH>`: paling banyak 3 susulan untuk video terobosan. Gunakan ketika pengguna meminta /ide-konten, cari ide konten fresh, isi bank talking head, atau buru ide yang terbukti. Tidak memakai bank CORE sebagai bahan (itu tugas /naskah mode pecah).
---

# Ide konten fresh

## Mode `--buru` (permintaan terbukti, untuk mesin)

Dipanggil `/auto-post` bila bank kurang dari 3 kandidat, atau oleh pengguna. Mesin menargetkan ratusan ribu views, jadi ide berangkat dari **topik yang sudah mencapai angka itu di Indonesia**, bukan dari berita. Dasar: `dates/2026-12-14/riset-10k.md` (49 video; akun 1-12 rb follower rutin tembus 50 rb sampai 1,5 juta dengan lima cetakan). Cetakan: `auto-post/references/cetakan.md`.

1. Baca tab `Arah` (`hindari_klaster`, bobot) dan 30 baris terakhir `Performa`, supaya klaster yang baru tayang atau sedang dihindari tidak diulang.
2. Pencarian TikTok instan.ai, `region=ID`, `date_posted=last-3-months`, `trim=true`, minimal 8 kata kunci: dasar `claude gratis`, `chatgpt gratis`, `gemini gratis`, `bikin pakai ai gratis`, `prompt ai`, `cara pakai ai`, `bikin video ai`, `ai tools gratis`, ditambah 2-4 dari klaster yang `bobot` positif di Arah. Hasil MCP yang besar otomatis tersimpan ke file; jangan dibaca ke konteks. Saring dengan `node remotion/scripts/buru.mjs --min 100000 <file>...` (bahasa caption `id` dari `desc_language`, tanpa iklan, paid partnership, atau affiliate, umur ≤90 hari; keluaran satu baris per video: views, follower, detik, share, simpan, tanggal, akun, link, caption). Satu halaman pencarian ±11 video; ambil halaman kedua (`cursor`) hanya untuk kata kunci yang halaman pertamanya memberi video ≥100 rb. Kata kunci yang mengembalikan nol video tidak dipotong kredit. Uji 16 Des 2026: tiga kata kunci, 23 video, 3 lolos (1,5 jt gratis lawan bayar ChatGPT; 485 rb dan 126 rb animasi Claude gratis), jadi pasokan topik 100 rb+ tipis dan berulang.
3. Kelompokkan per alat + hasil (= klaster). Tiap kelompok: views tertinggi, jumlah video ≥100 rb, cetakan pemenang.
4. Tentukan **sudut Aulia** yang belum dipakai pemenang: hitungan rupiah yang lebih jujur, mekanisme yang belum dijelaskan, koreksi klaim berlebihan, atau versi untuk alat lain yang dipakai penonton. Sudut sama persis dengan pemenang = jenuh (potongan -10 di `skor-ide.md`).
5. Saring dengan gerbang biasa (kedalaman, produksi, anti dobel lewat tab `Cari`). Tambahan: harus bisa dibuat **tanpa rekam layar Aul** (Format `ucap`, Produksi `cepat`); yang butuh rekaman ditulis dengan Format `tutorial` supaya Aul bisa memilihnya, dan tidak dihitung untuk mesin.
6. Tulis 4-8 baris ke Talking Head, Sumber `buru`, Link sumber = video pemicu, Kenapa bisa viral = views pemicu + cetakan, Status `usulan`, skor S-AA lengkap termasuk `Jenis:`, `Klaster:`, `Cetakan:` di Alasan Skor. Baca ulang setelah menulis.
7. Laporan: tabel ringkas (ID, klaster, cetakan, views pemicu, sudut Aulia) dan kata kunci yang tidak menghasilkan apa pun. Kredit instan.ai: ±1 per kata kunci; jangan lebih dari 14 kata kunci per putaran.

## Mode `--ikuti <ID>` (susulan terobosan, untuk mesin)
Dipakai `/auto-post` Mode ikuti. `<ID>` adalah `TH-xxx`, atau `<platform>-<id video>` untuk video tanpa baris Talking Head (mis. post manual Aul). Baca baris TH itu dan naskahnya di tab Naskah (atau caption dan transkrip video itu), dan komentar video itu bila sudah dipanen `/belajar`. Tulis paling banyak 3 baris Talking Head baru, Status `usulan`, Format `ucap`, Produksi `cepat`, Arc = `ikuti-<ID>`, Episode berurutan mulai 2, Sumber `arc`, dan `Ikuti: <ID>` di Alasan Skor:
1. **Sekuel "bagian 2"**: langkah berikutnya yang wajar setelah video itu, berdiri sendiri bagi penonton baru.
2. **Remix**: pola hook dan cetakan yang sama pada alat atau tugas saudara. Klasternya lain, jadi butuh bukti permintaan sendiri, (a) atau (c); tanpa bukti itu remix tidak ditulis.
3. **Jawaban komentar teratas**: hanya bila ada permintaan nyata di komentar video itu (kolom Peminta, teks persis di Link sumber).
Kenapa bisa viral menyebut `terobosan <platform> <views> rasio <x>`. Skor S-AA seperti biasa; tidak ada bonus skor karena terobosan.

### Tambahan `--buru --besar`
Sama dengan `--buru`, tetapi `buru.mjs --min 1000000`, dan kata kunci boleh keluar dari AI untuk kerja ke AI atau teknologi yang dipakai orang Indonesia sehari-hari (HP, aplikasi, penipuan berbasis AI, AI untuk pelajar dan orang tua). Tetap hanya jenis cara bikin atau penjelasan seri, tanpa topik politik, SARA, kesehatan, atau keuangan pribadi. Juga tanpa cara menyontek ujian atau tugas, dan tanpa tiruan video "link di bio" yang menjual aplikasi. Topik peringatan diubah jadi langkah: video "hati-hati penipuan suara AI" (2,4 jt views, 10 Nov 2026) menjadi "cara bikin kata sandi keluarga supaya suara tiruan AI tidak bisa menipu". Ide yang lolos ditandai `Slot: besar` di Alasan Skor.

## Mode default

Baca dulu `.claude/skills/naskah/references/tab-talking-head.md` (kolom termasuk Format/Arc/Episode/Peminta, syarat kedalaman, syarat produksi, arc, anti dobel, aturan tulis sheet) dan `.claude/skills/aulia-brand/references/brand-rules.md`.

Input: Google Sheet content bank (link di `CLAUDE.md`; tidak perlu mencari di Drive). Opsional: komentar atau DM audiens yang ditempel pengguna (bahan utama Nitip, Mas), dan views video yang sudah diposting.

## 1. Baca sheet
Baca tab CORE dan Talking Head. Untuk ArchiveTH jangan dibaca penuh: ambil ID terbesar dan cek anti dobel lewat query di tab `Cari` (`.claude/skills/arsip/references/baca-arsip-hemat.md`), satu panggilan untuk semua kandidat. Jika tab Talking Head belum ada, buat sesuai spesifikasi.

Bila tab `Pelajaran` ada, baca baris berstatus `indikasi`/`terbukti` yang Dipakai oleh-nya menyebut `ide-konten` (hasil `/belajar`). Pakai sebagai kecenderungan saat menyaring: utamakan jenis ide dan sudut yang terbukti ditonton, hindari yang berulang gagal. Ide yang sengaja menyimpang dari aturan boleh tetap ditulis, tandai di Kenapa bisa viral sebagai uji.

Pola yang sudah terlihat di akun ini (per 14 Des 2026, indikasi; cek `Pelajaran` untuk versi terbaru):
- Topik cara hemat atau bikin sendiri yang bisa langsung dicoba menghasilkan simpan 12 sampai 47 per 1.000 views di Instagram dan jadi post TikTok terbaik. Berita AI murni (fitur baru, ketentuan platform, insiden) hanya di sekitar median atau di bawahnya.
- Karena itu, ide berita tetap boleh, tetapi tulis di Sudut Aul **satu langkah praktik yang bisa disimpan** (aturan, prompt, atau pengaturan), bukan hanya penjelasan apa yang berubah.
- Per 16 Des 2026: video AI Indonesia 100 rb+ yang diukur semuanya memakai alat yang sudah dipegang banyak orang (ChatGPT, Claude gratis, Gmail, HP) dan memperlihatkan langkah atau hasil di sekitar detik 10. Ide yang hanya berlaku untuk pelanggan paket tertentu (Pro, Team, Max) atau butuh istilah teknis (API, token) harus menulis segmennya di Hook, dan biasanya kalah. Ide berita hanya lolos bila langkah praktiknya bisa diucapkan sebelum detik 10; tulis kalimat langkah itu di Sudut Aul. Dalam satu batch, minimal 4 dari 5 ide teratas berupa cara bikin atau cara pakai. Dasar: `dates/2026-12-15/riset-retensi-10-detik.md`.
- Instagram dan TikTok bisa menilai topik yang sama berlawanan. Catat platform tujuan di Kenapa bisa viral bila ide dibuat untuk salah satunya.

**Jenis isi menentukan views (riset 15 Des 2026, `dates/2026-12-15/riset-hisvill-semua-reels.md`, 69 reels @hisvill + 26 reels Aulia).** Arah yang sama di dua akun:

| Jenis isi | Aulia IG (median) | @hisvill (median) |
|---|---|---|
| Cara bikin/pakai sesuatu di aplikasi yang sudah dipakai penonton (Claude, ChatGPT, Gemini, CapCut, IG) | 1.342 (n=6) | 40.667 (n=9) |
| Penjelasan konsep pemula di dalam seri bersambung | belum ada | 62.645 (n=4) |
| Tutorial pasang alat baru dari nol | belum ada | 24.781 (n=5) |
| Tips prompt/hemat lepas | 353 (n=5) | |
| Berita, fitur baru, ketentuan, insiden | 207 (n=13) | 8.250 (n=10) |
| Peringatan risiko | | 6.264 (n=4) |
| Kenalan alat niche atau repo GitHub | | 6.664 (n=5) |

Topik yang kalah di kedua akun: Claude Duet, label konten AI Reels. Yang menang di kedua akun: bikin skill Claude sendiri, bikin video animasi dengan Claude. Karena itu:
- **Penanda mesin:** setiap ide yang ditulis wajib punya `Jenis:`, `Klaster:`, dan `Cetakan:` di Alasan Skor (format di `skor-ide.md`), supaya `/auto-post` bisa menolak berita, mencegah klaster kembar, dan `/belajar` bisa mengelompokkan hasil. Bila tab `Arah` ada, ide di klaster `hindari_klaster` yang berlaku tidak ditulis.
- **Kuota per batch:** minimal 60% ide berjenis "cara bikin/pakai X dengan AI yang sudah Anda pakai" (Format `tutorial`, atau `ucap` yang memandu langkah). Berita, fitur, dan ketentuan maksimal 1 dari 5 ide, dan **hanya bila bisa ditulis sebagai tutorial** ("Cara mematikan Duet sebelum 17 Desember, tiga langkah"), bukan penjelasan apa yang berubah.
- **Alat yang sudah terpasang di HP penonton mengalahkan alat baru.** Utamakan Claude, ChatGPT, Gemini, CapCut, Canva, WhatsApp, Instagram. Repo GitHub dan alat niche hanya bila hasilnya bisa dipamerkan di detik pertama.
- **Audiens Reels yang terbukti:** orang yang baru belajar AI dan pembuat konten (PL-002, PL-012). Ide khusus owner tetap boleh, tetapi tidak lebih dari 1 dari 5 di Instagram.
- Topik yang sudah kalah di salah satu akun tidak dipakai lagi kecuali sudutnya berubah jadi tutorial.

## 2. Kumpulkan bahan
Audiens: owner dan tim kecil yang operasionalnya menyita waktu, **serta orang Indonesia yang baru belajar memakai AI untuk kerja** (karyawan, freelancer, mahasiswa). Hari ini dihitung dari tanggal sistem.

Yang dicari bukan berita, tapi **anggapan** yang bisa dibongkar. Untuk setiap bahan, tanyakan: anggapan apa yang dipegang owner soal ini, apa yang sebenarnya terjadi (dengan sumber primer atau hitungan), dan kenapa. Bahan tanpa padahal tidak dipakai, sefresh apa pun. Untuk peluncuran fitur, produk, atau tonggak, padahal boleh berupa **kemampuan baru yang terbukti** ("chat AI cuma teks" → "sekarang bisa jadi kalkulator, formulir, game"). Jangan jadikan celah atau ketiadaan klaim vendor sebagai inti ide kalau fiturnya sendiri menarik; peringatan cukup jadi satu kalimat batas. Di kolom Sudut Aul tulis kemungkinan konkret untuk owner, bukan cuma kewaspadaan.

- **Sosmed:** WebSearch atau Nimble untuk diskusi yang sedang ramai di Reddit (mis. r/smallbusiness, r/Entrepreneur, r/ChatGPT, r/automation), X, dan Threads tentang AI untuk kerja, biaya tools, otomatisasi, dan keluhan operasional. Tanpa login, jadi hasilnya seadanya; jangan klaim sesuatu "viral" tanpa bukti keramaian (jumlah komentar, upvote, atau liputan).
- **Berita AI ≤14 hari:** rilis model/tool, perubahan harga, tool yang ditutup, insiden keamanan. Cari salah paham yang muncul dari berita itu, atau detail di dokumen resmi yang tidak dimuat di judul berita. Berita dipakai sebagai **pemicu tutorial** ("fitur baru X: begini cara memakainya untuk Y, empat langkah"), bukan sebagai isi utama.
- **Berita bisnis/UMKM Indonesia ≤14 hari:** hanya jika beritanya menyentuh cara owner memakai AI (fitur AI marketplace, chatbot, otomatisasi). Regulasi dan pajak murni tidak dipakai.
- **Evergreen:** anggapan umum soal AI dan tool yang bisa dibongkar dengan cara kerjanya (dokumentasi resmi, paper, standar). Bukan saran umum seperti "hitung dulu sebelum…", dan bukan ide yang isinya hanya menjumlah tarif. Hitungan harga lawan manfaat (titik impas dengan waktu atau kualitas) boleh.
- **Audiens / komentar:** dari teks yang ditempel pengguna, atau baris Sumber `komentar` yang dipanen `/belajar` dari video Aulia sendiri (sejak 16 Des 2026). Jangan mengarang pertanyaan audiens. Tiap permintaan konkret ("tutor Claude, Bang", "versi ChatGPT-nya gimana?") jadi kandidat Nitip, Mas dengan kolom Peminta terisi.
- **Tutorial:** fitur atau cara kerja yang bisa didemokan Aulia di layar HP/laptop dalam ≤9 langkah (fitur baru vendor, pengaturan yang jarang diketahui, alat gratis yang menggantikan yang berbayar). Cek langkahnya ke dokumentasi atau catatan rilis resmi. Format `tutorial`.
- **Episode lanjutan:** baca tab Talking Head dan Naskah untuk ide berstatus `posting` dan kolom Arc. Usulkan episode berikutnya dari arc yang berjalan, terutama yang videonya ramai (views dari pengguna) atau yang komentarnya meminta lanjutan.

Buka sumber sebelum memakai faktanya. Catat URL dan tanggal terbit. Sumber >14 hari hanya boleh jadi Evergreen jika topiknya tidak bergantung pada berita itu.

**Jendela waktu dan cakupan.** Ikuti permintaan pengguna (misalnya "7 hari terakhir", "dari OpenAI dan Meta"); tanpa permintaan, pakai 14 hari dan semua sumber. Bila pengguna menyebut vendor, batasi ke vendor itu.

**Sisir semua kanal tiap vendor.** Halaman berita saja tidak cukup (peluncuran Claude Dashboards 8 Okt terbit di claude.com dan terlewat dari anthropic.com/news). Per vendor cek: blog atau newsroom, halaman riset, catatan rilis aplikasi, changelog developer, halaman harga dan dokumentasi, plus liputan media. Jika sumber primer diblokir (403/404), catat dan tandai `(belum diverifikasi)`; jangan menganggap tidak ada berita. Jika halaman catatan rilis berhenti sebelum akhir jendela, sebutkan tanggal terakhirnya di laporan.

## 3. Saring jadi 20
- Wajib lolos syarat kedalaman dan syarat produksi (termasuk barang bawa pulang). Kolom Anggapan, Padahal, dan Format wajib terisi.
- **Komposisi:** ikuti kuota jenis isi di tahap 1 (minimal 60% cara bikin/pakai, berita maksimal 1 dari 5). Minimal 6 ide Format `ucap` berjenis cara bikin/pakai yang bisa dibuat tanpa rekam layar (bahan `/auto-post`, yang tidak bisa memproduksi tutorial), dan sampai 6 ide `tutorial` untuk direkam Aul.
- **Arc kurikulum harian (wajib satu per batch).** Satu arc 7-10 episode untuk pemula yang bisa tayang berurutan setiap hari, dari yang paling mudah ke yang lebih dalam, dengan satu benang (contoh: bikin konten dengan Claude gratis: video animasi → skill → suara narasi → talking head → foto produk → caption). Tiap episode menyebut episode sebelumnya dan sesudahnya di kolom Arc/Episode. Puncak @hisvill (18-31 Okt, median 50 rb) adalah 15 video berurutan seperti ini; setelah ia beralih ke topik lepas, median turun ke 5-7 rb. Episode lanjutan dari arc yang sudah berjalan didahulukan.
- Padahal harus sudah dibuka sumbernya di tahap ini; jika belum sempat, tandai `(belum diverifikasi)`. Ide yang padahal-nya ternyata keliru gugur di tahap fakta /naskah.
- **Sumber padahal maksimal 6 bulan.** Padahal dari paper atau riset hanya boleh dari studi yang terbit dalam 6 bulan terakhir; revisi paper lama tidak dihitung baru. Paper lebih tua hanya pendukung. Jika tidak ada studi dalam 6 bulan, ide dibuang, bukan diisi paper lama. Jika studi baru bertentangan atau mempersempit temuan lama, ubah padahal-nya. Sebutkan bulan dan tahun terbit di kolom Padahal, serta batas model yang diuji.
- Status fresh `Fresh` hanya jika padahal-nya juga dari bahan ≤14 hari, bukan cuma pemicunya. Pemicu baru dengan bukti lama ditulis `Evergreen`, pemicunya disebut di Sudut Aul.
- Lebih baik kurang dari 20 ide yang dalam daripada 20 ide yang dangkal. Laporkan jumlah sebenarnya.
- Minimal 1 ide dari setiap sumber yang tersedia jika ada yang lolos kedalaman (audiens hanya jika ada teks yang ditempel).
- Lolos anti dobel terhadap tab CORE, Talking Head, dan ArchiveTH (lewat query kata kunci), termasuk baris berstatus `arsip` yang masih ada.
- Catat elemen STEPPS yang kuat untuk tiap ide (`.claude/skills/naskah/references/stepps.md`) di Alasan Skor. STEPPS tidak menggugurkan ide dan tidak menambah skor; dipakai sebagai pembanding saat dua ide sama kuat dan untuk analisis `/belajar`. Ide yang tidak punya satu pun elemen kuat ditandai di laporan.
- Hook diambil dari padahal-nya, bukan dari beritanya. Saya/Anda, tanpa em dash, tanpa menakut-nakuti atau klaim absolut, dan tanpa mengklaim pengalaman atau hasil tes.
- Utamakan seri Bukan Sulap, Garapan Weekend, dan Nitip, Mas (bila ada komentar), lalu Katanya Nyatanya dan Sing Murah Wae; jangan 20 ide jatuh di satu seri.
- Wajib lolos tiga uji pengguna di syarat kedalaman; uji 3 punya dua jalur sah (perilaku AI, atau trade-off tersembunyi pada tool AI: tonggak produk dan pemain baru, perubahan cara memakai AI, syarat data dan privasi, harga lawan manfaat). Jangan menolak ide yang jelas masuk salah satu jalur itu hanya karena bukan soal perilaku AI. Variasikan bagian bisnis tempat AI dipakai (pelanggan, inbox dan akses, dokumen, marketing, data dan angka, keputusan owner, pemilihan tool, tim), bukan topik di luar AI.
- Ide yang lolos tipis (sumber primer tidak terbuka, mekanisme belum diverifikasi) tetap boleh ditulis dengan tanda `(belum diverifikasi)` di tempat yang tepat dan disebut di laporan; yang tidak punya padahal sama sekali tetap dibuang.

## 4. Tulis ke sheet
Tulis ke-20 ide sebagai baris baru di tab Talking Head dengan Status `usulan`, dalam satu panggilan, termasuk kolom Format, Arc, Episode, dan Peminta (tambahkan header-nya dulu bila belum ada). Verifikasi dengan membaca ulang.

Beri **skor peluang tembus tahap ide** di kolom S-AA (Minat, Hook, Segmen, Kesegaran, Total, Tahap, Diperbarui, Alasan, Produksi) sesuai `.claude/skills/naskah/references/skor-ide.md`. Untuk butir Video serupa, jalankan pencarian TikTok instan.ai untuk **setiap** ide yang lolos (1-2 kata kunci per ide, hasil disimpan ke file di scratchpad, bukan dibaca ke konteks) dan hitung hanya video yang relevan. Kumpulkan dulu bank hook tembus (tab Performa, Rasio ≥3) sebelum menilai Hook. Urutkan laporan dari Total tertinggi, sebut pita (prioritas, layak, tinjau ulang) dan label produksi. Skor tidak menggugurkan ide; gerbang kedalaman dan produksi tetap yang menentukan. Tahap Skor tetap bertanda `belum terkalibrasi` sampai ada 20 post IG yang dinilai sebelum tayang.

## 5. Laporkan di chat
Tabel ringkas yang lolos: ID, Seri, Format, Arc/Episode, Anggapan, Padahal, Hook; tandai yang lolos tipis dan apa yang belum terverifikasi. Lalu tabel yang difilter: item, tanggal, dan alasan spesifik (duplikat dengan ID mana, di luar jendela, tidak ada padahal, primer tidak terbuka, bukan wilayah owner). Pisahkan kandidat terkuat yang gugur agar pengguna bisa menimpa keputusan. Sebutkan sumber yang tidak menghasilkan ide dan sumber yang tidak bisa dibuka, serta tautan sheet. Tutup dengan: ubah Status ke `dipilih` lalu jalankan `/naskah` untuk menulis naskahnya.
