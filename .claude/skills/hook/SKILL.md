---
name: hook
description: Tulis dan uji hook (3 detik pertama) Reels/TikTok Aulia Rahman dari topik, baris Talking Head, atau naskah. Belajar dari seluruh 69 reels @hisvill (transkrip penuh) dan 26 reels Aulia (permintaan dikabulkan, anggapan dibalik dengan celah rasa penasaran, lanjutan seri, hadiah menang; pertanyaan umum, pengumuman fitur, peringatan risiko, dan skenario simulasi kalah). Hasilnya 1 hook utama + 2 cadangan beserta sketsa visual detik 0-3, diuji buta dengan set kalibrasi supaya tidak lolos sia-sia. Gunakan ketika pengguna meminta /hook, bikin hook, hook jelek, perbaiki hook, atau saat /naskah dan /auto-post masuk tahap asah hook.
---

# Hook

Hook menentukan apakah orang berhenti scroll. Skill ini menggantikan tahap "asah hook" yang dulu tersebar di `naskah`. `naskah` dan `auto-post` memanggil skill ini; jalankan juga sendiri bila hook terasa lemah.

Baca dulu [data-hisvill.md](references/data-hisvill.md): hook yang menang, yang sepi, dan set kalibrasi. Lalu `dates/2026-12-15/riset-retensi-10-detik.md`: di akun Aulia sendiri penonton TikTok pergi di detik 7-17, tepat saat kalimat 2-4 menarik kembali janji hook. Bila tab `Pelajaran`, `Performa`, dan `Arah` di sheet (link di `CLAUDE.md`) ada, baca baris yang menyebut hook dan semua baris `hook_menang:*` di Arah; angka akun Aulia sendiri mengalahkan data akun pembanding.

Input: topik, ID `TH-xxx`, atau naskah. Perlu juga lembar fakta (tab `Fakta`) bila hook memuat klaim. Tanpa lembar fakta, hook tidak boleh memuat angka, tanggal, atau klaim fitur.

## 0. Cek jenis isi dulu

Hook tidak menyelamatkan topik yang kalah (lihat tabel topik dua akun di data-hisvill). Bila isi video berupa berita, fitur baru, ketentuan, atau peringatan tanpa langkah yang bisa dipraktikkan, hentikan dan laporkan "topik lemah: ubah jadi tutorial dulu" dengan satu usulan sudut tutorialnya.

## 1. Tiga pertanyaan sebelum menulis

Jawab tertulis (tidak disimpan):
1. **Apa yang dibawa pulang penonton?** Satu benda konkret: prompt, aturan siap pakai, template, langkah bernomor, cara membedakan, tanggal yang harus dicatat. Bila tidak ada, ide ini harus diberi aset dulu (tulis prompt/aturan jadi di caption) atau dilaporkan lemah. Berita tanpa aset adalah penyebab utama hook sepi.
2. **Siapa yang ngerasa "ini saya"?** Sebut segmennya dengan kata mereka (owner paket Team, orang yang baru pakai ChatGPT, admin toko). "Semua orang" berarti tidak ada.
3. **Sambung ke apa?** Episode sebelumnya, komentar nyata (nama peminta), atau kebiasaan penonton. Hook yang berdiri sendiri harus lebih kuat di hadiahnya.

## 2. Pola hook (urut dari median play @hisvill, 65 reels sampai 11 Des; 4 reels baru tidak mengubah urutan)

Median akun 9.726. Empat pola pertama jauh di atasnya; semuanya **menyambung ke sesuatu yang sudah ada di kepala penonton**.

