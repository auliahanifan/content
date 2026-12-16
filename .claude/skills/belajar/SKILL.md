---
name: belajar
description: Belajar dari konten Aulia Rahman yang sudah diposting, dan menutup loop mesin konten (dijalankan terjadwal 1x sehari sebelum /auto-post). Tarik angka performa tiap post (Buffer, ScrapeCreators, atau angka yang ditempel pengguna), hubungkan ke baris Talking Head/Naskah (seri, format, pola hook, potensi hasil uji buta), bandingkan dengan median akun, lalu simpulkan apa yang berhasil, apa yang tidak, dan kenapa. Hasilnya ditulis ke tab "Performa", "Pelajaran", dan "Arah" di Google Sheet content bank; Arah dibaca tiap putaran /auto-post, Pelajaran dibaca /ide-konten, /hook, dan /naskah. Gunakan ketika pengguna meminta /belajar, evaluasi konten, review performa, apa yang works dan tidak works, kenapa video ini flop atau tembus, atau menempelkan views untuk dianalisis.
---

# Belajar dari konten yang sudah tayang

Tujuan: memperbaiki skill di repo ini (`naskah`, `ide-konten`, `hook`, `video-karakter`, dan seterusnya) supaya konten berikutnya mendapat views lebih baik. Angka post hanya bahan; hasil akhirnya adalah skill yang berubah. Bukan laporan analitik. Setiap temuan harus berakhir sebagai satu dari tiga hal: aturan baru, aturan yang diubah, atau "belum cukup data".

**Loop mesin (sejak 16 Des 2026).** `/auto-post` jalan sampai 3x sehari dan `/belajar` 1x sehari sebelumnya (jadwal di `auto-post/references/mesin.md`). Run terjadwal bekerja di branch sesi yang tidak otomatis masuk `main`, jadi **jalur utama pelajaran ke putaran berikutnya adalah tab `Arah`** ([tab-arah.md](references/tab-arah.md)), bukan commit skill. Perubahan teks skill tetap ditulis, tetapi sebagai usulan di branch yang harus digabung Aul.

**Tanpa manusia.** Saat jalan terjadwal, jangan bertanya. Post yang tidak cocok ke ID dicatat tanpa ID dengan alasan di Catatan; keputusan yang butuh Aul (bobot `skor-ide.md`, perubahan skill) ditulis di laporan sebagai usulan.

Baca dulu [tab-performa-pelajaran.md](references/tab-performa-pelajaran.md) (kolom, tingkat bukti, aturan tulis) dan [tab-arah.md](references/tab-arah.md). Sheet: content bank di `CLAUDE.md`. Tab arsip jangan dibaca penuh; pakai `.claude/skills/arsip/references/baca-arsip-hemat.md`.

## Input
- `/belajar`: semua post yang tayang 20 jam sampai 45 hari lalu (20 jam supaya post 07.00 kemarin ikut terbaca oleh run 04.30). Post umur 20-72 jam dicatat dengan Tingkat `awal` di Catatan (angka belum stabil) dan hanya boleh dipakai untuk `hindari_klaster` di Arah; rasio, pelajaran, dan bobot memakai post umur ≥3 hari.
- `/belajar <hari>`: jendela berbeda (umur minimal tetap 20 jam).
- `/belajar <TH-xxx>`: satu naskah (diagnosis mendalam, lihat tahap 5).
- `/belajar rangkum`: tidak menarik data baru, hanya menyusun ulang `Pelajaran` dari `Performa` yang sudah ada.
- Pengguna boleh menempelkan angka sendiri (tangkapan layar insight, tabel, CSV). Itu sumber yang sah dan menang atas hasil tarikan bila berbeda.

