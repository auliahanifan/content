---
name: ide-konten
description: Cari sampai 20 ide Reels yang dalam (pola anggapan → padahal → kenapa) dan mudah diproduksi untuk personal brand Aulia Rahman, format ucap maupun tutorial rekam layar, disusun jadi arc bersambung, dari sosmed (Reddit, X, Threads), berita AI ≤14 hari, berita bisnis/UMKM Indonesia, kerangka evergreen, komentar/pertanyaan audiens, dan episode lanjutan, lalu tulis ke tab "Talking Head" di Google Sheet content bank. Gunakan ketika pengguna meminta /ide-konten, cari ide konten fresh, atau isi bank talking head. Tidak memakai bank CORE sebagai bahan (itu tugas /naskah mode pecah).
---

# Ide konten fresh

Baca dulu `.claude/skills/naskah/references/tab-talking-head.md` (kolom termasuk Format/Arc/Episode/Peminta, syarat kedalaman, syarat produksi, arc, anti dobel, aturan tulis sheet) dan `.claude/skills/aulia-brand/references/brand-rules.md`.

Input: Google Sheet content bank (link di `CLAUDE.md`; tidak perlu mencari di Drive). Opsional: komentar atau DM audiens yang ditempel pengguna (bahan utama Nitip, Mas), dan views video yang sudah diposting.

## 1. Baca sheet
Baca tab CORE dan Talking Head. Untuk ArchiveTH jangan dibaca penuh: ambil ID terbesar dan cek anti dobel lewat query di tab `Cari` (`.claude/skills/arsip/references/baca-arsip-hemat.md`), satu panggilan untuk semua kandidat. Jika tab Talking Head belum ada, buat sesuai spesifikasi.

Bila tab `Pelajaran` ada, baca baris berstatus `indikasi`/`terbukti` yang Dipakai oleh-nya menyebut `ide-konten` (hasil `/belajar`). Pakai sebagai kecenderungan saat menyaring: utamakan jenis ide dan sudut yang terbukti ditonton, hindari yang berulang gagal. Ide yang sengaja menyimpang dari aturan boleh tetap ditulis, tandai di Kenapa bisa viral sebagai uji.

Pola yang sudah terlihat di akun ini (per 14 Des 2026, indikasi; cek `Pelajaran` untuk versi terbaru):
- Topik cara hemat atau bikin sendiri yang bisa langsung dicoba menghasilkan simpan 12 sampai 47 per 1.000 views di Instagram dan jadi post TikTok terbaik. Berita AI murni (fitur baru, ketentuan platform, insiden) hanya di sekitar median atau di bawahnya.
- Karena itu, ide berita tetap boleh, tetapi tulis di Sudut Aul **satu langkah praktik yang bisa disimpan** (aturan, prompt, atau pengaturan), bukan hanya penjelasan apa yang berubah.
- Instagram dan TikTok bisa menilai topik yang sama berlawanan. Catat platform tujuan di Kenapa bisa viral bila ide dibuat untuk salah satunya.
- Satu-satunya post yang lewat 10 ribu (TH-099 v3) dan semua video AI Indonesia yang tembus 50 ribu sampai 1,5 juta di akun kecil memakai satu dari lima cetakan di `.claude/skills/auto-post/references/cetakan-10k.md` (gratis lawan bayar, hasil viral versi sendiri, kata pembuatnya + daftar, daftar siap salin, dua alat satu syarat). Riset: `dates/2026-12-14/riset-10k.md`. Tulis cetakan yang cocok di Alasan Skor (`Cetakan: A-E atau -`). Ide tanpa cetakan boleh tetap masuk bank, tetapi tidak akan dipilih `/auto-post`.

## 2. Kumpulkan bahan
Audiens: owner dan tim kecil yang operasionalnya menyita waktu, **serta orang Indonesia yang baru belajar memakai AI untuk kerja** (karyawan, freelancer, mahasiswa). Hari ini dihitung dari tanggal sistem.

Yang dicari bukan berita, tapi **anggapan** yang bisa dibongkar. Untuk setiap bahan, tanyakan: anggapan apa yang dipegang owner soal ini, apa yang sebenarnya terjadi (dengan sumber primer atau hitungan), dan kenapa. Bahan tanpa padahal tidak dipakai, sefresh apa pun. Untuk peluncuran fitur, produk, atau tonggak, padahal boleh berupa **kemampuan baru yang terbukti** ("chat AI cuma teks" → "sekarang bisa jadi kalkulator, formulir, game"). Jangan jadikan celah atau ketiadaan klaim vendor sebagai inti ide kalau fiturnya sendiri menarik; peringatan cukup jadi satu kalimat batas. Di kolom Sudut Aul tulis kemungkinan konkret untuk owner, bukan cuma kewaspadaan.