1. **Permintaan atau tantangan dikabulkan** (median 69.833). Sumber utamanya komentar nyata yang dipanen `/belajar` dari video Aulia sendiri (kolom Peminta, Sumber `komentar`); `/auto-post` memakai ide ini sebagai pemecah seri (n=3 di @hisvill, jadi petunjuk, bukan hukum), karena penonton yang melihat permintaannya dikabulkan punya alasan kembali ke nama yang sama. "Tutor Gems, Bang? Oke, request kalian saya kabulkan." Bisa juga membacakan komentar nyata: "'Prompt framework-nya dijadikan skill aja.' Oke, tantangan diterima." Hanya bila komentar atau permintaan itu nyata (kolom Peminta atau komentar yang ditempel pengguna). Di run terjadwal: kutipan komentar boleh dibacakan tanpa handle; "kalian" atau "banyak yang minta" hanya bila Peminta ≥2 akun; dengan suara stok, tanpa "saya" ("Tutor Gems? Ini dia.").
2. **Anggapan dibalik atau ada urutan tersembunyi** (64.707). Benda yang sering dilihat penonton + celah: "Pernah lihat daftar nama model AI ini? ... Padahal ada urutan yang bikin Anda langsung tahu mana yang paling kuat. Kecuali satu." Boleh berbentuk pertanyaan, asal membawa hadiah ("langsung tahu") dan teka-teki. Atau: "ChatGPT, Claude, dan Gemini itu baru bungkusnya."
3. **Lanjutan seri** (55.786). "Kemarin kita bahas A. Sekarang muncul B." Hanya bila A memang sudah tayang. Pasang "Episode N" di layar, bukan di kalimat pertama. Tidak dipakai untuk susulan terobosan `/auto-post` (Mode ikuti): di sana rujukan ke bagian sebelumnya datang sesudah langkah pertama.
4. **Hadiah + jangkar harga atau bukti hasil** (36.864; satu 307 rb). "Masih beli kelas prompt jutaan? Sini, saya kasih cara gratisnya." Harga pasar nyata dan bersumber; barang gratisnya benar ada di video. Atau bukti dulu: "Ini hasilnya. Begini caranya, gratis."
5. **Hasil + hambatan dihapus.** "Bikin skill sendiri di Claude, tanpa harus bisa coding." (18 rb, di atas median)
6. **Kebiasaan penonton + akibat yang sudah dirasakan.** "Prompt Anda cuma satu kalimat? Pantas hasilnya setengah matang." (79 rb)
7. **Pertanyaan pedas dari penonton, dijawab jujur**, hanya untuk soal yang menyentuh janji akun (gratis, kenapa, dari mana). "Ada yang DM: kalau semuanya gratis, abangnya dapat income dari mana?" (68 rb). Cerita proses tanpa taruhan: jangan.
8. **Tenggat + tindakan.** "Sebelum 17 Desember, cek satu pengaturan ini di akun Team Anda." Untuk berita bertanggal. Pola rugi hanya bila bersumber (`aulia-brand` aturan 5: bukan rasa takut sebagai pengganti alasan). Belum teruji di data; perlakukan sebagai hipotesis dan kirim ke uji A/B.
9. **Perintah fisik atau kontras pendek**, bila punya gambar kuat: "Matikan wifi. Notulen AI ini tetap jalan." Belum teruji di data.

Hook yang **dilarang** karena terbukti di bawah median akun: pertanyaan tentang kebingungan atau kebiasaan tanpa hadiah ("Berapa jam kamu habis...?", "Sering lihat 7B dan bingung artinya?"), pengumuman fitur ("X sekarang bisa Y", median 9,7 rb), peringatan risiko tanpa tindakan ("Kamu kasih AI akses... lalu dia ambil kode OTP"), skenario simulasi di luar niche, adegan atau suasana tanpa taruhan ("Jumat jam tiga, ...bekerja sendiri"), nama produk asing sebagai kata pertama tanpa penjelasan, kalimat kabur ("Jutaan program gratis ada di satu tempat"), dan hook berita bertanggal tanpa hadiah ("Sejak 7 Oktober, paket X menyertakan Y", 200-900 views di akun Aulia). Juga hook yang dibantah kalimat sesudahnya ("Beli AI pakai pulsa Telkomsel. Tapi ini bukan aplikasi chat.": 132 views, rata-rata tonton 7,3 dtk).

## 3. Tulis 12 kandidat

Dari minimal 5 pola, maksimal 3 per pola. Minimal 5 kandidat dari pola 1-6. Sertakan hook dari sheet bila ada, supaya ikut diuji. Gaya: kalimat pendek, "Anda", kata sehari-hari, tanpa em dash, tanpa pembuka klise. Tulis tiap kandidat dalam dua bagian:
- **Ucap**: kalimat pertama + kalimat kedua (kalimat kedua membayar atau mempertajam janji).
- **Layar**: apa yang terlihat di detik 0-3, satu kalimat. Harus bisa dirender `/video-karakter` mode kanvas: kartu harga dicoret jadi Rp0, hasil jadi di layar, dua kartu A lawan B, benda milik penonton, layar HP asli, tanggal besar.