## 0. Threads lebih dulu (kanal bawaan sejak 16 Des 2026)
Aulia, 16 Des 2026: "fokus ke threads aja". Selama `kanal_utama` di tab `Arah` bernilai `threads` (bawaan), run ini menilai Threads lebih dulu, lalu video seperti biasa bila masih ada post video dalam 45 hari:
1. **Angka:** Buffer `list_posts` kanal `threads`, status `sent`, 45 hari terakhir, `includeMetrics: true` (simpan ke file; baca dengan skrip). Satu baris Performa per post: Platform `Threads`, Views, Like (reactions), Balasan (comments), Repost, Kutipan, link dari `get_post` (`externalLink`). Post dengan views 0 dicatat tanpa Rasio, dengan Catatan: `belum terukur` bila umurnya <36 jam (metrik Buffer tertinggal), `kembar` bila teks yang sama diposting dalam 30 menit sebelumnya, selain itu `0 views`.
2. **Acuan:** median views 15 post Threads terakhir yang views-nya > 0 dan berumur ≥36 jam (16 Des 2026: 836; median semua 34 post 690). Rasio dan Tingkat dihitung terhadap acuan ini, terpisah dari video.
3. **Pola Threads yang diuji** (atribut dari kolom `Mesin` Talking Head, karena teks Buffer terpotong 160 karakter dan folder utas ada di branch sesi; post manual Aul dibaca dari teksnya): ada pertanyaan penutup, panjang utas (jumlah post), ada gambar, sapaan "warga", jenis isi, cetakan, jam tayang, balasan per 1.000 views. Data awal di `dates/2026-12-16/riset-threads.md` menunjukkan kenaikan di akun ini datang dari tawaran waktu Aulia sendiri, bukan dari nada; utas mesin dibandingkan dulu dengan post AI Aul tanpa tawaran (median 694, n=3), dan aturan baru mulai dari `dugaan`. Bukti permintaan bertanda `bukti video` dibandingkan dengan bukti Threads asli.
4. **Terobosan Threads:** `node remotion/scripts/terobosan.mjs --sekarang <waktu ber-zona> --kanal <idThreads> --median-threads <acuan butir 2> <file Buffer>` (gratis). `TEROBOSAN`: baris `ikuti:<ID>` seperti 6a-0.
5. **Balasan:** untuk 2 post Threads dengan balasan terbanyak dalam 7 hari (balasan > 0, saldo instan.ai ≥30), tarik post lewat instan.ai `v1/threads/post` (1 kredit, memuat balasan). Permintaan nyata jadi baris Talking Head seperti 6a (Sumber `komentar`, Peminta, teks persis dan id di Link sumber, tanpa menyebut handle di post). Pertanyaan yang muncul ≥3 kali di balasan juga jadi ide (Format `utas`).
6. **Follower:** instan.ai `v1/threads/profile` handle `auliahanifan` (1 kredit, saldo ≥22) ke kolom Follower Threads di Log.
7. Kenop yang ditulis untuk Threads memakai awalan `threads:` di tab Arah (`tab-arah.md`), dihitung hanya dari post Threads (satu platform: aturan "dua platform" diganti "n ≥3 post Threads").
8. **Video saat Threads jadi kanal utama:** langkah 1 dan seterusnya hanya untuk kanal selain Threads. Tarikan instan.ai untuk video (follower IG/TikTok, panen komentar video, profil video, terobosan video) dilewati kecuali ada post video berumur <7 hari, supaya kredit dipakai untuk Threads.

## 1. Kumpulkan post dan angkanya
Urutan sumber, berhenti di yang memberi angka cukup:
1. **Buffer** (muat dengan ToolSearch "buffer"): `get_account` → `list_channels` → `list_posts` status terkirim di jendela → `get_post` untuk metrik per post, `get_aggregated_post_metrics` untuk rata-rata kanal. Jangan menebak channel ID. Sebut nama organisasi dan kanal yang dipakai.
2. **ScrapeCreators** (skill `scrapecreators-api`) untuk akun Instagram/TikTok Aulia bila Buffer tidak punya angka tontonan, atau untuk akun pembanding. Handle diambil dari Buffer (`@auliarahmanhf` di IG dan TikTok per 15 Des 2026); jika tidak ada, tanyakan sekali di sesi interaktif, lewati dan catat di run terjadwal.
3. **Angka dari pengguna.**