- **Sosmed:** WebSearch atau Nimble untuk diskusi yang sedang ramai di Reddit (mis. r/smallbusiness, r/Entrepreneur, r/ChatGPT, r/automation), X, dan Threads tentang AI untuk kerja, biaya tools, otomatisasi, dan keluhan operasional. Tanpa login, jadi hasilnya seadanya; jangan klaim sesuatu "viral" tanpa bukti keramaian (jumlah komentar, upvote, atau liputan).
- **Berita AI ≤14 hari:** rilis model/tool, perubahan harga, tool yang ditutup, insiden keamanan. Cari salah paham yang muncul dari berita itu, atau detail di dokumen resmi yang tidak dimuat di judul berita.
- **Berita bisnis/UMKM Indonesia ≤14 hari:** hanya jika beritanya menyentuh cara owner memakai AI (fitur AI marketplace, chatbot, otomatisasi). Regulasi dan pajak murni tidak dipakai.
- **Evergreen:** anggapan umum soal AI dan tool yang bisa dibongkar dengan cara kerjanya (dokumentasi resmi, paper, standar). Bukan saran umum seperti "hitung dulu sebelum…", dan bukan ide yang isinya hanya menjumlah tarif. Hitungan harga lawan manfaat (titik impas dengan waktu atau kualitas) boleh.
- **Audiens / komentar:** hanya dari teks yang ditempel pengguna. Jangan mengarang pertanyaan audiens. Tiap permintaan konkret ("tutor Claude, Bang", "versi ChatGPT-nya gimana?") jadi kandidat Nitip, Mas dengan kolom Peminta terisi.
- **Tutorial:** fitur atau cara kerja yang bisa didemokan Aulia di layar HP/laptop dalam ≤9 langkah (fitur baru vendor, pengaturan yang jarang diketahui, alat gratis yang menggantikan yang berbayar). Cek langkahnya ke dokumentasi atau catatan rilis resmi. Format `tutorial`.
- **Outlier Indonesia (sumber utama untuk `/auto-post`):** jalankan pencarian TikTok instan.ai (`region=ID`, `date_posted=last-3-months`) untuk kata kunci dasar di `auto-post/SKILL.md` langkah 1. Video berbahasa Indonesia ≥30 rb views tentang tool atau hasil yang sama = permintaan terbukti. Ide dari sumber ini wajib menulis link dan views video pemicu di Kenapa bisa viral, dan sudut Aul yang berbeda dari pemenangnya. Minimal 5 dari 20 ide berasal dari sumber ini bila ada yang lolos.
- **Episode lanjutan:** baca tab Talking Head dan Naskah untuk ide berstatus `posting` dan kolom Arc. Usulkan episode berikutnya dari arc yang berjalan, terutama yang videonya ramai (views dari pengguna) atau yang komentarnya meminta lanjutan.

Buka sumber sebelum memakai faktanya. Catat URL dan tanggal terbit. Sumber >14 hari hanya boleh jadi Evergreen jika topiknya tidak bergantung pada berita itu.

**Jendela waktu dan cakupan.** Ikuti permintaan pengguna (misalnya "7 hari terakhir", "dari OpenAI dan Meta"); tanpa permintaan, pakai 14 hari dan semua sumber. Bila pengguna menyebut vendor, batasi ke vendor itu.

**Sisir semua kanal tiap vendor.** Halaman berita saja tidak cukup (peluncuran Claude Dashboards 8 Okt terbit di claude.com dan terlewat dari anthropic.com/news). Per vendor cek: blog atau newsroom, halaman riset, catatan rilis aplikasi, changelog developer, halaman harga dan dokumentasi, plus liputan media. Jika sumber primer diblokir (403/404), catat dan tandai `(belum diverifikasi)`; jangan menganggap tidak ada berita. Jika halaman catatan rilis berhenti sebelum akhir jendela, sebutkan tanggal terakhirnya di laporan.

## 3. Saring jadi 20
- Wajib lolos syarat kedalaman dan syarat produksi (termasuk barang bawa pulang). Kolom Anggapan, Padahal, dan Format wajib terisi.
- **Komposisi:** minimal 6 ide Format `tutorial` (bila ada yang lolos), dan minimal satu arc baru 3-5 episode yang saling menyambung (isi kolom Arc dan Episode). Episode lanjutan dari arc yang sudah berjalan didahulukan.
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