## 4. Gerbang (satu gagal, kandidat gugur)

1. **Hadiah atau tindakan di 12 kata pertama.** Penonton tahu apa yang dibawa pulang atau apa yang harus dilakukan. "Menarik" saja tidak cukup.
2. **Kalimat pertama maksimal 9 kata**, terucap dalam 3 detik. Angka, benda, atau hadiah muncul di 4 kata pertama.
3. **Jangkar dikenal.** Kalimat pertama memuat nama yang sudah ada di kepala penonton (ChatGPT, Claude, prompt, Reels, limit, kelas mahal), bukan hanya nama produk baru. Produk yang baru rilis boleh muncul setelah jangkar atau di kalimat kedua. Hook yang semua pengujinya menilai "produk asing, tidak jelas untungnya buat saya" gugur.
4. **Milik penonton.** Ada "Anda", benda, atau kebiasaan penonton. Nama produk baru (mis. Claude Duet) boleh, tapi hanya bila disambung ke apa yang dilakukannya untuk penonton di kalimat yang sama.
5. **Tidak ada pemanasan**: "Coba tebak", "Pernah nggak", "Jadi gini", "Halo", "Di video ini", "Tahukah Anda".
6. **Tidak tergolong yang dilarang** di tahap 2.
7. **Benar.** Setiap klaim ada di lembar fakta; "bisa" untuk kemungkinan. Hook tidak boleh menjanjikan lebih dari isi (aset yang dijanjikan harus tertulis lengkap di caption atau naskah). Janji "gratis" harus berlaku tanpa tanda bintang.
8. **Dibayar sebelum detik 10.** Langkah pertama, hasil, atau barang bawa pulang mulai terucap sebelum detik 10 (±25 kata pada suara standar ±2,5 kata/dtk, termasuk kalimat persona "Saya Aulia Rahman." bila suaranya suara Aul sendiri). Aturan lama "±40 kata" setara ±16 detik, lebih lama dari rata-rata tonton TikTok Aulia (4-17 dtk). Video AI Indonesia 100 rb+ masuk langkah pertama di sekitar detik 10 (median, n=9); video Aulia sekitar detik 40. Konteks, konsep, dan mekanisme datang setelah langkah pertama.
9. **Bisa digambar** di detik 0-3 (sketsa tahap 3), dan **terbaca utuh di frame 0**: kalimat pertama tampil lengkap sebagai teks di layar sejak detik pertama (feed sering bisu), ditambah satu benda nyata (layar asli, kartu harga, postingan yang dikenal). Video 187 rb @hisvill dibuka dengan tangkapan layar postingan yang sudah dilihat penonton ("Pernah lihat ini?").
10. **Uji salah paham.** Tulis satu kalimat tebakan isi video dari hook saja. Bila beda dari isi naskah, gugur.
11. **Kalimat 2 tidak boleh mengulang kalimat 1**, dan tidak boleh berupa pemanasan.
12. **Kalimat 2 dan seterusnya tidak menarik kembali janji** sebelum langkah pertama: tidak mengecilkan taruhan ("nggak kerasa bedanya", "sama aja"), tidak menyaring penonton ("syaratnya minimal Pro", "paket individu nggak dapat", "cuma paket Team"), tidak membantah hook sendiri ("Tapi ini bukan aplikasi chat"), tanpa rujukan sumber lisan ("menurut halaman bantuan", "contoh resmi Anthropic", "dari dokumentasinya"). Di setiap video Aulia yang diukur, salah satu kalimat ini sedang terucap tepat di detik rata-rata tonton. Syarat dan batasan tetap disebut, satu kalimat setelah langkah pertama; sumber pindah ke kartu bukti di layar dan caption. Bila syaratnya begitu sempit sampai hook menyesatkan tanpanya, sebut segmen itu **di kalimat pertama** ("Pakai Claude Pro?"); kalimat pertama dikecualikan dari gerbang ini dan dari cek otomatis.

## 5. Uji buta yang dikalibrasi

Persona simulasi pernah meloloskan hook yang ternyata sepi. Karena itu uji ini hanya penyaring, bukan bukti, dan wajib dikalibrasi.