Catat per post: tanggal-jam tayang, platform, link, durasi, views/plays, reach, like, komentar, share, simpan, rata-rata durasi tonton, retensi 3 detik, persentase tonton sampai habis, follow dari post. Metrik yang tidak disediakan platform dibiarkan kosong, jangan diisi perkiraan. Angka beda antar platform tidak dijumlahkan; satu video yang tayang di Reels dan TikTok jadi dua baris.

Catatan teknis Buffer (dari penarikan 14 Des 2026):
- `list_posts` dengan `includeMetrics` bisa lebih dari 150 ribu karakter. Hasilnya otomatis disimpan ke file; baca dengan Python (`-I`) atau `jq`, jangan dibaca ke konteks. `list_posts` tidak memuat link post. Ambil `externalLink` dari `get_post` (panggil paralel). Jam `sentAt` dalam UTC; tulis ke sheet dalam WIB (+7), termasuk perubahan tanggal.
- Hook tayang TikTok: pakai kolom `metadata.title` bila ada, karena itu yang tampil di video. Untuk Instagram, hook yang diucapkan hanya bisa disimpulkan dari aset video yang sama dengan post TikTok (`assets[].id` sama) atau dari nama file di thumbnail (misalnya `th-181` memberi ID naskah). Tulis dasar kesimpulannya di Catatan.
- Buffer tidak memberi simpan, tahan 3 detik, selesai ditonton, dan follow untuk TikTok. Kosongkan, jangan isi dari tarikan lama.
- `metricsUpdatedAt` lebih tua dari 2 hari berarti angka basi (contoh: 21 views padahal post sudah tiga hari). Catat views-nya, kosongkan Rasio, Tingkat, dan rata-rata tonton, dan tulis alasannya di Catatan.
- **Segarkan post yang sudah tercatat.** Angka post umur di bawah 45 hari masih naik. Contoh: TikTok TH-099 v3 351 views pada 14 Nov menjadi 1.352 pada 14 Des, dan itu membalik satu kesimpulan lama. Setiap `/belajar` menarik ulang post yang tercatat, mengganti angkanya, menghitung ulang Median acuan, Rasio, Tingkat, dan memperbarui kolom Diukur. Pelajaran yang bukti lamanya berubah ikut diperbarui.

Jangan menarik komentar penuh di tahap ini. Bila pengguna ingin tahu *kenapa* orang bereaksi, lanjutkan dengan skill `comment-mining` pada post yang dipilih.

## 2. Hubungkan post ke naskahnya
Tanpa hubungan ke naskah, angka tidak bisa jadi pelajaran. Cocokkan tiap post ke ID `TH-xxx`:
- **Post dari `/auto-post` (sejak 16 Des 2026):** kolom `Mesin` (AB) baris Talking Head memuat `tayang <waktu> buffer ig:<postId> tt:<postId> | langkah <detik> dtk | cetakan <X> | bukti <views>`. Cocokkan lewat postId Buffer dulu; itu pasti, tanpa menebak. Detik langkah pertama, cetakan, dan bukti permintaan diambil dari kolom ini, karena folder video ada di branch sesi run, bukan di `main`.
- Cocokkan kalimat pertama caption/hook dengan kolom Hook, Hook cadangan, dan Judul di tab Naskah dan Talking Head lewat tab `Cari` (rumus `MATCH`/`SEARCH`, hemat token; yang sudah diarsipkan dicari di `ArchiveTH`/`ArchiveN` dengan cara yang sama).
- Folder video di `dates/<tanggal>/<slug>/` (storyboard, versi v2/v3) menjelaskan gaya visual, durasi, dan versi.
- Yang tidak ketemu: jangan menebak. Di sesi interaktif, tampilkan daftar dan minta pengguna menyebut ID-nya; di run terjadwal, biarkan ID kosong dan tulis "ID belum dicocokkan" di Catatan. Post tanpa naskah di sheet tetap dicatat dengan atribut yang bisa dibaca dari video itu sendiri.
- Hook yang dipakai di post bisa hook cadangan (uji A/B). Catat hook *yang benar-benar tayang*, bukan hook utama di sheet.

