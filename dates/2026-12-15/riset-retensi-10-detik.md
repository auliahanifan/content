# Riset retensi: kenapa penonton pergi di 10 detik pertama (15-16 Des 2026)

Data: Buffer `averageTimeWatched` per post (tarikan 15 Des), `tts/words.json` tiap video di repo, file video asli dari aset Buffer (frame di detik 0, 0,7, 1,5, 2,5, 4, 6, 9, 12, 16, 20), profil dan 27 video TikTok @auliarahmanhf (instan), 13 transkrip berstempel waktu dari video AI Indonesia 100 rb sampai 5 jt views. Tab `Performa` dan `Pelajaran` dibaca sebagai pembanding. Korelasi, bukan bukti sebab-akibat.

## Ringkasan

1. **Penonton pergi saat kalimat 2-4 menarik kembali janji hook.** Rata-rata tonton TikTok 4-17 detik (8-20% durasi). Di detik itu suara sedang mengucapkan syarat, batasan, bantahan, atau rujukan sumber.
2. **Langkah atau hasil pertama terlambat.** Median video pembanding 100 rb+ sekitar detik 10 (n=9). Video Aulia sekitar detik 40 (n=9). Aturan lama "janji dibayar dalam ±40 kata" setara ±15 detik, sudah lebih lama dari rata-rata tonton.
3. **Frame 0 kosong.** Semua video kanvas dibuka dengan kartu krem berisi satu kata ("Remotion", "Limit", "Beli", "Anda"), separuh bawah layar kosong, karena kata hook jatuh mengikuti suara dan benda kunci baru masuk sekitar detik 0,7. Selama 4-6 detik yang berubah hanya kata yang bertambah. Di feed, video berbeda topik terlihat seperti video yang sama.

## 1. Kalimat yang terucap di detik rata-rata tonton

| Video | Rata-rata tonton | Views | Kalimat di titik itu |
|---|---|---|---|
| Remotion v3 | TikTok 17,1 dtk | 1.352 | "Saya pakai dua-duanya, dan untuk video kayak gini, jujur, nggak kerasa bedanya." |
| Remotion v2 | TikTok 11,3 dtk | 278 | "...nggak kerasa bedanya. Empat kasus ini dari dokumentasinya." |
| Claude video gratis | TikTok 11,2 dtk | 378 | "Adanya di paket Team dan Enterprise. Paket individu, dari Free sampai Max, nggak dapat." |
| Talking head | TikTok 8,3 / IG 12,4 dtk | 502 / 1.236 | "Syaratnya: Claude Code... minimal langganan Pro." |
| Agent harness v2 | TikTok 8,2 dtk | 362 | "Endor Labs ngetes satu model AI, GPT lima koma lima..." |
| Duet izin | TikTok 8,0 dtk | 491 | "Contoh resmi Anthropic: minta daftar komitmen..." |
| OCTA v2 | TikTok 7,3 dtk | 132 | "Tapi ini bukan aplikasi chat. Namanya OCTA. Paket token Rp100.000..." |
| Skill Claude | TikTok 16,7 dtk | 1.504 | "Wujudnya folder, intinya satu file teks bernama SKILL titik em de" (langkah pertama baru detik 41) |
| Effort model | IG 18,0 dtk | 416 | "Claude punya beberapa model. Anggap saja staf..." |

Empat jenis kalimat penarik: mengecilkan taruhan ("nggak kerasa bedanya", "sama aja"), menyaring penonton ("paket individu nggak dapat", "syaratnya minimal Pro"), membantah hook sendiri ("tapi ini bukan aplikasi chat"), dan rujukan sumber lisan ("menurut halaman bantuan", "contoh resmi Anthropic", "dari dokumentasinya"). Semuanya benar dan penting, tapi tempatnya setelah janji dibayar, atau di layar dan caption.

## 2. Waktu sampai langkah atau hasil pertama

