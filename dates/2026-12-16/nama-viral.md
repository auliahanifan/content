# Nama "Aulia Rahman" viral: kerangka teori yang diubah jadi aturan

Tanggal: 16 Des 2026. Permintaan Aulia: "The goal is viral is namaku viral!", "Kamu boleh rombak apapun di repo itu", "Please use every framework or theory to make it better!!!". Lanjutan dari `mesin-konten.md`.

## 1. Kenyataan sekarang (sebelum rombakan ini)

- **Suara:** mesin memakai suara stok ElevenLabs (Reza). Klon suara "Aulia Rahman" masih ada di workspace ElevenLabs yang terhubung (dicek lewat daftar suara, 16 Des), tetapi `suara.md` mencatat langganan berhenti, jadi belum pasti bisa dipakai lewat API. Contoh suara OmniVoice (`assets/voice/aulia-ref.wav`) diambil dari keluaran ElevenLabs, bukan rekaman asli Aul.
- **Wajah:** tidak ada wajah asli. Ada karakter Paper Cutout Aulia.
- **Nama di layar:** tanda tangan 120x64 px di header, tanpa handle. Tidak ada kartu profil yang wajib.
- **Nama lisan:** naskah mewajibkan "Saya Aulia." tetapi rombakan mesin (16 Des) melarangnya selama suara stok, karena menyesatkan.
- **Ukuran:** IG 78 follower (14 Nov), TikTok 22 follower (15 Des). Post terbaik (17.145 views IG) tidak terlihat menambah follower berarti (PL-005, dugaan).

Kesimpulan: mesin bisa menghasilkan views, tetapi nyaris tidak membangun nama. Video tanpa suara, wajah, dan nama yang konsisten bisa ditonton tanpa penonton tahu siapa pembuatnya.

## 2. Kerangka → aturan konkret