Atribut yang dicatat per post (dari sheet dan folder video): Seri, Format (`ucap`/`tutorial`/`faceless-kanvas`/`game`), Sumber ide, Status fresh, Pola hook (nomor pola di `naskah`), Struktur naskah, Potensi hasil uji buta, Arc dan episode, Peminta (Nitip, Mas), ada CTA kata kunci atau tidak, hari dan jam tayang, **Jenis isi** (`cara-bikin`, `penjelasan-seri`, `penjelasan-lepas`, `tips`, `berita`, `risiko`, `persona`; kelompok utama di riset 15 Des 2026), **Klaster** dan **Cetakan** (dari Alasan Skor; `Klaster:` dan `Cetakan:`), slot tayang (07.00/12.00/17.00 atau lain), berapa post di kanal itu pada hari yang sama, detik langkah pertama (`pnpm cek`), ada pembuka persona atau tidak, jenis ajakan komentar (`konkret`/`opini`), jarak dari post sebelumnya (jam), dan apakah ada video lain dalam 3 jam.

## 3. Nilai relatif terhadap akun sendiri
Views mentah menyesatkan karena akun tumbuh dan platform berbeda. Nilai tiap post terhadap **median 15 post sebelumnya di platform yang sama** (bukan rata-rata; satu post tembus merusak rata-rata).

| Rasio views ÷ median | Tingkat |
|---|---|
| ≥ 3 | `tembus` (sejalan dengan patokan di `naskah`) |
| 1,5 sampai < 3 | `baik` |
| 0,67 sampai < 1,5 | `biasa` |
| < 0,67 | `rendah` |

Bila akun punya kurang dari 8 post sebelumnya, tulis tingkatnya sebagai `dugaan` dan jangan menyimpulkan lebih dari "arah awal".

Selain views, hitung yang menjelaskan *kenapa*:
- **Tahan 3 detik** (jika ada) → kualitas hook.
- **Rata-rata durasi tonton ÷ durasi video** dan **selesai ditonton** → kualitas tubuh naskah dan tempo.
- **Share dan simpan per 1.000 views** → nilai bawa pulang (simpan) dan pemicu bagikan (share). Ini lebih penting daripada like untuk akun edukasi.
- **Follow per 1.000 views** → apakah isinya membuat orang mau menunggu video berikutnya.
- **Komentar per 1.000 views**, dan apakah isinya pertanyaan lanjutan atau permintaan (bahan `/ide-konten`).

## 4. Cari pola, dengan disiplin
Bandingkan kelompok, satu atribut sekali, memakai tingkat dan metrik di atas.

