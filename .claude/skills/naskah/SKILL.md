---
name: naskah
description: Produksi naskah Reels (talking head, faceless kanvas, dan tutorial rekam layar) untuk personal brand Aulia Rahman dari Google Sheet content bank. Dua mode. "pecah": memecah baris bank CORE menjadi 2-3 ide talking head low effort dan menulisnya ke tab "Talking Head". "naskah" (default): menulis naskah dari baris tab Talking Head berstatus dipilih (atau ID yang disebut), dengan lembar fakta terverifikasi dan cek freshness ≤14 hari (skill challenge), asah hook untuk potensi viral, penulisan dengan aulia-brand yang dikunci ke lembar fakta, challenge teknis, review brand terpisah, dan cek klaim. Gunakan ketika pengguna meminta /naskah, pecah CORE, bikin naskah dari bank ide, atau batch script talking head. Ide fresh di luar CORE dicari dengan /ide-konten.
---

# Naskah talking head

Baca dulu [tab-talking-head.md](references/tab-talking-head.md) (kolom, syarat produksi, anti dobel, aturan tulis sheet).

Input: Google Sheet content bank (link di `CLAUDE.md`; tidak perlu mencari di Drive), lalu salah satu:
- `/naskah pecah <ID CORE...>`: mode pecah.
- `/naskah <TH-xxx...>`: mode naskah untuk ID tersebut. Jika ID tidak ada di Talking Head, cari nomor barisnya di ArchiveTH dengan `MATCH` di tab `Cari` lalu baca baris itu saja; jangan membaca arsip penuh.
- `/naskah` saja: mode naskah untuk semua baris Talking Head berstatus `dipilih`, maksimal 8. Jika lebih dari 8, ambil 8 teratas dan sebutkan sisanya.
- `/naskah ulang <ID Naskah>`: daur ulang naskah yang sudah tembus (lihat bagian "Daur ulang pemenang").

Audiens Reels, urut dari yang terbukti ditonton (PL-002, PL-012, riset 15 Des 2026): **orang Indonesia yang baru belajar memakai AI** (karyawan, freelancer, mahasiswa), **pembuat konten**, lalu owner dan tim kecil. Tulis supaya pemula total paham tanpa merasa digurui; contoh usaha boleh, asal pemula tetap bisa mempraktikkannya.

Format: Instagram Reels (talking head atau faceless `/video-karakter` mode kanvas). **Durasi mengikuti muatan**, bukan sebaliknya. Revisi 15 Des 2026 (`dates/2026-12-15/riset-hisvill-semua-reels.md`): di IG Aulia, video 100-130 detik median 1.548 views (n=4), di bawah 100 detik ±220 (n=22); di @hisvill 130 detik ke atas median 14,5 rb vs ±7,5 rb. Standar padat 60-80 detik (5 Nov) dicabut: yang dipangkas adalah pengulangan dan kalimat pengaman, bukan langkah dan contoh.
| Struktur | Durasi | Kata lisan |
|---|---|---|
| Tutorial langkah, Nitip | 90-150 dtk | 220-380 |
| Penjelasan satu tugas | 80-130 dtk | 200-320 |
| Perbandingan per kasus | 90-130 dtk | 220-320 |
| Behind the AI, Mode unlock | 60-100 dtk | 150-250 |
| Tumpukan jebakan | 45-75 dtk | 120-190 |
Angka kata mengikuti suara standar (±2,4-2,6 kata/dtk; @hisvill 2,37, Aulia 2,48). Di bawah batas bawah boleh, asal semua langkah dan contoh sudah lengkap; jangan memanjangkan dengan pengulangan.
Panjang hanya boleh bila tiap 10-15 detik ada langkah baru, contoh baru, atau perubahan peraga. Video panjang tanpa muatan kalah (riset `dates/2026-11-04/riset-hisvill.md`: 177 detik tanpa rekaman asli gagal, 85-166 detik dengan langkah nyata menang).

## Mode otomatis (dipanggil `/auto-post`)

Run terjadwal tidak punya orang yang menjawab. Semua tahap mode naskah tetap jalan, dengan perbedaan ini:
- **Tidak ada pertanyaan ke pengguna.** Di tempat skill ini menyuruh bertanya (klaim kemampuan tanpa bukti praktik, wawancara perbandingan, "Perlu konfirmasi Aul" soal fakta), ide **gugur** dan `/auto-post` pindah ke cadangan. Butir yang hanya soal gaya diselesaikan dengan default.
- **Struktur dan durasi dari cetakan** (`auto-post/references/cetakan.md`, kolom Cetakan di Alasan Skor). Rentang durasi cetakan menimpa tabel durasi di atas. Struktur di tahap 3 tetap dipakai di dalam cetakan (contoh: cetakan E memakai Perbandingan per kasus).
- **Hook** lewat `hook` mode otomatis (satu putaran uji buta, hanya untuk menggugurkan; `hook_menang` di tab `Arah` dihitung bank hook tembus).
- **Skor dinilai ulang** setelah hook dan naskah final (tahap `naskah` di `references/skor-ide.md`) dan ditulis ke sheet; `/auto-post` yang memutuskan lolos atau tidak.
- **Klaim hasil.** Hasil yang disebut di naskah (prompt yang diuji, keluaran, video jadi) harus benar-benar dibuat di putaran itu dengan alat yang disebut, dan berkasnya disimpan di folder video. Tidak bisa dibuat: ide gugur.
- Keluaran tahap 6 wajib memuat baris `Langkah pertama:` dan lolos `cek-awal.mjs --naskah - --otomatis --suara <aulia|stok> --durasi <rentang cetakan>` sebelum ditulis ke sheet (`--suara` wajib, dari `/auto-post` langkah 0).
- **Persona mengikuti jenis suara** yang dipilih `/auto-post`: suara Aulia (klon suaranya) wajib "Saya Aulia Rahman." setelah kalimat hook, di detik 2-7; suara stok tidak mengucapkan "Aulia" atau "Rahman" dan narator tidak berbicara sebagai "saya"/"aku" (prompt atau komentar yang dibacakan di dalam tanda kutip boleh memuat "saya"; naskah ditulis tanpa orang pertama: "Buka Claude", bukan "Saya buka Claude"; nama tampil di header dan kartu profil). Penonton tidak boleh mengira suara stok adalah suara Aul. `cek-awal --suara` memeriksa keduanya.
- **Peminta tidak disebut** di naskah run terjadwal: tidak ada handle atau nama orang dari komentar. "Ada yang minta di komentar" boleh; "banyak yang minta" hanya bila Peminta ≥2 akun.
- **Penutup tanpa janji episode bertanggal**: "Follow buat episode berikutnya.", bukan "besok kita bahas X" (run besok bisa memilih ide lain). Kerangka butir 6 (penutup episode) dan butir 7 (ajakan komentar lisan) hanya untuk naskah manual; di mode otomatis video ditutup ritual pendek atau panjang butir 9, dan pilihan episode A/B serta ajakan komentar ada di caption. Reviewer brand tidak menandai ketiadaan ajakan komentar lisan di mode otomatis.
- **Susulan terobosan** (`/auto-post` Mode ikuti): naskah baru yang berdiri sendiri bagi penonton baru. Rujukan ke bagian sebelumnya satu kalimat, **sesudah** langkah pertama, karena rujukan di depan menunda bayaran hook. `Layar:` boleh memuat "Bagian 2".
- **Batas pada cetakan A** (daftar alat gratis): batas tiap alat cukup di layar (kartu) dan caption; yang diucapkan hanya satu kalimat batas paling material, setelah langkah pertama.
- Tidak ada `[ISI: ...]` (slot suara Aul) atau `[REKAM: ...]` di naskah final; `Perlu diisi` harus "Tidak ada".
- Review brand (tahap 4b) harus "Sudah selaras". Revisi setelah review dikirim ke review ulang satu kali; masih belum selaras berarti gagal.
- Setiap perulangan (uji penonton awam, challenge ulang, cek-awal ulang) maksimal 2 putaran.

## Mode pecah (CORE → ide talking head)

Untuk setiap ID CORE yang diminta:
1. Baca barisnya: Business Problem, Aul Angle, Hook A/B/C, Cost Lens, Application Lens / Guardrail, Fresh Trigger.
2. Ambil 2-3 poin yang bisa berdiri sendiri: penalaran biaya, kerangka keputusan, guardrail, istilah, reaksi atas pemicu, **atau demo/tutorial yang bisa direkam layar oleh Aulia** (Format `tutorial`, langkah ditandai `[REKAM: ...]`). Yang butuh hasil tes panjang tetap tinggal di CORE. Jangan paksa: jika bahannya hanya cukup untuk 1, buat 1.
3. Cek pemicu dengan WebSearch untuk mengisi Tanggal pemicu dan Status fresh (aturan di tahap 1 mode naskah).
4. Setiap pecahan wajib lolos syarat kedalaman (kolom Anggapan dan Padahal terisi), syarat produksi, dan anti dobel. Isi kolom Format (`ucap` atau `tutorial`). Poin yang hanya berupa saran atau kerangka tanpa padahal tidak dipecah.
5. Tulis ke tab Talking Head dengan Sumber `CORE#<id>`, Status `usulan`, dalam satu panggilan. Jangan mengubah tab CORE.