| Kerangka | Isi yang dipakai | Aturan yang dihasilkan | Di mana |
|---|---|---|---|
| Distinctive Brand Assets (Romaniuk 2018; Sharp 2010) | Ingatan merek dibangun aset yang konsisten dan unik, bukan pesan yang berganti | Delapan aset tetap (nama lisan dengan suara sendiri, tanda tangan + "Aulia Rahman" + handle, Paper Cutout Aulia, logo seri, "Rumit jadi jelas.", penutup tetap, kartu profil, baris nama di caption). Tidak diganti per video. | `aulia-brand/references/aset-pembeda.md`, header kanvas, `naskah`, `video-karakter` |
| Mere exposure (Zajonc 1968) | Paparan berulang pada stimulus yang sama menaikkan rasa suka dan kenal | 3 post sehari hanya membangun nama bila asetnya sama di tiap post; seri harian dengan nomor episode di layar; arc kurikulum dipakai sebagai pemecah seri. Contoh 15 episode berurutan @hisvill adalah satu anekdot, bukan bukti bahwa arc menaikkan views | `auto-post` langkah 1, `ide-konten` |
| Pembuka persona (data @hisvill, `riset-hisvill-semua-reels.md`) | Transkrip dengan "Hai, saya Hisyam" median 10,3 rb (n=50) vs 7,5 rb tanpa (n=19) | "Saya Aulia Rahman." setelah kalimat hook, detik 2-7, hanya dengan suara Aul (jujur); bila suara stok, nama tertulis saja dan narasi tanpa "saya". Ini korelasi: video berpersona @hisvill juga cenderung lebih baru dan lebih matang, jadi bukan bukti sebab | `naskah` kerangka butir 8, `auto-post` suara |
| STEPPS (Berger, *Contagious*, 2013) | Practical Value dan Social Currency mendorong orang membagikan | Ajakan "kirim ke <orang tertentu>" yang menyebut siapa yang butuh video itu ("Kirim ke teman yang masih bayar ChatGPT tiap bulan"), bukan "share ya" | `naskah` ritual penutup |
| Sinyal ranking Instagram (Mosseri, Jan 2025, sumber sekunder di `riset-10k.md`) | Waktu tonton, like per jangkauan, dan **kiriman per jangkauan**; kiriman paling berpengaruh untuk non-follower. Berlaku untuk Instagram; TikTok belum punya pernyataan setara | Ajakan kirim di atas; penutup "Follow buat episode berikutnya" tanpa menjanjikan topik (run besok bisa memilih ide lain) | `naskah`, `auto-post` caption |
| Sinyal TikTok (data akun: PL-013) | Tiga post terbaik satu-satunya yang ditonton rata-rata >16 detik | Gerbang sepuluh detik (sudah ada). **Penutup memutar kembali ke benda di frame 0** adalah dugaan yang belum diuji: PL-013 bicara waktu tonton, bukan tonton ulang. `/belajar` yang menilai | `video-karakter` mode otomatis |
| Information gap (Loewenstein 1994) | Rasa penasaran muncul dari celah antara yang diketahui dan ingin diketahui | Janji di kalimat 2-3 dibayar di akhir (sudah ada); hook memakai celah, tidak menjawab di kalimat pertama (gerbang `hook` 10) | `hook`, `naskah` |
| Made to Stick, SUCCESs (Heath & Heath 2007) | Simple, Unexpected, Concrete, Credible, Emotional, Stories | Satu kalimat inti per video ditulis di blok hook (`Inti:`) dan diucapkan ulang sebagai aturan bawa pulang (baris `Inti:` sendiri tidak dibacakan); Credible = kartu bukti di layar, bukan sumber lisan (sudah ada) | `naskah` |
| Hook Model (Eyal 2014; aslinya untuk produk, dipakai di sini sebagai analogi longgar) | Pemicu → aksi → hadiah tak terduga → investasi | Pemicu: slot tetap 07.00/12.00/17.00 (konsistensi jadwal, bukan pemicu dalam arti Eyal). Investasi: pilihan episode A/B di caption; `/belajar` membaca komentar video terbaik dan menjadikan permintaan nyata ide baru berkolom Peminta, sehingga penonton melihat permintaannya dikabulkan. | `belajar` langkah komentar, `ide-konten`, `hook` pola 1 |
| Permintaan dikabulkan (data @hisvill, pola hook 1) | Median 69,8 rb, tertinggi dari semua pola, tetapi hanya 3 video (petunjuk, bukan hukum) | Ide dari komentar nyata hanya jadi pemecah seri di antara kandidat yang sudah lolos ambang; bukti permintaan (d) butuh minimal 3 peminta atau dipasangkan dengan bukti (a)-(c). Run terjadwal tidak menyebut handle peminta (privasi) | `auto-post` langkah 1, `hook` |
| Social proof (Cialdini 1984) | Orang mengikuti apa yang dilakukan orang lain | Hanya dengan angka nyata: "Ada yang minta di komentar"; "banyak yang minta" hanya bila ≥2 peminta; tidak ada klaim "ribuan orang" tanpa angka; tidak ada angka follower karangan di kartu profil | `hook` pola 1, `aulia-brand` |

Kerangka yang sengaja tidak dipakai sebagai aturan: kelangkaan dan urgensi palsu (bertentangan dengan `aulia-brand` dan pola bahasa terlarang), dan "rage bait" (merusak kepercayaan nama).

## 3. Rekomendasi untuk Aulia (yang tidak bisa dikerjakan mesin)

Urut dari dampak terbesar per jam kerja:
1. **(Tidak lagi diperlukan sejak 16 Des 2026; lihat bagian 7.) Aktifkan suara sendiri (±30 menit + langganan ElevenLabs).** Klon "Aulia Rahman" masih tercantum di workspace; pemakaiannya lewat API belum dites sejak langganan berhenti. Yang dibutuhkan langganan aktif, lalu `ELEVENLABS_AULIA_RAHMAN_VOICEID` dan `SUARA_KLON=aktif` di environment routine auto-post. Begitu terisi, semua video memakai klon (tidak berganti-ganti dengan suara stok); bila klon gagal, slot itu kosong. Lebih baik lagi: rekam ulang 1-2 menit suara asli yang bersih untuk klon baru. Dengan suara sendiri, mesin boleh mengucapkan "Saya Aulia Rahman." di setiap video. Ini aset nama terkuat yang bisa diotomatisasi.
2. **Satu video wajah per pekan (±2-3 jam).** Talking head asli dari baris Talking Head berstatus `posting` yang tembus (rasio ≥3), dipotong lewat `/edit-video-viral`. Wajah asli adalah aset yang tidak bisa dibuat mesin; satu per pekan cukup untuk mengaitkan suara dan karakter dengan orang sungguhan.
3. **Balas komentar dalam 24 jam pertama (±15 menit per hari).** Balasan dengan nama sendiri di video yang sedang naik memperbesar percakapan dan memberi bahan "permintaan dikabulkan".
4. **Profil yang menjelaskan janji.** Nama profil "Aulia Rahman", bio yang sama di IG dan TikTok dengan kalimat "Rumit jadi jelas" dan apa yang dibagikan tiap hari.