Aturan supaya tidak menipu diri sendiri:
1. **Ukuran sampel menentukan bahasa.** n ≥ 5 per kelompok dan arah sama: `terbukti`. n = 3-4: `indikasi`. n ≤ 2: `dugaan`, hanya dicatat. Jangan menulis aturan dari satu post, termasuk satu post yang tembus.
2. **Satu atribut berubah sekali.** Kalau post tembus juga topiknya sedang ramai, formatnya baru, dan tayang Jumat malam, jangan klaim format yang menyebabkannya. Tulis semua pembaur yang ada di kolom Catatan. Pasangan yang bisa dibandingkan lurus (isi sama, hook beda; hook sama, visual beda; naskah yang sama diposting ulang) bernilai lebih daripada puluhan perbandingan lintas topik.
3. **Pasangan A/B yang tidak disengaja bukan uji bersih.** Video yang sama diunggah ulang dengan hook revisi hampir selalu berarti versi kedua adalah yang direvisi, sehingga efek hook, urutan unggah, dan jam tayang tercampur. Catat sebagai pasangan, hitung selisih per platform, tetapi jangan menyebut hook yang menang sebelum ada pasangan dengan urutan dibalik. Instagram dan TikTok bisa berlawanan pada pasangan yang sama.
4. **Rasio per 1.000 views di bawah 200 views adalah derau.** Satu simpan dari 150 views sudah 6,7 per 1.000. Hitung perbandingan simpan, share, dan follow hanya dari post di atas 200 views.
5. **Pisahkan jangkauan dan retensi.** Views rendah dengan tahan 3 detik tinggi dan selesai ditonton tinggi berarti isinya bagus tetapi tidak sampai ke orang (topik, waktu, distribusi). Views rendah dengan tahan 3 detik rendah berarti hook. Tahan 3 detik tinggi tetapi selesai ditonton rendah berarti hook menjanjikan hal yang tidak dibayar tubuh naskah.
6. **Topik tidak sama dengan eksekusi.** Sebelum menyalahkan hook atau visual pada post yang gagal, cek apakah topiknya memang tidak dikenal penonton (pelajaran dari akun pembanding: isi serupa, topik kurang akrab, 19 ribu vs 1,46 juta views).
7. **Uji prediksi.** Bandingkan `Potensi` hasil uji buta dengan hasil nyata. Jika `Tertinggi`/`Tinggi` sering `rendah`, uji butanya perlu dikoreksi (laporkan, jangan diam-diam diabaikan). Jika `Rendah` sering `baik`, ada sinyal yang belum ditangkap uji buta. Hitung hasil per label lengkap (`Tinggi (pemula)`, `Tinggi`, `Sedang (owner)`), bukan per kata pertama: pada 14 Des 2026 `Tinggi (pemula)` tembus 3 dari 4 di Instagram, `Tinggi` tanpa kualifikasi 0 dari 4. Naskah yang uji butanya tidak sah dan hooknya diganti lewat gerbang saja dicatat terpisah.
8. **Regresi ke rata-rata.** Satu tembus biasanya diikuti hasil biasa. Jangan mengubah strategi setelah satu post, naik atau turun.
9. **Jangan menyalin yang menang secara mekanis.** Pelajaran ditulis sebagai *mekanisme* ("hook yang menyebut benda milik penonton ditonton lebih lama"), bukan resep permukaan ("selalu pakai angka di hook").
10. **Kalibrasi skor ide.** Cocokkan baris Performa Instagram yang punya ID dengan Skor Total di tab Talking Head (kolom W) dan hitung korelasi peringkat (Spearman) dengan kolom Rasio, juga per elemen (Minat, Hook, Segmen, Kesegaran). Hanya pakai baris yang dinilai dengan rubrik 2 Des 2026 **sebelum** videonya tayang; baris bertanda `retro` dan skor rubrik lama tidak dihitung. Laporkan n dan korelasinya apa adanya. Perbarui juga daftar bank hook tembus di `skor-ide.md` bila ada post IG baru dengan Rasio ≥3 (usulkan ke Aul, karena ini mengubah file skill lain). Selama n < 20 label `belum terkalibrasi` tetap; bobot di `naskah/references/skor-ide.md` hanya diubah dengan persetujuan Aul. TikTok tidak dipakai untuk kalibrasi.
11. **Yang gagal juga dicatat sebagai pelajaran**, dengan tingkat bukti yang sama. Termasuk aturan lama di skill lain yang ternyata tidak terbukti.
12. **Jenis isi dulu, baru hook.** Sebelum menyimpulkan apa pun tentang hook, visual, atau durasi, bandingkan median per Jenis isi (per 15 Des 2026: cara bikin/pakai 1.342, berita 207 di IG). Post yang kalah karena jenis isinya dicatat sebagai pelajaran topik, bukan pelajaran hook.
13. **Akun pembanding sebulan sekali.** Tarik ulang reels @hisvill (`scrapecreators-api`, proxy instan.ai, ±7 kredit untuk semua halaman) dan perbarui tabel jenis isi dan topik dua akun di `dates/<tanggal>/riset-*.md` dan `hook/references/data-hisvill.md`. Transkrip hanya untuk reels baru; video >120 detik pakai Whisper lokal (`pip install openai-whisper`, model `small`, ±3 menit per video di CPU) supaya kredit tidak habis (mode panjang API 30 kredit per video).
14. **STEPPS dan Branding 2.0.** Kelompokkan post menurut elemen STEPPS utama (dari Alasan Skor kolom Z, contoh `STEPPS: S,T,E`; elemen pertama dianggap utama) dan bandingkan share per 1.000 views serta simpan per 1.000 views, dengan disiplin n dan pembaur di atas. Untuk Branding 2.0 (`aulia-brand/references/subiakto.md`, Uji Branding 2.0 butir 4), baca komentar dan catat bagaimana penonton menyebut Aulia atau videonya; laporkan apakah makna "Rumit Jadi Jelas, Mahal Jadi Murah" sampai, dengan kutipan komentar, bukan skor.