Kirim ke subagent baru (`model: sonnet`), tanpa naskah dan tanpa penilaian Anda, **gabungan** hook yang lolos gerbang + 4 hook menang + 4 hook kalah dari set kalibrasi di `data-hisvill.md`, diacak, tanpa label. Dua persona, dinilai terpisah:
- **Pemula AI**: usia 20-35, baru memakai ChatGPT/Gemini untuk kerja, scroll cepat, berhenti hanya bila ada sesuatu yang bisa langsung dipakai, atau "ini soal saya".
- **Owner**: pemilik usaha kecil, scroll sambil menunggu pesanan, peduli uang, pelanggan, waktu.

Minta untuk tiap hook: BERHENTI atau SCROLL, tebakan isi video, alasan satu kalimat; lalu peringkat 1-5 hook teratas.

**Pelajaran dari TH-193 (11 Des 2026):** dua putaran dengan set kalibrasi @hisvill gagal memisahkan menang dari kalah. Putaran 1: Pemula berhenti di 3/6 hook menang tapi 6/6 hook kalah. Putaran 2 (kuota berhenti dibatasi, persona dianggap pengikut akun): Pemula 4/6 vs 3/6, Owner 3/6 vs 3/6. Penguji simulasi terlalu menyukai masalah konkret yang terasa dekat (potong video, label AI, kode OTP) dan tidak bisa menilai sambungan seri atau permintaan. Karena itu: **uji buta hanya boleh dipakai untuk menggugurkan**, yaitu membuang hook yang di-SCROLL oleh semua penguji di semua putaran. Jangan dipakai untuk memilih pemenang. Pemenang dipilih dari gerbang dan data tipe hook di `data-hisvill.md`.

**Aturan sah:** hook menang kalibrasi harus mendapat BERHENTI dari persona yang relevan lebih sering daripada hook kalah. Bila penguji tidak bisa memisahkan menang dari kalah, uji dinyatakan tidak sah: ulangi dengan subagent baru dan instruksi yang lebih ketat, maksimal dua kali. Bila tetap tidak sah, laporkan "uji buta tidak sahih" dan pilih hook lewat gerbang saja; jangan menulis "lolos uji".

Hook yang dipilih harus masuk 3 teratas di persona sasarannya, dan tebakan isinya cocok dengan naskah.

**Mode otomatis (dipanggil `/auto-post` lewat `naskah`).** Satu putaran uji buta saja, hanya untuk menggugurkan hook yang di-SCROLL semua penguji. Tidak sah pun tidak diulang: pilih lewat gerbang, dengan syarat hook utama memakai pola 1-6 atau meniru mekanisme salah satu `hook_menang` di tab `Arah`; Potensi ditulis `proksi`. Tanpa salah satu itu, laporkan "hook belum cukup kuat" dan `/auto-post` pindah ke cadangan. Alasannya: dua uji tidak sah berturut-turut memakan waktu dan biaya tanpa informasi (TH-193, TH-194).

## 6. Keluaran

Laporkan ringkas:
- **Utama**, **Cadangan A**, **Cadangan B** dari pola berbeda. Tiap hook: Ucap (2 kalimat), Layar (detik 0-3), pola, barang bawa pulang, dan **Langkah pertama** (kalimat langkah/hasil pertama yang terucap sebelum detik 10, gerbang 8).
- Hasil gerbang dan uji (sah atau tidak sah). Jangan menulis "pasti viral"; yang membuktikan hanya retensi 3 detik setelah posting.
- Hook lama yang diganti dan alasannya dalam satu kalimat.
- Bila ide tidak punya barang bawa pulang: sebut itu, dan usulkan aset yang harus ditambahkan ke naskah/caption.

Bila dipanggil dari `naskah`/`auto-post`, kembalikan hook ke tahap pemanggil dan tulis ke kolom Hook utama, Hook cadangan, dan Hasil uji (aturan tulis sheet di `naskah/references/tab-talking-head.md`).

## 7. Setelah tayang

Catat pola hook dan play 48 jam di tab `Performa`; `/belajar` menghubungkannya ke pola di tahap 2 dan menambah hook menang dan kalah akun Aulia ke set kalibrasi. Dua hook cadangan dipakai untuk uji A/B di video berikutnya dari seri yang sama.