## 4. Batas jujur

Tidak ada kerangka yang menjamin nama viral. Yang bisa diukur: follower per hari, follow per 1.000 views, dan komentar yang menyebut nama. Tahapnya ada di `auto-post/references/mesin.md`.

## 5. Putaran kritik kedua (16 Des 2026)

Subagent independen menemukan 24 masalah di versi pertama rombakan ini. Yang paling berat dan sudah diperbaiki:
- Langkah TTS final tidak menyebut id suara, sehingga suara stok bisa membacakan naskah yang berisi "Saya Aulia Rahman.". Sekarang `ELEVENLABS_VOICE_ID` selalu eksplisit, `tts.sh` menulis `<prefix>.voice`, dan `pnpm cek` mencocokkannya dengan `storyboard.suara`.
- Suara stok hanya dicek untuk "saya aulia". Sekarang "Aulia", "Rahman", "saya", "aku" semuanya digagalkan.
- Baris `Inti:` terbaca sebagai ucapan. Sekarang dikecualikan.
- Bonus nama bisa mengangkat ide di bawah ambang 45. Sekarang hanya pemecah seri.
- Ritual penutup terlalu panjang untuk video 40-60 detik dan menjanjikan "besok kita bahas X" yang tidak bisa ditepati mesin. Sekarang ada bentuk pendek ±12 kata dan "Follow buat episode berikutnya".
- Handle peminta diucapkan di video otomatis. Sekarang tidak pernah.
- Kredit instan.ai habis dalam ±5-8 hari (21-33 kredit per hari). Sekarang ada urutan saldo yang mematikan deteksi terobosan paling akhir.

## 6. Ekor kanan: mengejar 100 juta tanpa merusak keputusan (16 Des 2026)

Aulia meminta target 100 juta views per video, lalu setuju angka itu menjadi bintang utara dan mesin dinilai per tahap (median 5 rb, satu 100 rb dalam 30 hari, satu 1 juta). Alasannya: ambang keputusan 100 juta akan menolak semua ide, karena video AI Indonesia teratas yang kami temukan berada di 100 rb sampai ±5 juta.

**Yang diubah supaya mesin mengejar ekor kanan, bukan rata-rata:**
- **Deteksi terobosan** (`remotion/scripts/terobosan.mjs`): video berumur ≤72 jam dengan views ≥3.000 dan ≥5x baseline akunnya sendiri. Dicek `/belajar` 04.30 dan `/auto-post` 10.30 dan 15.30 (±2 kredit per cek). Diuji dengan data nyata 16 Des (TikTok baseline 482, IG 207: tidak ada terobosan) dan data sintetis (9.000 views, rasio 18,7: TEROBOSAN); berkas ujinya di `data/terobosan/`.
- **Mode ikuti**: terobosan disusul sampai 3 video (sekuel, remix pola hook dan cetakan, jawaban komentar teratas), paling banyak satu per hari, selama baris `ikuti` berlaku (3 hari sejak terdeteksi; deteksi sendiri berlaku untuk video berumur ≤72 jam), mendahului antrean, dengan semua gerbang tetap berlaku. Alasannya: distribusi platform datang bergelombang ke topik dan bentuk yang baru saja terbukti, dan susulan menangkap penonton yang sama sebelum perhatian pindah. Ini dugaan berbasis praktik kreator, belum terbukti di akun ini; `/belajar` mencatat hasil susulan sebagai Pelajaran.
- **Slot besar** (bawaan 12.00): bukti permintaan ≥1 juta views Indonesia, topik boleh lebih lebar (AI dan teknologi keseharian). Data 16 Des: dari 60 video kata kunci AI untuk kerja, hanya 1 yang ≥1 juta (1,53 jt, akun 11,5 rb follower); dari 9 video kata kunci keseharian (penipuan suara AI, trik HP, AI untuk sekolah), 4 yang ≥1 juta. Sampelnya kecil dan pencarian diurutkan menurut like, jadi ini petunjuk arah, bukan ukuran pasar.
- **YouTube Shorts**: video yang sama ikut dijadwalkan bila Aul menghubungkan kanal YouTube di Buffer (belum ada per 16 Des).
- **Nama saat meledak**: susulan membawa aset nama dan baris "Bagian sebelumnya ada di profil @auliarahmanhf"; laporan `/belajar` meminta Aul membalas komentar dan memeriksa profil dalam 24 jam.