15. **Mesin (sejak 16 Des 2026).** Empat perbandingan wajib tiap run, masing-masing dengan disiplin n di atas:
    - **Ritme:** median views per post di hari dengan 3 post vs hari dengan 1 post, dan periode 3x sehari vs 15 post sebelum periode itu. Hasilnya menjalankan aturan rem di `auto-post/references/mesin.md` (tulis `maks_post_per_hari`).
    - **Slot:** median rasio per jam tayang (minimal 4 post per slot per platform). Hasilnya boleh mengubah `jam_tayang` dalam batas tab Arah.
    - **Klaster, jenis, dan cetakan:** median rasio per kelompok untuk `bobot_jenis`, `bobot_cetakan`, dan `hindari_klaster`.
    - **Kalibrasi gerbang:** detik langkah pertama (`pnpm cek`) dan views video serupa (bukti permintaan) terhadap rasio. Bila video dengan langkah pertama di bawah 10 detik tidak lebih baik dari yang lama setelah n ≥10, laporkan: aturan sepuluh detik belum terbukti di akun ini.

Hasil tahap ini per perbandingan: kelompok A vs B, n masing-masing, selisih median rasio, metrik yang menjelaskan, pembaur, tingkat bukti.

## 5. Diagnosis satu naskah (`/belajar <TH-xxx>` atau post yang mencolok)
Untuk satu post tembus atau gagal, tulis:
- **Corong:** jangkauan → tahan 3 detik → durasi tonton → selesai → aksi (share/simpan/follow/komentar). Tunjuk satu titik patah terbesar dibanding median akun.
- **Penyebab paling mungkin**, urut peluang, dengan bukti dari naskah/video (hook yang tayang, kalimat tempat orang berhenti bila grafik retensi tersedia, panjang, tempo, tutup).
- **Kalimat di titik pergi (otomatis, tanpa screenshot):** bila video punya `dates/<tgl>/<slug>/tts/words.json`, jalankan dari root repo `node remotion/scripts/cek-awal.mjs dates/<tgl>/<slug> --avg <averageTimeWatched Buffer>`. Keluarannya kalimat yang sedang terucap di detik rata-rata tonton, plus kata penarik janji dan waktu langkah pertama. Tulis kalimat itu di Catatan tab Performa (`pergi di: "..."`). Bila kalimatnya syarat, batasan, bantahan hook, atau rujukan sumber, titik patahnya `hook` (janji ditarik kembali), bukan `tubuh`. Dasar: `dates/2026-12-15/riset-retensi-10-detik.md`.
- **Apa yang diuji ulang**: satu perubahan tunggal (hook lain, topik sama; potong 15 detik; gaya visual lain) dan di naskah mana. Naskah yang tembus diproduksi ulang dalam 1-2 minggu dengan visual berbeda (aturan di `naskah`).

## 6. Tulis ke sheet
Dalam satu panggilan per tab (pola tulis di referensi):
- **Performa**: satu baris per post per platform. Post yang sudah tercatat diperbarui angkanya, tidak diduplikasi (cocokkan dengan link).
- **Pelajaran**: satu baris per aturan. Aturan yang sudah ada diperbarui (tambah bukti, ubah tingkat, atau tandai `gugur`), jangan membuat baris kembar. Aturan baru dari `dugaan` tidak masuk ke yang dibaca skill lain sampai naik ke `indikasi`.
- Tab yang boleh ditulis run ini hanya: Performa, Pelajaran, `Arah`, `Log`, dan baris **baru** Talking Head dari panen komentar (6a). Baris Talking Head yang sudah ada tidak diubah, kecuali Status menjadi `posting` hanya bila pengguna menyatakan sudah tayang dan baris itu belum berstatus tersebut. Tab lain tidak disentuh.