Laporkan tabel ringkas (ID TH, dari CORE#, Hook) dan ide CORE yang tidak bisa dipecah beserta alasannya.

## Mode naskah

### 1. Lembar fakta
Jalankan `challenge` tahap **fakta** untuk seluruh batch. Hasilnya lembar fakta terverifikasi per topik di tab **Fakta** beserta status freshness (Fresh / Evergreen / Basi). Ide Basi, atau yang fakta intinya tidak bisa diverifikasi, tidak ditulis: laporkan dan usulkan sudut lain atau buang. Fakta inti = **padahal** di sheet. Jika padahal ternyata keliru atau hanya opini, ide tidak ditulis. Jika lembar fakta menemukan padahal yang lebih kuat dari yang di sheet, pakai yang lebih kuat dan perbarui kolom Padahal.

**Klaim kemampuan diverifikasi sampai praktik.** Kalimat seperti "bisa", "jalan", "gratis", "tanpa bayar", atau "cukup di paket X" adalah klaim bahwa penonton bisa menyelesaikan jalurnya, bukan sekadar bahwa fiturnya terdaftar. Daftar fitur di halaman harga tidak cukup: cek alat yang benar-benar dipakai di jalur itu (mis. Claude Code minimal Pro, walau chat gratis bisa menulis kode). Bila lembar fakta tidak punya bukti praktik, tanyakan ke pengguna sebelum menulis; pengguna yang memakai alatnya sehari-hari, dan jawabannya mengalahkan dugaan dari dokumentasi.

**Topik perbandingan (A vs B, alat vs alat, paket vs paket): matriks dulu, wawancara pengguna dulu.** Pelajaran TH-099 (6 Nov 2026): versi pertama menyusut jadi "beda lisensi doang" karena lembar fakta disusun dari halaman fitur, lalu tiap koreksi memangkas pembeda yang sebenarnya.
- Sebelum `challenge` fakta, tanya pengguna 2-3 pertanyaan: apa beda yang terasa saat memakai keduanya, kenapa memilih yang dipakai sekarang, dan untuk kasus apa. Jawaban "tidak terasa bedanya" bukan alasan berhenti: itu sudut yang jujur ("untuk video kayak gini sama aja, bedanya di kasus X dan Y") dan pengalaman itu masuk naskah.
- Minta `challenge` fakta menyusun **matriks tiga kolom**: hanya/jauh lebih mudah di A, hanya/jauh lebih mudah di B, dan sama-sama bisa. Tiap baris diverifikasi ke dokumentasi resmi **terbaru** (fitur cepat saling menyusul; contoh: Player, Lambda, GSAP, editor visual ternyata sudah ada di kedua alat). Kolom "sama-sama bisa" dilarang dipakai sebagai pembeda di hook, naskah, maupun caption.
- Cari **satu mekanisme** yang menjelaskan sebagian besar perbedaan (contoh: Remotion menggambar tiap halaman dari nomor frame, HyperFrames mem-pause lalu memotret di detik yang diminta, sehingga animasi tempelan jalan di satu dan berkedip di yang lain). Mekanisme ini bagian "kenapa" dan kandidat adegan metafora.
- Susun 3-4 **skenario pilih** ("Kalau Anda mau X, pakai Y, karena Z") dari matriks; struktur naskah = Perbandingan per kasus (tabel durasi).

### 2. Asah hook

**Panggil skill `hook` untuk tahap ini.** Skill itu memegang pola, gerbang, dan uji buta yang dikalibrasi dengan data hook @hisvill (hadiah, permintaan dikabulkan, lanjutan seri menang; pertanyaan umum, pengumuman fitur, dan adegan tanpa taruhan kalah). Bila isi di bawah bertentangan dengan `hook`, `hook` yang menang. Ide tanpa barang bawa pulang ditambah asetnya dulu, atau dilaporkan lemah.
Bila tab `Pelajaran` ada, baca dulu baris berstatus `indikasi`/`terbukti` yang Dipakai oleh-nya menyebut `naskah` (hasil `/belajar`: pola hook, struktur, dan panjang yang terbukti atau gagal di akun sendiri). Jadikan kecenderungan, bukan larangan, dan sebut aturan yang dipakai di laporan. Hook yang sengaja menyimpang jadi bahan uji A/B (tulis di Hook cadangan).


**Hook dulu, tapi isi tidak ikut menyempit.** Hook diasah dan diuji buta lebih dulu seperti biasa; pemenang uji buta tetap dipakai, karena hook yang menentukan orang berhenti scroll. Hook adalah pintu masuk, bukan seluruh isi: janji hook wajib dibayar sebelum detik 10 (langkah, hasil, atau barang bawa pulang mulai terucap; gerbang 8 dan 12 skill `hook`), lalu naskah tetap harus lolos gerbang kedalaman (untuk perbandingan: minimal tiga pembeda nyata + satu mekanisme). Contoh TH-099: hook "Dua-duanya gratis. Satu berhenti gratis di orang keempat" dibayar di kalimat kedua (lisensi Remotion), lalu "Tapi bedanya bukan cuma itu" membuka empat kasus dan mekanisme. Kesalahan versi 1 bukan hooknya, melainkan seluruh naskah ikut menyusut ke satu poin hook. Hanya bila hook tidak bisa dibayar tanpa membuat isi dangkal, hook-nya yang diganti, bukan isinya.

Hook menentukan penonton berhenti scroll atau tidak. Ini tahap terpenting; jangan diringkas. Pakai skill `social` (bagian Hook Formulas, The 3-Second Rule, dan No AI Tells) sebagai acuan tambahan. Kalau bertentangan, aturan skill ini dan `aulia-brand` yang menang. Pola bahasa NLP di `references/pola-bahasa-nlp.md` (pacing lalu leading, reframing, Meta Model, bahasa indrawi) boleh dipakai untuk menulis kandidat hook; pola terlarangnya tidak boleh. Hook tetap wajib lolos gerbang 2c dan uji buta.

**a. Penonton dan taruhannya.** Sebelum menulis hook, jawab dua hal (tidak disimpan):
- Untuk siapa padahal ini benar? Contoh: hemat dari model kecil hanya terasa bagi yang bayar per pemakaian, bukan langganan bulanan flat. Jika padahal hanya berlaku untuk sebagian audiens, hook wajib menyebut segmen itu ("Bayar AI per pemakaian?") atau pilih sudut yang berlaku luas. Jika tidak bisa, laporkan ide itu sebagai lemah.
- Apa yang **didapat** penonton, dalam kata konkret: alat yang bisa langsung dipakai, waktu yang dihemat, uang yang tidak perlu dikeluarkan, kemampuan baru, atau cara membedakan yang tadinya membingungkan. Baru kemudian apa yang hilang bila salah. Default hook adalah untung (hadiah, kemampuan, kejelasan); hook rugi hanya bila taruhannya nyata dan bersumber.

**b. Tulis 12 hook dari minimal 6 pola berbeda** (maksimal 3 per pola, minimal 3 hook dari pola untung 12-15 atau 2, 5, 9). Sertakan hook dari sheet sebagai salah satu kandidat.
1. Akibat konkret: "Chatbot AI Anda bisa janji retur yang nggak ada."
2. Anggapan dibalik: "Banyak yang mikir X. Padahal Y."
3. Kutipan yang akrab: "'Kak, bisa retur?' Chatbot Anda jawab apa?"
4. Berhenti/jangan: "Berhenti pakai model AI paling mahal buat ngerangkum chat."
5. Kata pembuatnya sendiri: "Pembuat Claude sendiri nyaranin model kecil buat ngerangkum chat."
6. Angka berkonteks, hanya dari lembar fakta.
7. Kontras pendek: "Salah rangkum bisa dibenahi. Salah kirim, lain cerita."
8. Pertanyaan yang langsung kena, bukan "pernah nggak": "Email bisa nyuruh AI Anda?"
9. Perintah fisik: "Matikan wifi. Notulen AI ini tetap jalan."
10. Adegan + jebakan: "Foto ini lolos cek AI Google. Belum tentu asli."
11. Rugi sebelum untung: "Toko online Anda bisa kena denda sebelum laku satu pun." Kerugian besar + kontras "belum dapat apa-apa". Hanya untuk Tumpukan jebakan dengan angka bersumber; patuhi `aulia-brand` aturan 5 (rasa takut bukan pengganti alasan).
12. Hadiah + jangkar harga: "Masih beli kelas prompt jutaan? Sini, saya kasih caranya gratis." Sebut harga pasar yang nyata (dari lembar fakta) lalu berikan alternatif gratis yang benar-benar ada di video. Hook terlaris di akun pembanding Indonesia (@hisvill, 180 rb play).
13. Permintaan dikabulkan: "Banyak yang minta tutorial Hermes. Hari ini kita pasang bareng dari nol." Hanya bila permintaan itu nyata (kolom Peminta di sheet atau komentar yang ditempel pengguna).
14. Janji hasil di akhir: "Di akhir video ini, Anda bisa membedakan chatbot dan agent dalam tiga detik." Hasil harus konkret dan benar-benar dibayar.
15. Identitas / baru lihat bungkusnya: "Kalau Anda pikir ChatGPT itu AI-nya, Anda baru melihat bungkusnya." Membalik anggapan yang dipegang orang pintar, tanpa merendahkan.

**c. Gerbang wajib.** Hook gugur kalau satu saja gagal; tidak ada nilai "cukup".
1. Kalimat pertama maksimal 9 kata, terucap dalam 3 detik oleh suara standar (±2,6 kata/detik; angka dihitung sebagai kata yang diucapkan, mis. "30 ribu dolar" = 3 kata). Angka, benda, atau taruhannya muncul di 4 kata pertama, karena detik pertama yang menentukan.
2. Kalimat pertama sudah memuat benda yang dikenal owner (chatbot, email, tagihan, model AI, admin) **dan** taruhan atau pembalikannya. Pemanasan dilarang: "Coba tebak", "Pernah nggak", "Jadi gini", "Halo", "Di video ini", "Tahukah Anda". Yang boleh ditunda hanya *kenapa*-nya, bukan *apa* taruhannya.
3. Uji scroll: baca kalimat pertama saja. Bisakah dijawab "kalau lanjut nonton, penonton dapat atau terhindar dari apa"? Jika kabur, gugur.
4. Uji salah paham: tulis satu kalimat tentang apa yang akan dikira penonton isi videonya. Jika berbeda dari isi naskah, gugur (clickbait atau terlalu kabur).
5. Berdasar: setiap klaim di hook ada di lembar fakta, pakai "bisa" untuk kemungkinan. Tidak menakut-nakuti, tidak absolut, tidak menyindir.
6. Relevan untuk segmen di (a).
7. Milik penonton: kalimat pertama menyebut benda, kebiasaan, atau anggapan milik penonton dengan "Anda" ("form daftar Anda", "prompt Anda cuma satu kalimat?", "Anda pikir ChatGPT itu AI-nya?"), bukan hal umum. Penonton harus bisa membatin "itu saya".
8. Kata kerja taruhan diuji (hanya hook rugi): bila hook memuat kerugian, tulis dua versi kata kerja dan bawa keduanya ke uji buta (mis. "dituntut" vs "berutang", "diblokir" vs "kena biaya", "bocor" vs "terlihat orang"). Di akun pembanding, naskah dengan isi serupa dapat 1,46 juta views dengan "sued" dan 19 ribu dengan "owe". Tetap patuhi gerbang 5: kata yang lebih tajam tetap harus benar menurut lembar fakta.
9. Bisa digambar: hook bisa divisualkan di detik 0–3 dengan peraga `/video-karakter` mode kanvas (kartu harga yang dicoret jadi Rp0, dua kartu A vs B, benda milik penonton, layar HP asli). Tulis sketsa visual satu kalimat. Hook yang hanya kuat diucapkan tapi tidak punya gambar, gugur.

**d. Uji buta.** Kirim hook yang lolos gerbang (Ucap + Layar) ke subagent terpisah (`model: sonnet`), tanpa naskah dan tanpa penilaian Anda, dengan dua persona yang dinilai terpisah (Owner dan Pemula AI):
- **Owner:** owner usaha kecil di Indonesia yang sedang scroll Reels sambil menunggu pesanan, tidak tertarik teknologi kecuali menyangkut uang, pelanggan, atau waktu.
- **Pemula AI:** penonton Reels usia 20-35 (karyawan, freelancer, mahasiswa) yang baru mulai pakai ChatGPT/Gemini untuk kerja, ingin hasil lebih bagus tanpa bayar kelas, berhenti kalau dijanjikan sesuatu yang bisa langsung dipakai, penasaran, atau merasa "ini soal gue". Audiens ini sama pentingnya dengan owner.

Untuk tiap hook dan tiap persona: BERHENTI atau SCROLL, tebakan isi video, dan alasan; lalu 3 hook terkuat per persona, dan masalah utama hook yang di-scroll kedua persona. Jika tebakan soal isi video meleset dari naskah, hook itu gugur. Jika pilihannya berbeda dari pilihan Anda, ikuti pilihannya. Hook yang di-scroll kedua persona ditulis ulang dan diuji lagi dengan subagent **baru** (jangan memakai ulang subagent yang sudah melihat versi lama). Maksimal dua putaran; jika masih kalah di kedua persona, laporkan ide itu berpotensi rendah, jangan dipaksa.

**e. Pilih** 1 hook utama + 2 cadangan dari **pola yang berbeda**, supaya cadangan bisa dipakai untuk uji A/B saat posting. Uji A/B dengan dua unggahan hanya untuk produksi manual atas keputusan Aul; mesin (`/auto-post`) melarang unggah ulang dalam 14 hari. Uji A/B saat posting harus disengaja: isi sama, jeda unggah minimal 3 jam, dan **hook baru diunggah lebih dulu** supaya efek hook tidak tercampur dengan efek urutan (pada pasangan tidak sengaja di akun ini, versi kedua selalu lebih ditonton di Instagram). Catat jam dan hook tiap versi di kolom Catatan review. Ringkasan uji buta disimpan di kolom **Hasil uji**, dan potensinya di kolom **Potensi** (aturan di tahap 6).

Gerbang ini menaikkan peluang, bukan menjamin viral. Jangan menyebut hook "pasti viral" di laporan; yang membuktikan adalah data retensi 3 detik setelah posting.

### 3. Tulis naskah
Panggil skill `aulia-brand` mode Create. Pakai skill `social` (bagian Hook Formulas, The 3-Second Rule, dan No AI Tells) sebagai acuan tambahan. Kalau bertentangan, aturan skill ini dan `aulia-brand` yang menang. Pilih struktur dulu.

Sebelum menulis, tetapkan dua hal (tidak disimpan): **elemen STEPPS utama** selain Practical Value (`references/stepps.md`), dan wujudnya di naskah (siapa yang akan dikirimi video ini oleh penonton, pemicu harian yang disebut, atau momen kagum di bagian kenapa); serta **bukti janji brand** yang dibayar video ini (`aulia-brand/references/subiakto.md`: mekanisme yang membuat rumit jadi jelas, atau pilihan hemat yang bersumber). Saat menulis, pakai pola bahasa di `references/pola-bahasa-nlp.md`: pacing lalu leading di bagian Anggapan, reframing atau Meta Model di Padahal, chunk down di langkah, chunk up di aturan bawa pulang.

**Sepuluh detik pertama (wajib semua struktur, 16 Des 2026; `dates/2026-12-15/riset-retensi-10-detik.md`):**
- Detik 0-3: hook (benda, angka, atau taruhan milik penonton). Segmen sempit, bila perlu, disebut di sini ("Pakai Claude Pro?").
- Detik 3-10: kalimat kedua, persona ("Saya Aulia Rahman.", butir 8 di bawah, hanya dengan suara Aul sendiri), lalu **langkah pertama, hasil jadi, atau barang bawa pulang** mulai terucap. Totalnya ±25 kata. Tulis kalimat itu kata per kata sebagai `Langkah pertama:` di blok hook; `/video-karakter` memakainya untuk `payoff` di storyboard.
- Sebelum langkah pertama **tidak boleh ada**: syarat paket, batasan, bantahan hook ("tapi ini bukan..."), pengecil taruhan ("nggak kerasa bedanya", "sama aja"), nama sumber lisan ("menurut halaman bantuan", "contoh resmi"), atau pembuka berita bertanggal ("Sejak 7 Oktober..."). Semuanya tetap boleh, satu kalimat, setelah langkah pertama (anggaran kalimat pengaman di aturan gaya tetap berlaku).
- `Janji:` ("Aturan milihnya di akhir.") boleh ada sebelum langkah pertama, tapi **bukan pengganti** langkah pertama: janji menunda, langkah membayar.
- Konsep dan mekanisme ("skill itu sebenarnya folder berisi SKILL.md") datang setelah penonton mendengar langkah atau hasilnya.
Contoh. Lama (Skill Claude, langkah pertama di detik 39, rata-rata tonton TikTok 16,7 dtk): "Anda nggak usah beli skill Claude. ... Skill itu cara kerja yang disimpan ... Wujudnya folder, intinya satu file teks bernama SKILL.md ..." Baru: "Anda nggak usah beli skill Claude. Claude bisa bikinin sendiri. Saya Aulia Rahman. Satu, kerjakan satu tugas bareng Claude, misalnya balas chat pelanggan." lalu minta jadi skill, unggah, pakai, hasil, baru penjelasan foldernya.
Gerbang otomatisnya `cek-awal.mjs --naskah` di tahap 6.

**Satu kalimat inti (Made to Stick, Heath & Heath 2007: Simple).** Sebelum menulis, tulis `Inti:` di blok hook: satu kalimat yang ingin diingat penonton ("Tiga kebutuhan AI Anda bisa gratis; bayar hanya kalau mentok di upload dan gambar."). Baris `Inti:` adalah catatan, bukan ucapan (`cek-awal` tidak menghitungnya). Semua kalimat lain melayani inti itu, dan aturan bawa pulang di akhir adalah inti yang diucapkan ulang, bukan kalimat tambahan.

**Kerangka wajib semua struktur** (dari riset @hisvill, `dates/2026-11-04/riset-hisvill.md`):
1. **Bawa pulang.** Tiap video memberi satu hal yang bisa langsung dipakai: prompt/template (lengkap di caption atau komentar yang disematkan), langkah bernomor, atau satu aturan satu kalimat ("Butuh saran, pakai chatbot. Butuh pekerjaan selesai, pakai agent."). Video yang hanya memotivasi ("AI bisa jauh lebih dari itu") gugur.
2. **Janji eksplisit** untuk video >60 detik, di kalimat 2-3: "Di akhir video ini, Anda bisa ..." atau "Prompt-nya saya kasih di akhir." Tulis `Janji:` di blok hook. Bayar persis di akhir.
3. **Kait ulang tiap ±30-40 detik**: satu kalimat yang membuka loop kecil sebelum bagian berikutnya ("Nah, di langkah berikutnya ada satu bagian yang sering bikin orang mengira gagal. Padahal solusinya sederhana.").
4. **Satu tugas konkret yang dialami semua orang** sebagai contoh (folder Download berantakan, balas chat pelanggan, bikin rencana promosi), dikerjakan dengan dua cara bila membandingkan.
5. **Satu analogi universal** (mesin, mobil, supir; restoran vs masak sendiri; kunci rumah). Analogi regional (andong Malioboro) hanya sebagai bumbu, bukan analogi utama.
6. **Episode.** Bila naskah bagian dari arc (kolom Arc di sheet), sebut episode sebelumnya dalam satu kalimat ("Kemarin kita bahas anatomi prompt.") dan tutup dengan episode berikutnya atau voting ("Mau Hermes atau OpenCode dulu? Tulis di komentar.").
7. **Penutup = ajakan komentar yang bisa dijawab dalam 3 detik**, lalu ritual tetap (butir 9). Yang dijawab orang: permintaan konkret ("Mau tutorial alat apa berikutnya? Tulis namanya."), pilihan episode ("Besok skill atau suara narasi? Tulis satu kata."), atau minta bantuan ("Kalau gagal, tempel pesan error-nya di komentar."). Pertanyaan pengalaman atau opini ("Pekerjaan apa yang rela Anda serahkan...?", "Apa kalimat pertama yang Anda ketik...?") menghasilkan 0 komentar di 10 post Nov-Des; jangan dipakai sebagai penutup utama.
8. **Pembuka persona (15 Des 2026; diperbarui 16 Des untuk tujuan "namaku viral").** Setelah hook dan kalimat kedua (detik ±3-6), satu kalimat pendek dengan **nama lengkap**: "Saya Aulia Rahman." atau "Saya Aulia Rahman, kita lanjut dari kemarin." Nama lengkap, bukan "Aulia" saja, karena yang ingin diingat dan dicari adalah "Aulia Rahman" (`aulia-brand/references/aset-pembeda.md`). Hanya bila suaranya suara Aul sendiri (rekaman atau klon suaranya); dengan suara stok, kalimat ini tidak diucapkan. Menyebut nama peminta hanya di naskah yang Aul tulis atau setujui sendiri, bukan di run terjadwal. Di @hisvill, transkrip dengan "Hai, saya Hisyam" median 10,3 rb (n=50) vs 7,5 rb tanpa (n=19); penonton tahu siapa yang bicara dan siapa yang di-follow (korelasi; video berpersona juga cenderung lebih baru dan lebih matang). Jangan lebih dari satu kalimat.
9. **Ritual penutup tetap**, sama di setiap video supaya jadi aset pembeda (Romaniuk: aset hanya bekerja bila konsisten; bunyinya tunggal di `aulia-brand/references/aset-pembeda.md`). Ritual dikecualikan dari aturan variasi pembuka dan penutup. Dua bentuk:
   - **Pendek (video ≤60 dtk, ±12 kata):** "Rumit jadi jelas. Kirim ke <orang konkret>. Follow buat episode berikutnya." Contoh: "Rumit jadi jelas. Kirim ke teman yang masih bayar ChatGPT. Follow buat episode berikutnya."
   - **Panjang (>60 dtk):** "Rumit jadi jelas." lalu aset ("Langkahnya ada di caption." bila memang ada), lalu ajakan kirim yang menyebut orangnya, lalu "Simpan dulu biar nggak lupa.", lalu "Follow buat episode berikutnya."
   Ajakan kirim menyebut orangnya karena STEPPS Practical Value (Berger 2013), dan Mosseri (Jan 2025) menyebut kiriman per jangkauan sinyal terkuat Instagram untuk non-follower; untuk TikTok belum ada pernyataan setara. Jangan menjanjikan topik episode berikutnya di video; pilihannya di caption. Transkrip @hisvill yang meminta simpan median 16 rb (n=23) vs 7,2 rb (korelasi, bukan bukti sebab).
10. **Rekaman layar asli untuk setiap langkah tutorial.** Tutorial tanpa rekaman (hanya kartu dan simulasi) tidak boleh diproduksi; tulis `[REKAM: ...]` dan minta Aul merekam, atau ubah jadi Penjelasan satu tugas. Semua tutorial pemenang @hisvill memperlihatkan layar asli aplikasi di bingkai HP dengan stepper bernomor.

**Memilih struktur** dari kolom Format di sheet dan bahannya: `tutorial` → Tutorial langkah (atau Nitip bila ada Peminta); membedakan dua hal yang membingungkan → Penjelasan satu tugas; membandingkan dua alat atau pilihan yang sama-sama bisa → Perbandingan per kasus; peluncuran fitur → Mode unlock; membongkar anggapan → Behind the AI; 4-6 risiko bersumber → Tumpukan jebakan. Dalam satu batch, minimal 60% naskah berupa Tutorial langkah, Nitip, atau Penjelasan satu tugas (riset 15 Des 2026: cara bikin/pakai median 1.342 views di IG Aulia, berita 207).

**Tutorial langkah** dipakai bila inti video adalah cara melakukan sesuatu di sebuah aplikasi (Format `tutorial` di sheet). Aulia merekam layarnya; naskah memandu rekaman.
1. **Hook** dari skill `hook`: hadiah + jangkar harga (pola 4) bila ada harga bersumber, permintaan dikabulkan (pola 1) bila ada peminta nyata, atau hasil + hambatan dihapus (pola 5). Pola "janji hasil di akhir" hanya sebagai kalimat kedua, karena gagal gerbang benda di 4 kata pertama bila jadi kalimat pertama.
2. **Janji** hasil akhir yang terlihat ("Di akhir video, satu kalimat Anda jadi prompt enam bagian."), atau langsung perlihatkan hasilnya.
3. **Langkah 1 sebelum detik 10.** "Kenapa ini berguna" (maksimal satu kalimat) dan rujukan episode sebelumnya pindah ke sesudah langkah 1. Syarat paket dan alat disebut satu kalimat setelah langkah 1, bukan sebelum.
4. **Langkah bernomor** ("Satu, buka Gemini. Dua, ..."): satu langkah satu kalimat pendek, angka diucapkan. Di atas tiap langkah baris `[REKAM: <layar dan tindakan>]` (mis. `[REKAM: HP · Gemini · ketuk ikon plus di kiri bawah]`). Kait ulang sebelum langkah yang sering gagal, dan solusinya.
5. **Hasil** diperlihatkan, lalu aset bawa pulang ("Prompt-nya ada di caption, langsung salin.").
6. **Batas** satu kalimat bila material (biaya, paket, privasi).
7. **Penutup** pertanyaan yang memancing permintaan berikutnya ("Mau versi ChatGPT-nya? Tulis di komentar.").
Fakta langkah (nama menu, letak tombol, paket yang dibutuhkan) wajib dicek ke dokumentasi resmi lewat `challenge`, dan ditandai `Perlu konfirmasi Aul` bila hanya bisa dipastikan saat merekam.

**Penjelasan satu tugas** dipakai untuk membedakan dua hal yang membingungkan (chatbot vs agent, model vs aplikasi, lokal vs online).
1. **Hook** anggapan dibalik (skill `hook` pola 2). 2. **Janji** cara membedakan. 3. **Satu tugas universal dikerjakan dua cara** dimulai sebelum detik 10 (ini `Langkah pertama`), langkah demi langkah sampai terasa bedanya. 4. **Pasangan nyata** (siapa punya apa, dari lembar fakta) disebut sambil jalan, setelah tugasnya mulai. 5. **Tiga pembeda** dalam satu kalimat masing-masing. 6. **Analogi** yang merangkum. 7. **Aturan bawa pulang** satu kalimat. 8. **Penutup** ajakan komentar konkret ("Mau saya praktikkan yang mana besok? Tulis A atau B.") dan ritual penutup.

**Perbandingan per kasus** dipakai untuk "A atau B?" ketika keduanya sama-sama bisa untuk kebanyakan orang (Remotion vs HyperFrames, ChatGPT vs Claude untuk tugas X).
1. **Hook** pemenang uji buta dari pembeda paling tajam (mis. biaya: "Dua-duanya gratis. Satu berhenti gratis di orang keempat."). Jangan pakai celah "untuk kasus umum sama aja, bedanya di N kasus": versi itu (TH-099 v2) dapat 278 views TikTok vs 1.352 versi pembeda tajam, dan penonton pergi tepat di "nggak kerasa bedanya". Dibayar dalam 1-2 kalimat. 2. **Kasus pertama sebelum detik 10** (ini `Langkah pertama`): situasi penonton + alat yang menang, lalu "Bedanya bukan cuma itu." 3. **Janji** aturan milih. 4. **Persamaan** satu kalimat setelah kasus pertama, sebagai dasar ("Dasarnya sama: Claude nulis resepnya, laptop yang masak."), bukan pengecil taruhan. 5. **Mekanisme** yang menjelaskan perbedaan (adegan metafora). 6. **Kasus 2-4**, tiap kasus satu-dua kalimat: situasi penonton + alat yang menang + kenapa, dengan bukti scrapbook bila ada. Kait ulang sebelum kasus ke-3. 7. **Biaya/lisensi** satu kalimat bila material. 8. **Aturan bawa pulang**: pilih dari kasusnya, plus jawaban untuk kasus umum ("pakai yang sudah terpasang"). 9. **Penutup** pertanyaan kasus penonton.

**Nitip (permintaan penonton)** = Tutorial langkah atau Penjelasan satu tugas yang dibuka dengan permintaan nyata (pola 13): kutip permintaannya, sebut nama peminta bila pengguna mengizinkan (kolom Peminta), lalu "saya kasih yang lebih praktis" bila memang ada. Seri brand: Nitip, Mas.

**Mode unlock** dipakai otomatis bila sumber ide adalah peluncuran fitur, produk, atau tonggak (lembar fakta punya bagian "Kemungkinan yang terbuka"). Inti video: *apa yang sekarang bisa dilakukan owner*, bukan apa yang perlu diwaspadai.
1. **Hook:** kemampuan baru dalam bahasa owner ("ChatGPT sekarang bisa bikinin alat hitung, langsung di chat.").
2. **Satu pemakaian konkret sebelum detik 10** (ini `Langkah pertama`): apa yang bisa diminta penonton hari ini, satu kalimat ("Ketik: bikinin kalkulator ongkir dari tabel ini.").
3. **Apa yang baru:** satu kalimat setelah pemakaian pertama: siapa yang kebagian dan kapan. Tanggal dan nama paket tidak boleh jadi pembuka.
4. **Kalimat khas seri** bila ada (Bukan Sulap: "Bukan sulap. Begini cara kerjanya.").
5. **Mekanisme:** satu-dua kalimat, kenapa itu mungkin (cukup tingkat tinggi).
6. **Kemungkinan terbuka (bagian terpanjang):** contoh resmi vendor, lalu 2-3 pemakaian konkret untuk usaha penonton (ditandai sebagai ide/saran, bukan klaim fakta). Penonton harus bisa membayangkan apa yang akan mereka minta besok.
7. **Batas:** maksimal satu kalimat. Maksimal sekitar 20% naskah. Jika peringatan lebih panjang dari daftar kemungkinan, naskah salah arah: tulis ulang.
8. **Penutup:** pertanyaan "mau coba apa dulu?" atau ajakan menyebut kasus mereka.
Syarat kedalaman tetap berlaku (ada mekanisme, ada padahal yang terbukti), tapi padahal berupa kemampuan baru yang terbukti, bukan celah.

**Tumpukan jebakan** (bukan default; maks 1 dari 5 naskah) dipakai bila lembar fakta memuat 4-6 risiko konkret yang masing-masing punya angka dan sumber (denda, tagihan, kebocoran, aduan), dan semuanya mengenai benda yang dimiliki penonton. Pola ini meniru reels faceless paling ramai di akun pembanding (@adilet.fndr, 1,46 juta views, analisis 2 Nov 2026):
1. **Hook rugi sebelum untung** (pola 11): angka total + benda milik penonton + "sebelum ... satu pun".
2. **Janji:** satu kalimat bahwa perbaikannya ada di akhir ("Perbaikannya cukup satu prompt, saya kasih di akhir."). Hanya bila payoff-nya benar-benar ada (prompt, checklist, template) dan ditulis lengkap di caption.
3. **Butir jebakan (4-6):** tiap butir satu-dua kalimat dengan pola tetap: *benda milik Anda* + *apa yang kurang* + *akibat dengan angka dan sumber* ("Form daftar Anda minta nomor WA tanpa izin. ..."). Tanpa pemanasan antar butir; pindah butir cukup dengan "Lalu," atau langsung benda berikutnya. Urutkan dari yang paling akrab ke yang paling mengejutkan.
4. **Kata kunci pembalik:** satu kata atau frasa yang menjelaskan *kenapa* angkanya bisa sebesar itu, diucapkan terpisah dengan jeda ("Kata kuncinya... *per*. Per pelanggan. Per pesan."). Inilah bagian #RumitJadiJelas-nya: mekanisme yang membuat semua butir masuk akal. Bila tidak ada mekanisme pemersatu, jangan pakai struktur ini.
5. **Payoff:** tindakan siap pakai ("Kirim link video ini ke Claude, minta audit semuanya" atau prompt di caption). Video harus bisa dipakai, bukan hanya ditonton; ini alasan orang menyimpan dan membagikannya.
6. **Penutup:** kalimat khas seri bila ada, lalu pertanyaan penutup atau CTA kata kunci (lihat "CTA kata kunci").
Gerbang 2c.5 tetap mutlak: setiap angka dari lembar fakta, pakai "bisa"/"sampai" untuk batas atas, dan tambahkan di caption "Bukan nasihat hukum" bila menyangkut regulasi. Angka akun pembanding (COPPA, CAN-SPAM, dst.) berlaku di AS/UE; jangan disalin untuk penonton Indonesia, cari padanannya lewat `challenge` (UU PDP, aturan e-commerce, hak cipta, perlindungan konsumen).

Untuk ide yang bukan peluncuran (membongkar anggapan keliru), pakai struktur "Behind the AI", dipetakan ke struktur reels brand:

1. **Anggapan** (masalah): ucapkan anggapan penonton seperti mereka mengucapkannya.
2. **Padahal** (penyebab sebenarnya) + **satu tindakan** yang bisa langsung dilakukan, sebelum detik 10 (ini `Langkah pertama`; versi lengkapnya di bagian 4). Atribusi sumber tampil di layar (`evidence`) dan caption; lisan cukup nama yang dikenal penonton ("kata OpenAI sendiri"), setelah tindakan pertama.
3. **Kenapa** (proses): mekanisme di balik padahal. Ini bagian terpanjang dan inti #RumitJadiJelas. Satu analogi aman boleh dipakai di sini.
4. **Artinya untuk Anda** (hasil): satu tindakan atau keputusan konkret. Checklist hanya jika memang perlu, maksimal tiga butir.
5. **Batas**: hanya jika material, satu kalimat. Jangan jadikan ritual.
6. **Penutup**: pertanyaan atau kalimat yang mengubah cara pandang, bukan "Jadi, cocok untuk Anda yang…". CTA boleh menyatu dengan pertanyaan ini.

**Kalimat khas seri (wajib):** "setelah pembuka" sejak 16 Des 2026 berarti setelah `Langkah pertama` terucap (pembuka = hook + persona + langkah atau hasil pertama), jadi kalimat khas tidak pernah mendorong langkah pertama melewati detik 10. Setiap seri yang punya kalimat khas di bagian "Kalimat khas seri" aturan `aulia-brand` wajib memuatnya **kata per kata**, di posisi yang ditentukan di sana (contoh: Bukan Sulap setelah pembuka sebelum mekanisme; Sing Murah Wae menjelang penutup setelah perbandingan hasil dan biaya total). Jangan diparafrasekan, dan jangan dipasang di seri lain. Isi dan analogi di sekitarnya yang menyesuaikan topik.

Aturan gaya:
- **Ngobrol santai, bukan dibaca.** Saya/Anda tetap, tapi pakai kata lisan secara alami (nggak, sih, kok, gitu, kayak, mikir, ngerjain, kan, nah) dan kata sambung obrolan ("Nah,", "Masalahnya,", "Kenapa?", "Jadi coba deh."). Uji: bacakan keras-keras; kalau terdengar seperti membaca dokumen, tulis ulang. Contoh nada: "Rapi sih. Tapi mahal." / "Nah, pembuatnya sendiri nggak bilang gitu."
- **Satu ide utama.** Buang ide kedua walau benar dan menarik (misalnya pengaturan tambahan atau fitur lain). Lebih baik satu poin yang nempel daripada empat poin yang lewat.
- Satu analogi utama dari dunia owner (gaji staf, ongkir, belanja bahan) lebih kuat daripada analogi abstrak. Bawa analogi yang sama dari hook, contoh, jebakan, sampai pertanyaan penutup; jangan ganti analogi di tengah naskah.
- **Analogi harus sedunia dengan contohnya.** Pilih analogi yang pekerjaannya sejenis dengan contoh nyata di naskah. Contoh memilah pesan pelanggan cocok dengan direktur dan admin (sama-sama pekerjaan kantor), tapi janggal dengan truk dan motor ("Ini cukup diantar motor" untuk memilah pesan). Uji: baca kalimat punchline analogi tepat setelah contohnya; jika terdengar aneh diucapkan secara harfiah, ganti analogi, bukan contohnya.
- Hook paling kuat memakai momen yang akrab bagi owner, bahkan kutipan chat yang sering mereka terima ("Kak, ini masih ada?").
- Kalimat pendek untuk diucapkan, satu ide per baris teleprompter. Maksimal dua ungkapan Jawa, hanya jika alami.
- Kalau ada hitungan, kerjakan hitungannya di naskah dengan angka dari lembar fakta. Jangan berhenti di "hitung dulu".
- Atribusi seperlunya: satu kali per sumber cukup. Pelunak ("biasanya", "bisa") hanya pada klaim yang memang tidak pasti.
- Satu slot suara Aul per naskah: `[ISI: pengalaman atau pendapat Anda soal ...]` dengan pertanyaan yang spesifik. Slot ini opsional untuk direkam, tapi selalu disiapkan.
- Variasikan pembuka dan penutup antar naskah dalam satu batch. Jangan ada dua naskah yang memakai kalimat pembuka atau penutup yang sama. Pengecualian: nama lisan dan ritual penutup tetap (butir 8 dan 9) memang sama di setiap video.

**Pola teks naskah:**
- **Kalimat pertama = hook terpilih, kata per kata.** Kalimat berikutnya mempertajam taruhannya dalam satu kontras pendek ("Rapi sih. Tapi mahal."), bukan pemanasan. Kalau hook memadatkan klaim (angka hanya untuk sebagian kasus, tanggal tanpa tahun, syarat yang dipendekkan), lingkupnya masuk ke **kalimat pertama sebagai segmen** ("Bayar Claude Team? Ada kredit 100 dolar yang bisa hangus.") atau ke satu kalimat **setelah langkah pertama**. Jangan jadikan kalimat kedua bantahan atau saringan ("Tapi ini bukan aplikasi chat", "Paket individu nggak dapat"): di data Aulia, kalimat seperti itu tepat berada di detik rata-rata penonton pergi (`dates/2026-12-15/riset-retensi-10-detik.md`). Lalu buang kalimat di badan naskah yang mengulang isi hook. Jangan pakai jembatan cetakan seperti "Itulah yang terjadi saat..." atau "Begitulah..."; kalau dipakai di satu naskah, jangan di naskah lain dalam batch yang sama.
- **Bayar janji hook sebelum detik 10.** Langkah pertama, hasil, atau barang bawa pulang sudah terucap dalam ±25 kata pertama. Penjelasan boleh panjang (lihat tabel durasi), tapi sesudahnya. Aturan lama "±40 kata" (±16 detik) lebih lama dari rata-rata tonton TikTok Aulia (4-17 dtk).
- **Janji di depan, dibayar di akhir (open loop).** Bila naskah punya payoff berupa aset (prompt, checklist, template, hitungan), umumkan di kalimat kedua atau ketiga bahwa aset itu ada di akhir, lalu bayar persis di akhir. Jangan menjanjikan aset yang tidak ditulis lengkap di caption. Tandai kata payoff-nya di blok hook (`Janji:`) agar `/video-karakter` bisa memasang progress bar hitung mundur.
- **Satu alasan untuk simpan atau kirim.** Misalnya aturan satu kalimat yang bisa langsung dipakai, atau sebut siapa yang perlu dengar ("kirim ke admin Anda").
- **Contoh ditutup dengan punchline analogi.** Setelah contoh nyata dari dunia owner, tutup dengan satu kalimat yang mengembalikan contoh ke analogi ("Ini pekerjaan admin, bukan direktur.").
- **Callback di penutup.** Kalimat sebelum ajakan komentar kembali ke gambaran di hook ("Jadi, prompt satu kalimat tadi sekarang jadi enam bagian."). Ajakan komentarnya tetap konkret (kerangka wajib butir 7), bukan pertanyaan renungan.
- **Langkah dalam satu kalimat mengalir** (bukan untuk Tutorial langkah, yang tetap satu langkah satu kalimat karena tiap langkah punya `[REKAM: ...]`). Gabungkan dua atau tiga langkah menjadi satu kalimat ("Tentukan jawaban yang benar, lalu bandingkan hasil, biaya, dan waktunya."), bukan daftar perintah yang terdengar seperti membaca slide.
- **Batas juga memakai analogi** bila bisa, supaya opsi mahal tetap punya tempat ("Untuk masalah rumit dan penuh nuansa, barulah panggil direktur: model terkuat.").
- **Biaya total dalam satu frasa tajam** bila topiknya soal biaya ("hitung sampai pekerjaan selesai, bukan per jawaban").
- **Tanda jeda.** Pakai "..." hanya di tempat yang memang akan diberi jeda saat diucapkan, biasanya sebelum punchline. Maksimal empat per naskah; jangan dipasang hanya karena aturan.
- **CTA kata kunci (opsional, pengguna yang memutuskan).** Alternatif penutup pertanyaan: "Komentar *PROMPT*, saya kirim lengkapnya lewat DM." Di akun pembanding, CTA ini membuat hampir semua komentar berisi kata kunci (sampai 0,8% dari views). Syarat: otomasi DM (mis. ManyChat) sudah aktif dan asetnya ada. Karena menyimpang dari aturan penutup `aulia-brand`, tulis versi penutup pertanyaan sebagai default dan versi CTA kata kunci di kolom Hook cadangan dengan label `CTA alt:`, lalu sebut di "Perlu diisi".
- **Anggaran kalimat pengaman (15 Des 2026).** Maksimal **satu** kalimat batas atau pengaman lisan per video, diucapkan sekali di tempat yang relevan ("Model gratis biasanya punya batas pemakaian."). Kalimat seperti "Ini dugaan saya, bukan temuan studi", "Keduanya saran saya, belum diuji", "Anggap ini kecenderungan, bukan jaminan" pindah ke caption. Sumber cukup disebut sekali dan pendek ("kata Anthropic"); tanggal, URL, dan nama halaman di caption dan di layar. Akurasi tetap dijaga lembar fakta dan kata "bisa"; yang dikurangi adalah waktu bicara untuk pengaman. Di video Desember, sampai tiga kalimat pengaman dalam 70 detik, dan tidak ada satu pun langkah di layar.
- **Padat dan tidak ambigu (standar 5 Nov 2026, direvisi 15 Des).** Padat berarti tanpa pengulangan dan tanpa pengaman berlebih, bukan pendek. Langkah, contoh, dan kait ulang tidak dipangkas. Draf pertama hampir selalu kelebihan sekitar 30%. Sebelum review:
  - Buang kalimat yang mengulang poin sebelumnya, hedge ("mungkin", "kadang", "sebenarnya") yang tidak membawa makna, dan contoh kedua bila contoh pertama sudah cukup.
  - Sisipan definisi (", fitur yang membolehkan Claude menjalankan kode") pindah ke `Layar:` (label singkat saat kata itu diucapkan) dan caption, bukan diucapkan.
  - Detail sekunder (syarat instal, lisensi, kuota, versi) cukup satu kalimat lisan ("Syarat dan lisensinya ada di caption.") + checklist di layar + teks lengkap di caption.
  - Penanda yang menunda isi ("Di akhir video, saya kasih dua yang jujur.") dipadatkan jadi janji 4-5 kata ("Saya kasih di akhir."). Janji tetap wajib, kalimat khas seri tetap kata per kata.
  - **Satu kata, satu makna.** Kata yang bisa berarti dua hal dipakai hanya untuk satu makna di seluruh naskah, dan makna yang lain diberi kata sendiri. Kata pemikat seperti "gratis/gratisan" justru dipertahankan karena orang suka yang gratis, asal dibedakan: **beli** (langganan: "Claude gratisan" = paket Free, "langganan Pro") vs **bikin** (biaya alat per hasil: "bikinnya gratis"). Contoh: "Claude-nya bayar, tapi bikinnya tetap gratis." Janji "gratis" di hook harus benar untuk jalur yang dijanjikan (mis. Claude gratisan memang bisa lewat cara 1).
  - Daftar paket, harga, dan fitur dicek ulang ke halaman resmi saat menulis (contoh 5 Nov 2026: paket individu Claude = Free, Pro, Max, Ultra). Bila daftar bisa berubah, ucapkan kategorinya ("paket individu") dan tampilkan daftarnya di layar.
  - Memadatkan tidak boleh membuat klaim jadi mutlak: "tiga puluh gambar per detik" → "puluhan gambar per detik"; "Claude nggak menggambar" → "nggak menggambar tiap halaman".
- **Syarat penonton per jalur (wajib).** Setiap cara, langkah, atau tutorial punya syaratnya sendiri: paket minimum, alat, biaya, dan batas. Tulis di blok `Syarat:` (output) dan ucapkan di naskah tepat saat cara itu disebut ("Cara satu bisa di paket Free. Cara dua butuh Claude Code, minimal Pro."). **Tidak ada klaim gabungan** ("dua-duanya gratis") bila syarat tiap jalur berbeda.
- **Hook tidak boleh menjanjikan lebih dari isinya.** Janji di hook ("tanpa bayar sepeser pun", "gratis", "tanpa coding") harus berlaku untuk seluruh isi tanpa tanda bintang. Bila salah satu jalur berbayar atau bersyarat, hook-nya diganti.
- **Jalur kreator terpisah dari jalur penonton.** Pengakuan alat ("video ini dibuat dengan ...") ditaruh sesudah jalur penonton selesai dan menyebut bedanya dengan jelas ("Saya pakai Claude Code, minimal Pro. Anda bisa dengan cara satu di paket Free."). Jangan sampai terdengar seperti syarat yang disembunyikan atau bertentangan dengan janji.
- **Kamus istilah per naskah.** Sebelum menulis, tetapkan satu sebutan untuk tiap paket dan alat, lalu pakai persis sama dari awal sampai akhir (mis. "paket Free", "paket berbayar Pro, Max, Ultra", "paket bisnis Team dan Enterprise", "Claude Code, minimal Pro"). Tulis di blok `Istilah:`. Jangan berganti-ganti sinonim ("gratisan", "versi gratis", "paket gratis") untuk hal yang sama.
- **Sebut ulang subjek saat topik berganti.** Kalimat pertama setiap bagian baru (fitur → cara alternatif → mitos → syarat) menyebut bendanya secara utuh ("Tanpa Claude Motion pun, ada dua cara bikin video animasi."), bukan "caranya" atau kata ganti.
- **Pangkas sebelum selesai.** Hitung kata yang diucapkan (tanpa blok `[HOOK]` selain isi baris Ucap, tanpa baris `[REKAM: ...]`). Jika melebihi batas struktur di tabel durasi, buang dulu kalimat yang mengulang poin, lalu persingkat contoh. Jangan buang langkah tutorial, batas yang material, atau kalimat khas seri.
- **Bahasa pemula.** Istilah teknis dijelaskan saat pertama muncul dengan satu analogi atau padanan ("API key, anggap saja kunci rumah"). Uji: apakah orang yang baru seminggu pakai ChatGPT paham tanpa berhenti?

**Gerbang kedalaman (wajib sebelum review).** Uji: apakah penonton yang sudah membaca halaman resmi atau judul beritanya tetap mendapat hal baru? Naskah wajib punya satu mekanisme "kenapa" yang dijelaskan, dan untuk perbandingan minimal tiga pembeda yang terasa saat dipakai (bukan hanya harga atau lisensi). Batas kata mengikuti jumlah kasus (tabel durasi), bukan sebaliknya: lebih baik 95 detik dengan empat kasus berisi daripada 75 detik dengan satu poin. Aturan "satu ide utama" berarti satu pertanyaan yang dijawab, bukan satu pembeda.

**Kunci ke lembar fakta:** naskah hanya boleh berisi (1) fakta dari lembar fakta, (2) penalaran atau saran yang jelas berbentuk saran, dan (3) analogi dari bagian "Analogi aman". Jangan menambah klaim fakta, angka, atau generalisasi baru. Butuh fakta tambahan? Tambahkan lewat `challenge` tahap fakta, jangan ditulis langsung.

Jika baris berformat `ucap` tetapi idenya butuh hasil tes atau perbandingan, ubah menjadi kerangka berpikir ("cara menghitung", "yang perlu dicek sebelum memilih") dan beri slot `[ISI: hasil tes]`. CTA tidak boleh menjanjikan sesuatu yang belum ada. Jika nama seri tidak ada di tabel pilar brand, pilih seri yang paling cocok dan tandai di "Yang perlu Anda isi".

### 4a. Challenge teknis
Jalankan `challenge` tahap **cek** untuk seluruh batch dan terapkan koreksinya sebelum review brand, karena koreksi bisa menambah kalimat baru yang perlu dicek brand.

**Setiap penulisan ulang yang menambah atau mengubah klaim kembali ke tahap ini**, termasuk saat memadatkan, mengasah hook, atau merevisi setelah review, dan termasuk revisi di `/video-karakter`. Buat daftar klaim sebelum dan sesudah (klaim baru, klaim yang berubah, klaim yang hilang), lalu jalankan `challenge` tahap cek hanya untuk klaim baru dan yang berubah. Kalimat yang lebih pendek tidak otomatis lebih aman: pemadatan sering membuat klaim jadi mutlak atau menggabungkan syarat yang berbeda.

**Koreksi membingkai ulang, bukan menghapus.** Bila klaim ditandai kurang presisi, pertahankan isinya dengan bingkai yang benar: atribusi ("kata dokumentasinya"), pengalaman ("di tempat saya"), atau lingkup ("untuk video penjelasan"). Hapus hanya klaim yang Salah. Daftar klaim sebelum dan sesudah juga mencatat **isi yang hilang**; bila setelah revisi pembeda tinggal kurang dari tiga atau mekanisme hilang, naskah kembali ke gerbang kedalaman, bukan lanjut ke review.

### 4b. Review brand (terpisah)
Kirim naskah ke subagent (`model: sonnet`) dengan instruksi: panggil skill `aulia-brand` mode **Review**, beri verdict dan temuan dengan kutipan. Reviewer juga menilai kedalaman: apakah penonton mendapat sesuatu yang tidak ada di judul beritanya, dan apakah bagian "kenapa" benar-benar menjelaskan mekanisme. Naskah yang dangkal ditandai "Perlu penyesuaian". Untuk Tumpukan jebakan, reviewer mengecek bahwa tiap butir menyebut benda milik penonton dan angka bersumber, ada kata kunci pembalik yang benar-benar menjelaskan mekanisme, dan janji di awal dibayar di akhir; jika salah satu tidak ada, tandai "Perlu penyesuaian". Untuk semua struktur, reviewer mengecek kerangka wajib (bawa pulang, janji dibayar, kait ulang untuk >60 detik, analogi universal), bahasa pemula, kepadatan (jumlah kata dalam batas tabel durasi, tidak ada kalimat yang mengulang atau sisipan definisi yang seharusnya di layar), dan kata yang ambigu; yang hilang ditandai "Perlu penyesuaian". Untuk Perbandingan per kasus, reviewer mengecek minimal tiga pembeda nyata, tidak ada pembeda yang sebenarnya sama-sama bisa, dan ada mekanisme "kenapa"; kalau isinya menyusut ke satu poin (mis. harga), tandai "Perlu penyesuaian". Untuk Tutorial langkah, reviewer mengecek tiap langkah punya `[REKAM: ...]` dan aset yang dijanjikan tertulis lengkap. Untuk naskah mode unlock, reviewer juga mengecek proporsi: bagian kemungkinan harus lebih panjang daripada batas/peringatan, dan hook harus menyebut kemampuan, bukan risiko; jika terbalik, tandai "Perlu penyesuaian". Reviewer juga mengecek **sepuluh detik pertama**: kalimat `Langkah pertama:` terucap dalam ±25 kata pertama, **benar-benar membayar janji hook** (bukan sekadar kalimat berbentuk langkah yang membahas hal lain; skrip tidak bisa menilai ini), dan tidak ada syarat, batasan, bantahan hook, pengecil taruhan, atau rujukan sumber lisan sebelumnya; jika ada, tandai "Perlu penyesuaian". Reviewer juga mengecek kalimat pertama terhadap gerbang hook di tahap 2c (terutama 2c.2: tanpa pemanasan, taruhan sudah ada), dan memastikan kalimat khas seri muncul kata per kata di posisi yang benar; jika hilang atau diparafrasekan, tandai "Perlu penyesuaian". Reviewer juga mengecek **aset nama** (`aulia-brand/references/aset-pembeda.md`): `Inti:` ada dan aturan bawa pulang mengucapkannya ulang, ritual penutup sesuai bentuk pendek atau panjang di butir 9 ("Rumit jadi jelas.", ajakan kirim yang menyebut orangnya, "Follow buat episode berikutnya."), tidak ada janji topik episode berikutnya di video, tidak ada handle peminta, dan nama lisan sesuai jenis suara (suara stok: tanpa "Aulia", "Rahman", "saya"); yang hilang ditandai "Perlu penyesuaian". Reviewer juga menjalankan Uji Branding 2.0 (`aulia-brand/references/subiakto.md`: janji tagline dibuktikan, makna sampai) dan cek pola bahasa terlarang di `references/pola-bahasa-nlp.md` (perintah tersembunyi, bahasa kabur, ikatan ganda palsu, presuposisi salah atau menakut-nakuti, kelangkaan palsu); temuan ditandai "Perlu penyesuaian". Subagent tidak melihat proses penulisan, hanya naskah + konteks ide. Satu subagent boleh mereview seluruh batch. Jika verdict bukan "Sudah selaras", revisi minimal sesuai temuan. Review ulang hanya jika revisi menambah kalimat baru di luar saran reviewer.

### 4c. Uji penonton awam (terpisah)
Kirim **hanya teks yang diucapkan** (tanpa blok hook, Layar, Visual, Syarat, Istilah) ke subagent (`model: sonnet`) yang berperan sebagai pemula: karyawan Indonesia yang baru memakai AI, punya akun Claude Free, belum pernah memakai Claude Code. Subagent menjawab dari naskah saja, tanpa pengetahuan sendiri: (1) Apa klaim utama video ini? (2) Untuk mengikuti tiap cara, saya perlu bayar atau tidak, perlu paket apa, perlu alat apa? (3) Bisa saya lakukan dengan akun saya sekarang? (4) Kalimat mana yang membuat bingung atau bisa diartikan dua? Bandingkan jawaban 2 dan 3 dengan blok `Syarat:`. Bila ada jawaban yang salah, ragu, atau berbeda dari Syarat, revisi kalimat penyebabnya, lalu ulangi uji ini (dan tahap 4a bila revisinya mengubah klaim).

### 5. Cek klaim
Daftar setiap klaim pengalaman pribadi, hasil tes, angka biaya, atau pelanggan. Yang tidak berasal dari lembar fakta atau pernyataan pengguna diganti `[ISI: ...]` di naskah, termasuk semua butir "Perlu konfirmasi Aul". Jangan pernah menulis "saya sudah mencoba" tanpa fakta dari pengguna.

### 6. Output
**Gerbang sepuluh detik pertama (wajib, sebelum menulis ke sheet).** Untuk tiap naskah, kirim teks lengkap (blok hook + badan, format di bawah) ke `node remotion/scripts/cek-awal.mjs --naskah -` dari root repo, lewat stdin tanpa membuat file. Skrip memperkirakan waktu dengan 2,5 kata/dtk dan gagal bila baris `Langkah pertama:` tidak ada atau tidak ditemukan kata per kata di naskah, langkah pertama lewat detik 10, atau ada kata penarik janji setelah kalimat pertama dan sebelum langkah pertama. Naskah yang gagal direvisi lalu dicek ulang; jangan ditulis ke sheet sebelum exit 0. Bila skrip salah menandai kalimat yang memang bukan penarik, tulis alasannya di Catatan review; jangan menghapus fakta yang benar demi lolos.

Tulis satu baris per ide ke tab **Naskah** (kolom dan aturan di [tab-talking-head.md](references/tab-talking-head.md)), seluruh batch dalam satu panggilan. Jangan menulis file lokal.

- Naskah teleprompter: dibuka dengan blok hook, lalu naskah baris per baris:
  ```
  [HOOK 0–3 dtk]
  Ucap: <hook terpilih, kata per kata, lolos gerbang 2c>
  Layar: <teks overlay detik 0–3, maksimal 5 kata>
  Visual: <satu kalimat, memakai kit /video-faceless atau /video-karakter>
  Janji: <kata payoff di akhir, mis. "prompt">   (wajib untuk video >60 dtk)
  Langkah pertama: <kalimat langkah/hasil pertama, kata per kata; harus terucap sebelum detik 10>
  Inti: <satu kalimat yang ingin diingat penonton; catatan, tidak dibacakan>
  Syarat: <per jalur: paket minimum · alat · biaya · batas, mis. "Cara 1: paket Free · artifact + rekam layar · Rp0 · kuota terbatas | Cara 2: Claude Code minimal Pro · Node + Remotion · langganan Pro">   (wajib bila ada cara/langkah/tutorial)
  Istilah: <satu sebutan per paket dan alat, dipakai sama di seluruh naskah>
  Episode: <arc · sebelumnya → berikutnya>   (hanya bila bagian dari arc)
  Meter: <label + angka per butir, mis. "RISIKO: 50 jt, 1,2 M, 6 M">   (hanya Tumpukan jebakan)

  <kalimat kedua dan seterusnya>
  [UI: form · nomor WA tanpa izin]
  <butir jebakan 1>
  [REKAM: HP · Gemini · ketuk ikon plus]
  <langkah tutorial 1>
  ```
  Label `[HOOK ...]`, `Ucap:`, `[UI: ...]`, `[REKAM: ...]`, serta baris Layar, Visual, Janji, Langkah pertama, Inti, Syarat, Istilah, Episode, dan Meter tidak dibacakan dan tidak dikirim ke TTS; yang diucapkan hanya isi Ucap lalu teks naskah sesudahnya. `[UI: <jenis> · <isi>]` ditaruh di atas butir yang menyebut layar milik penonton sebagai saran mock untuk `/video-karakter` (jenis: form, checkout, notif, chat, receipt, terminal, email, comments, profile). `[REKAM: <perangkat> · <aplikasi> · <tindakan>]` ditaruh di atas tiap langkah tutorial: daftar rekaman yang perlu dibuat Aulia, sekaligus panduan `/video-karakter` memasang bingkai HP dan stepper.
- Hook cadangan: 2 hook.
- Caption: caption + #RumitJadiJelas + satu hashtag seri.
- Perlu diisi: `[ISI: ...] → kenapa`, daftar `[REKAM: ...]` yang harus direkam, atau `Tidak ada.`
- Sumber: sumber dari lembar fakta, `<judul> (<tanggal>) <url>`.
- Challenge teknis: dari langkah 4a.
- Catatan review: verdict dan temuan reviewer brand, ringkas.
- Potensi: dari uji buta hook utama. `Tertinggi` = kedua persona berhenti di semua putaran; `Tinggi` = kedua persona berhenti, atau persona Pemula AI berhenti dengan alasan "ini soal gue" atau "bisa langsung saya pakai" (`Tinggi (pemula)`); `Sedang (owner)` = hanya persona Owner yang berhenti; `Rendah` = kedua persona scroll setelah dua putaran. Bila uji buta **tidak sah** (kalibrasi persona gagal) atau tidak dijalankan, atau hook diganti setelah uji, tulis Potensi `proksi: belum diuji` dan jangan memberi `Tinggi`. Di akun ini `Tinggi (pemula)` tembus 3 dari 4 di Instagram, sedangkan `Tinggi` tanpa kualifikasi 0 dari 4 dan dua naskah tanpa uji sah (TH-193, TH-210) hasilnya rendah. Ini perkiraan, bukan jaminan views.
- Hasil uji: `Uji buta <YYYY-MM-DD>.` lalu per persona BERHENTI/SCROLL + alasan singkat, dan hook lama yang gugur beserta masalahnya.

Di chat, urutkan saran posting dari Potensi tertinggi.

Penilaian hook dan hasil uji buta hanya dipakai untuk memilih hook, tidak disimpan.

Perbarui **skor Hook ke tahap naskah** di tab Talking Head (kolom T, Total di W, Tahap di X, Alasan di Z) memakai hasil uji buta (bila uji tidak sah, aturan `proksi` di `references/skor-ide.md`): 50% skor Hook tahap ide (perbandingan dengan bank hook tembus, dinilai ulang dari hook utama yang terpilih) ditambah 50% uji buta yang diskalakan ke 30 (BERHENTI putaran 1 = 30, putaran 2 = 18, SCROLL = 0, rata-rata persona Owner dan Pemula AI). Hook bernilai maksimal 30. Rincian di `references/skor-ide.md`. Angka yang sudah ditimpa Aul tidak diubah.

Setelah baris ditulis dan diverifikasi, ubah Status baris tersebut di tab Talking Head menjadi `lolos-challenge` jika challenge teknis lolos, atau `naskah` jika gagal (hanya kolom Status; baris CORE tidak diubah). Lalu di chat: tabel ringkas per ide (ID, status fresh, hook utama, verdict, jumlah [ISI]) dan tautan sheet.

## Daur ulang pemenang

Naskah yang tembus (rasio ≥3x median akun di tab Performa) diproduksi ulang dengan visual berbeda setelah minimal 14 hari dan dalam 4 minggu (aturan unggah ulang mesin di `auto-post/references/mesin.md`). Akun pembanding mendapat sekitar 3 juta views dari satu naskah yang diposting ulang tiga kali dengan visual berbeda. Versi yang gagal (19 ribu) bukan karena visual, melainkan isinya diganti topik yang kurang akrab bagi penontonnya.

`/naskah ulang <ID Naskah>`:
1. Baca baris itu di tab Naskah (atau ArchiveN lewat tab `Cari`). Pertahankan inti yang terbukti: taruhan, struktur, kata kunci pembalik, payoff.
2. Ganti hook dengan pola lain dari tahap 2b (uji buta tetap wajib), dan ganti 1-2 butir/contoh dengan fakta baru dari `challenge` (cek freshness ulang semua angka).
3. Jangan ganti topik ke yang lebih jauh dari dunia penonton.
4. Tulis sebagai baris baru di tab Naskah, Judul diberi akhiran `(v2)`, `(v3)`, dan sebut ID asal di Catatan review. Sarankan visual yang berbeda dari versi sebelumnya (peraga kanvas lain, rekam layar vs simulasi, atau talking head).