**Yang bisa dikendalikan mesin:** pilihan topik berbukti, sepuluh detik pertama, aset nama yang konsisten, jumlah tembakan per hari, kecepatan susulan saat ada sinyal, dan disiplin mengukur.

**Perbaikan dari kritik ketiga (16 Des):** batas 3 susulan sekarang bisa dihitung (penanda `ikuti` ada di format kunci dan tayang), masa berlaku tidak diperpanjang, remix ke klaster lain butuh bukti permintaan sendiri, YouTube tidak lagi ikut menentukan slot IG dan TikTok, baseline dihitung per platform, klon suara butuh `SUARA_KLON=aktif` dari Aul, dan deteksi terobosan punya cadangan kredit paling akhir.

**Yang tidak bisa dikendalikan mesin:** distribusi algoritme, apakah satu video kebetulan masuk gelombang besar, wajah dan suara asli Aul, balasan komentar dengan akun Aul, keputusan memperluas brand ke luar AI dan teknologi, kanal YouTube, saldo kredit instan.ai, dan langganan ElevenLabs. Angka 100 juta per video belum pernah terlihat di niche ini dalam data kami; video tertinggi yang kami temukan ±5 juta.

## 7. Pindah fokus ke Threads (16 Des 2026, siang)

Aulia: "bisa ga pakai suara bukan saya, its fine kok ga harus suara saya.... dan fokus ke threads aja". Akibatnya:
- Klon suara tidak lagi direkomendasikan sebagai langkah Aulia; suara stok adalah bawaan untuk video, dan aturan bahwa suara stok tidak bicara sebagai Aulia tetap.
- Kanal bawaan mesin menjadi Threads (utas teks). Aturan dan data: `auto-post/references/threads.md`, `riset-threads.md`.
- Aset nama di Threads: "rumit jadi jelas." di setiap utas, dan nama tampil profil. Profil Threads masih "Aulia Hanifan"; menggantinya ke "Aulia Rahman" adalah langkah terbesar untuk nama yang bisa dilakukan Aulia sendiri di kanal ini.
- Deteksi terobosan Threads memakai views Buffer (gratis). Uji mundur pada data 16 Des: dengan waktu acuan 8 Des 12.00 WIB, skrip menandai post 13.129 views (rasio 19,2) dan 6.694 views (rasio 9,8) sebagai terobosan; views itu angka per 16 Des, jadi uji ini hanya menunjukkan skrip membaca data Buffer dengan benar.

## 8. Koreksi: fokus ke Instagram Reels, bukan Threads (16 Des 2026, sore)

Aulia mengoreksi bahwa "fokus ke threads aja" maksudnya Instagram Reels. Kanal utama mesin sekarang Reels @auliarahmanhf: angka Reels yang menentukan acuan, bobot, bukti permintaan (b), deteksi terobosan, dan tahap; video yang sama ikut ke TikTok bila `ikut_tiktok = ya` (bawaan), tanpa memengaruhi keputusan. Suara stok bawaan, label AI tetap. Jalur Threads (bagian 7, `riset-threads.md`, `threads.md`, `cek-utas.mjs`) disimpan sebagai jalur opsional yang hanya jalan bila Aulia menulis `kanal_utama = threads`.

Titik awal Reels (instan.ai, 12 reel terakhir per 16 Des 2026, `data/terobosan/instagram-auliarahmanhf-2026-12-16.json`): median 207 plays untuk reel berumur >72 jam; tertinggi 1.449 dan 1.185. Follower Instagram 78 (14 Nov 2026).