| Video pembanding | Views | Langkah/hasil pertama | Dua detik pertama |
|---|---|---|---|
| @wimmyscrieda | 222 rb | 0,2 dtk | "kalau kamu ketik slash kanban app... langsung jadi rapi kayak gini" |
| @christieangelica (ChatGPT mata-matain) | 5,1 jt | 4,3 dtk (demo) | "ChatGPT itu sebenarnya mata-matain kita... gua punya buktinya" |
| @studywithricho | 119 rb | 4,9 dtk | "ini plugin Claude Code yang paling gila..." |
| @christieangelica (penjilat) | 213 rb | 10,1 dtk | "cara bikin ChatGPT berhenti jadi penjilat" |
| @kemal.hibatullah | 1,34 jt | 10,3 dtk | "video animasi ini tembus 16 juta views, dan ternyata dibikin pakai AI" |
| @motion.free1 | 101 rb | 12,2 dtk | "berhubung video gue kemarin... rame banget" |
| @lixx_lab | 125 rb | 17 dtk | "kalian mau skill Claude yang bisa bikin banyak animasi" |
| @dmvtkn | 484 rb | 36 dtk (janji hasil gratis di detik 7, "tonton sampai habis ya") | "di video kemarin banyak banget yang komen" |
| @christieangelica (Gmail) | 4,2 jt | 45 dtk (taruhan terus naik sebelumnya) | "beritanya ngeri banget kalau lu pakai Gmail" |

Median sekitar 10 detik. Dua yang lambat tidak pernah menarik kembali janji sebelum langkahnya: yang satu terus menaikkan taruhan, yang lain sudah menjanjikan hasil gratis dan meminta penonton bertahan.

Pembanding median akun (bukan hanya video teratas): @christieangelica 10,5 rb (10 video terakhir, 4 di bawah 1,5 rb), @dmvtkn 4,3 rb (8 video). Target realistis berikutnya: median 5 rb, bukan setiap video ratusan ribu.

## 3. Frame 0-4 detik

Dilihat dari 10 file video asli (aset Buffer). Frame 0 semua video: kartu krem dengan satu kata, tanpa benda kunci. Benda kunci (kartu harga, sebelum-sesudah) baru masuk sekitar detik 0,7. Satu-satunya video dengan hasil nyata di detik pertama (talking head, sebelum-sesudah) tetap jatuh di detik 8 karena kalimat "syaratnya" (lihat tabel 1). Jadi visual membantu, tapi kalimat penarik yang menentukan.

## Perubahan di repo (branch `claude/retensi-10-detik`, di atas riset hisvill 15 Des)

- `remotion/src/kanvas/Kanvas.tsx`: kalimat hook sudah utuh lewat `hook.reveal: "full"` (commit 15 Des); tambahan: benda kunci awal juga sudah ada di frame 0, bukan masuk di frame 4-10.
- `remotion/scripts/cek-awal.mjs` + `pnpm cek`: gerbang otomatis untuk teks naskah (`--naskah -`) dan untuk video (`words.json` + `storyboard.json`). `pnpm render` memanggilnya dan berhenti bila gagal.
- `hook` (gerbang 8 dan 12), `naskah` (sepuluh detik pertama, urutan semua struktur, gerbang sebelum menulis ke sheet), `video-karakter` (`payoff` wajib), `auto-post` (`--paksa` dilarang), `belajar` (`--avg`), `ide-konten`.

## Kritik ulang dan uji (16 Des 2026)

Kritik atas versi pertama perubahan ini, dan perbaikannya:

