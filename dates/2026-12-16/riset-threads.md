# Riset Threads untuk mesin konten (16 Des 2026)

Aulia, 16 Des 2026: "bisa ga pakai suara bukan saya, its fine kok ga harus suara saya.... dan fokus ke threads aja". Mesin dialihkan ke Threads (@auliahanifan). Dokumen ini mencatat data yang dipakai untuk aturannya. Sampelnya kecil; setiap angka di sini petunjuk arah, bukan hukum, dan `/belajar` yang mengujinya.

## 1. Akun Aulia di Threads (Buffer, 48 post, 12 Nov sampai 16 Des 2026)

Berkas: `data/threads/buffer-threads-auliahanifan-2026-12-16.json` (metrik Buffer: views, like, balasan, repost, kutipan; teks dipotong 160 karakter). Angka di bawah dihitung ulang dari berkas itu setelah kritik independen.

- Profil: 354 follower, nama tampil "Aulia Hanifan" (bukan "Aulia Rahman"), bio "saya seorang insinyur perangkat lunak / bantu orang & bisnis pakai AI buat kerjaan sehari-hari / jogja, suka diajak ngopi".
- 34 post punya views > 0, median **690 views** (15 terakhir: 836). Dari 14 post dengan 0 views: 7 adalah post yang sama diunggah ulang dalam hitungan menit, 2 diposting hari ini (metrik Buffer tertinggal), 5 post unik.
- **Enam teratas semuanya tawaran waktu atau acara Aulia sendiri** (konsultasi gratis, kopdar, sharing session): 13.129, 8.685, 7.638, 6.694, 5.876, 4.881 views.

| Kelompok (post dengan views > 0) | Median views ya | Median views tidak |
|---|---|---|
| Tawaran waktu atau acara Aulia (21 vs 13) | 1.668 | 371 |
| Soal AI (23 vs 11) | 1.522 | 329 |
| Menyebut "warga"/"jogja" (22 vs 12) | 1.366 | 350 |
| Soal AI **tanpa** tawaran (3 vs 10) | 694 | 326 |

- Korelasi jumlah balasan dengan views: 0,78 (34 post). Sebagian besar balasan datang dari tawaran yang meminta orang membalas "mau ikut", jadi arah sebabnya belum jelas.
- **Kesimpulan jujur:** kenaikan di akun ini datang dari tawaran Aulia sendiri, bukan dari nada atau sapaan. Post AI tanpa tawaran hanya 3, median 694, sama dengan median akun. Utas buatan mesin (nilai tanpa tawaran) belum punya bukti di akun ini; perkiraan awalnya di sekitar 700 views sampai `/belajar` punya data. Mesin tidak boleh meniru tawaran itu, karena menjanjikan waktu dan kehadiran Aulia. Tawaran tetap senjata terkuat Aulia, dan hanya Aulia yang menulisnya.

## 2. Akun AI Indonesia di Threads (instan.ai, 6 akun x 15 post terakhir, 90 post)

Akun dari tab `Akun Threads` (berkas mentahnya tidak disimpan di repo; ringkasan di bawah dari hasil tarikan 16 Des): putstywd, syauqiy.ahmad.labyb, ditostudio_, tipscerdazz, zakhisyahh, rachmatbuntoro. Keterlibatan = like + 3x balasan + 2x repost; rasio = keterlibatan dibanding median akun itu sendiri (Threads tidak memberi views akun lain).

| Kelompok | n | Median rasio |
|---|---|---|
| Mengajak komentar atau membalas | 11 | 6,3x |
| Umpan "komen X nanti saya kirim lewat DM" | 9 | 4,3x |
| Huruf kapital di kalimat pertama | 8 | 5,9x |
| Gambar | 6 | 2,4x |
| Carousel | 19 | 1,1x |
| Teks saja | 8 | 1,1x |
| Video | 57 | 0,9x |

- Post tertinggi: carousel sebelum/sesudah foto produk dengan "prompt-nya ditulis di komen" (@putstywd, 21.303 like, 989 balasan, 3.827 repost); "GAUSAH IKUT KELAS MOTION GRAPHIC CLAUDE! Sini saya bongkar GRATIS" (@syauqiy.ahmad.labyb, 1.624 like, 342 balasan, 330x median akunnya).
- Pola yang dipakai mesin: **nilai gratis yang diberikan langsung di utas** (prompt atau langkah ada di balasan pertama), **bukti sebelum/sesudah** bila bisa dibuat jujur, dan **pertanyaan penutup**.
- Pola yang tidak dipakai mesin: umpan "komen MAU nanti saya kirim lewat DM" (mesin tidak bisa mengirim DM, jadi janjinya palsu; Meta menurunkan distribusi umpan keterlibatan di Facebook sejak 2017, dan untuk Threads belum ada pernyataan setara yang kami temukan), dan huruf kapital penuh (berlawanan dengan nada brand yang rendah hati).
- Pencarian kata kunci Threads (`prompt chatgpt`, `tips ai`) hampir seluruhnya mengembalikan post berbahasa Inggris, dan beberapa frasa Indonesia mengembalikan 0 post. Ini sama dengan temuan `ide-threads` (4 Nov 2026): radar Threads Indonesia harus lewat akun dan kata umum, bukan kata kunci AI.

## 3. Cara posting dan umpan balik

- Buffer mendukung Threads dengan utas: `create_post` dengan teks luar = teks post pertama dan `metadata.threads.thread` berisi semua post utas (post pertama ikut), gambar per post lewat `assets`. Batas Threads 500 karakter per post.
- Buffer memberi metrik Threads per post: views, like (reactions), balasan (comments), repost, kutipan, engagement rate. Diperbarui harian dan bisa tertinggal sampai ±24 jam. Ini gratis, jadi deteksi terobosan Threads tidak perlu kredit instan.ai.
- Threads tidak punya kolom label AI di Buffer. Teks tidak wajib berlabel menurut kebijakan Meta; gambar fotorealistik buatan AI tetap disebut di teks post.

## 4. Keputusan desain (dari data di atas)

1. Format utama: **utas teks** 2-5 post (taruhan, belum terbukti di akun ini; lihat kesimpulan bagian 1). Post pertama berdiri sendiri dan sudah memberi nilai; sisanya langkah, prompt lengkap, atau sumber; post terakhir ditutup pertanyaan yang bisa dijawab dalam 3 detik.
2. Gambar hanya bila benar-benar ada (hasil yang dibuat di sesi ini, tangkapan layar halaman resmi). Tidak ada gambar dekoratif: di akun Aulia, post bergambar tidak lebih ditonton.
3. Tidak ada janji atas nama Aulia: waktu, pertemuan, konsultasi, DM, giveaway, harga jasa.
4. Ukuran sukses Threads: views per post dari Buffer, balasan per 1.000 views, follower. Tahap views memakai angka yang sama dengan video (median 5 rb, satu 100 rb dalam 30 hari, satu 1 juta); titik awal median akun Threads 690 (semua post) atau 836 (15 terakhir).
5. Nama: profil Threads masih "Aulia Hanifan" dengan handle @auliahanifan. Untuk tujuan "namaku viral", nama tampil sebaiknya "Aulia Rahman". Ini keputusan Aulia; mesin tidak mengubah profil.