## 6a-0. Terobosan (ekor kanan, sejak 16 Des 2026; jalankan sebelum 6a)
Jalankan `node remotion/scripts/terobosan.mjs --sekarang <waktu sekarang ber-zona> <file profil TikTok> <file reels IG>` pada file video Aulia dari instan.ai (`v3/tiktok/profile/videos` dan `v1/instagram/user/reels` dengan `trim: true`, handle `auliarahmanhf`). Pakai file dari langkah 1 bila sudah ada; bila belum, tarik keduanya (±2 kredit) hanya bila saldo ≥20. `--median-tiktok` dan `--median-ig` diisi median 15 post terakhir tiap platform dari tab Performa yang baru ditulis (angka bulat, tanpa titik ribuan).
- `TEROBOSAN`: tulis `ikuti:<TH-id>` di tab Arah (Nilai `<platform> <views> rasio <x>`, Berlaku sampai +3 hari, paling banyak 2 baris aktif). Komentar video itu dipanen lebih dulu di 6a (menggantikan salah satu dari dua post teratas). Tulis satu baris Pelajaran tingkat `dugaan`: atribut video itu (pola hook, cetakan, klaster, detik langkah pertama, jam tayang, suara) dibanding median akun, supaya terobosan berikutnya bisa dibandingkan. Jangan menyimpulkan sebab dari satu video.
- Laporan membuka dengan terobosan itu, lalu tiga hal yang hanya bisa dilakukan Aul dalam 24 jam: membalas komentar teratas dengan akunnya sendiri, menyematkan komentar yang mengarahkan ke bagian berikutnya, dan memastikan nama profil dan bio memuat "Aulia Rahman" dan "Rumit jadi jelas".

## 6a. Panen komentar dan ukur nama (tujuan "namaku viral", sejak 16 Des 2026)
YouTube Shorts (bila kanalnya terhubung) belum diukur `/belajar`: views YouTube tidak masuk Performa, terobosan, atau tahap. Laporan cukup menyebut jumlah Shorts yang tayang.
1. **Follower:** bila saldo instan.ai ≥22, tarik profil IG dan TikTok Aulia sekali (instan.ai `v1/instagram/profile` dan `v1/tiktok/profile`, ±2 kredit) dan tulis angkanya di baris Log run ini (kolom Follower IG, Follower TikTok). Bandingkan dengan baris Log 7 hari lalu untuk laporan.
2. **Komentar:** lewati seluruh butir ini bila saldo instan.ai < 30 kredit (tabel keputusan `mesin.md`). Untuk 2 post dengan views tertinggi dalam 7 hari terakhir per platform yang **jumlah komentarnya > 0** (dari angka di butir 1 langkah 1; post tanpa komentar tidak ditarik), tarik komentar (instan.ai `v1/tiktok/video/comments`, `v2/instagram/post/comments`; maksimal 4 kredit per run). Simpan ke file, saring dengan skrip.
   - **Permintaan nyata** ("bikin versi ChatGPT dong", "tutor X, Bang") jadi baris Talking Head baru: Sumber `komentar`, kolom Peminta berisi handle peminta (satu atau lebih, dipisah koma; peminta yang sama untuk ide yang sama digabung ke baris yang sudah ada, bukan baris baru), Link sumber = link post + `komentar:<id komentar>` + teks komentar **persis** dalam tanda kutip (tanpa diringkas), Status `usulan`, penanda Jenis/Klaster/Cetakan, skor S-AA. Jangan mengarang permintaan. Komentar berisi data pribadi (nomor HP, alamat, masalah kesehatan, keuangan pribadi) tidak dipakai. Handle peminta hanya untuk catatan; naskah dan caption run terjadwal tidak pernah menyebutnya (`auto-post` bagian Caption).
   - **Nama disebut:** hitung komentar yang menyebut "Aulia", "Mas Aul", "Pak Aulia", "Bang Aulia". Tulis jumlahnya di Catatan Performa post itu.