1. **Aturan hanya tertulis, tidak dipaksa.** Skill bisa dilewati. Perbaikan: `pnpm render` menjalankan `cek-awal.mjs` dan berhenti bila gagal (`--paksa` hanya untuk uji sengaja, dilarang di `auto-post`); `/naskah` wajib lolos `cek-awal.mjs --naskah -` sebelum menulis ke sheet; `payoff` tanpa isi = gagal untuk storyboard kanvas.
2. **Empat struktur naskah memerintahkan pola yang kalah.** Perbandingan per kasus menyuruh "Persamaan" sebelum kasus dan mengizinkan hook "sama aja kecuali N kasus" (TH-099 v2, 278 views); Mode unlock membuka dengan "siapa kebagian dan kapan"; Behind the AI menaruh atribusi sumber di bagian 2 dan tindakan di bagian 4; Penjelasan satu tugas menaruh "pasangan nyata" sebelum tugas. Semuanya diurutkan ulang supaya langkah atau hasil pertama datang sebelum detik 10.
3. **Aturan lama "kalimat kedua memberi lingkup klaim dalam 6 detik"** justru menghasilkan pola penarik (OCTA). Diganti: lingkup masuk ke kalimat pertama sebagai segmen, atau setelah langkah pertama.
4. **Cek salah tandai.** Versi pertama memakai `hook.until` sebagai batas hook, padahal di OCTA blok hook memuat "Tapi ini bukan aplikasi chat" sehingga lolos. Sekarang hanya kalimat pertama yang dikecualikan. "sejak" hanya ditandai bila diikuti angka atau nama bulan.
5. **Kecepatan suara.** Cek memakai 2,5 kata/dtk (Aulia terukur 2,48), bukan 2,7, supaya tidak terlalu longgar.
6. **Contoh di skill tidak sesuai fakta.** Contoh pembuka Skill Claude versi pertama melompati langkah "kerjakan satu tugas bareng Claude" yang ada di sumber. Diperbaiki.
7. **Benturan dengan pola hook.** Tutorial langkah mewajibkan "pola 12, 13, atau 14" milik `naskah`, sementara skill `hook` (yang menang) memakai nomor 1-9 dan pola 14 gagal gerbang benda-di-4-kata. Diganti dengan rujukan pola skill `hook`.
8. **Frame 0 belum benar-benar penuh.** Commit 15 Des membuat kalimat hook utuh, tetapi benda kunci baru masuk di frame 4-10. Sekarang benda kunci awal sudah ada di frame 0.

Uji:

- **Penulis independen** (dua subagent yang hanya membaca skill, tanpa melihat analisis ini) menulis naskah OCTA dan Skill Claude dari fakta lama. Hasil `cek-awal.mjs --naskah`: OCTA langkah pertama di detik 6,8, Skill di detik 7,2, tanpa kata penarik, keduanya lolos. Naskah lama yang sama: OCTA gagal 3 (bantahan di detik 2,8; langkah pertama di detik 60), Skill gagal (langkah pertama di detik 38,8). Dari 15 video lama yang punya `words.json`, 12 gagal gerbang ini.
- **Yang tidak diuji:** render video (sesi ini tidak punya Chromium); `pnpm typecheck` lolos. Cek otomatis tidak bisa menilai apakah `Langkah pertama` benar-benar membayar janji hook: di uji OCTA, langkah pertama membahas cara langganan, bukan cara pulsa yang dijanjikan hook. Ini tugas reviewer di tahap 4 `naskah` (aturannya ditambahkan). Views tetap baru terbukti setelah tayang; baca lewat `/belajar --avg`.
- **Masalah lain yang ditemukan penulis uji, belum diubah:** seri Sing Murah Wae mewajibkan perbandingan biaya, tetapi lembar fakta OCTA tidak punya tarif per token, sehingga penulis terpaksa menulis "hitung dulu" yang dilarang. Pilih seri lain bila fakta biayanya tidak ada.

## Batasan

- Kurva retensi per detik tidak tersedia dari instan maupun Buffer; rata-rata tonton dipakai sebagai titik tengah.
- Visual video pembanding tidak bisa diunduh di sesi analisis, jadi perbandingan visual hanya untuk video Aulia.
- 27 video TikTok dan sekitar 24 Reels. Video ChatGPT Plus 15 Des (poin pertama di detik 8) adalah uji pertama aturan ini; baca lagi angkanya sekitar 22 Des.