3. Laporan menyebut posisi terhadap tahap nama di `auto-post/references/mesin.md` (follower, follow per 1.000 views bila ada, komentar yang menyebut nama) sebelum posisi views.

## 6b. Tulis tab Arah dan Log
Setelah Performa dan Pelajaran ditulis, perbarui tab `Arah` mengikuti [tab-arah.md](references/tab-arah.md): kenop ritme, slot, bobot jenis dan cetakan, klaster yang dihindari, dan hook menang. Hanya dalam batas yang ditetapkan di sana; nilai di luar batas tidak ditulis, tetapi diusulkan di laporan. Hapus baris `hindari_klaster` yang lewat tanggal. Baca ulang tab sesudah menulis. Lalu satu baris di tab `Log` (`auto-post/references/mesin.md`), Run `belajar`.

## 7. Terapkan ke skill
Setelah Performa, Pelajaran, dan Arah ditulis:
1. Untuk tiap pelajaran `indikasi` atau `terbukti` yang baru atau berubah, cari skill yang memuat aturan terkait (`naskah`, `ide-konten`, `hook`, `video-karakter`, `video-faceless`, `aulia-brand`) dan edit teksnya langsung: tambah, ubah, atau hapus aturan yang bertentangan. Tulis sebagai kecenderungan dengan label tanggal dan tingkat bukti ("per <tanggal>, indikasi"), bukan larangan.
2. Pelajaran `dugaan` tidak mengubah skill. Perubahan pada bobot `skor-ide.md` tetap butuh persetujuan Aul sampai n ≥ 20.
3. Aturan yang `gugur` dihapus atau dikoreksi di skill tempat ia tertulis.
4. Commit perubahan skill (satu commit, pesan menyebut PL-xxx yang mendasari) ke branch sesi run ini (yang dibuat dari `main` terbaru), push, tanpa pull request kecuali diminta. Jangan push ke `main` dari run terjadwal. Tulis di laporan nama branch dan daftar perubahan, supaya Aul bisa menggabungkannya; sampai digabung, yang dipakai mesin adalah tab Arah.

## 8. Laporan di chat
Jangan mengulang seluruh tabel. Urutan:
1. **Satu paragraf inti**: apa yang paling jelas berhasil dan paling jelas tidak, dalam bahasa biasa.
2. **Yang berhasil / yang tidak**: masing-masing maksimal 3-5 poin, tiap poin berisi pola, bukti (n dan selisih), tingkat bukti, dan satu kalimat mekanisme. Poin `dugaan` dipisah di bawah "Masih dugaan".
3. **Post tembus dan post terendah**: ID, hook yang tayang, rasio, titik patah corong.
4. **Kalibrasi uji buta**: cocok atau meleset, dengan angkanya.
5. **Perubahan pada Arah** (kunci, lama → baru, dasar) dan **usulan skill** (branch, file, alasan) yang menunggu Aul.
6. **Posisi terhadap tahap sukses** (`auto-post/references/mesin.md`): median 15 post terakhir per platform, video tertinggi 30 hari, dan berapa putaran `/auto-post` yang tayang, dilewati, atau gagal sejak run kemarin.
7. **Tes berikutnya**: maksimal tiga, masing-masing satu variabel.
8. Data yang kurang (metrik yang tidak tersedia, post tanpa naskah, sampel kecil) dan tautan sheet.

Nada laporan: apa adanya. Kalau datanya belum cukup untuk menyimpulkan, katakan itu dan jangan mengisi dengan cerita yang masuk akal.

## Batas
- Jangan mengarang angka, retensi, atau komentar. Metrik yang tidak ada ditulis kosong.
- Jangan membuka akun orang lain untuk menarik data pribadi; akun pembanding hanya data publik.
- Jangan menjadwalkan atau mengedit post dari skill ini; terhadap post, skill ini hanya membaca. Sejak 16 Des 2026 post mesin memakai label AI; catat di kolom Catatan Performa bila sebuah post tidak berlabel, supaya pengaruh label bisa dibandingkan.
