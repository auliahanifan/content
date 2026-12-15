# Riset semua reels @hisvill vs akun Aulia (15 Des 2026)

Tujuan: menaikkan views Reels Aulia ke 10.000 per video. Riset ini melanjutkan `dates/2026-11-04/riset-hisvill.md` (27 reels) dan data hook di `.claude/skills/hook/references/data-hisvill.md` (65 reels), tetapi kali ini isi videonya ikut dibaca, bukan hanya kalimat pertama.

## Data

- **@hisvill**: semua 69 reels (12 Okt sampai 15 Des 2026), play, like, komentar, durasi, caption. Transkrip penuh: 35 dari API (video ≤120 detik), 7 dari API mode panjang (video teratas), 27 sisanya Whisper `small` lokal (kualitas cukup untuk struktur, ejaan istilah kadang meleset). Frame tiap video di detik 0,5, 2, 4, 35%, 65%, dan 90%.
- **Aulia (@auliarahmanhf)**: semua 26 reels IG, transkrip, frame yang sama, plus tab `Performa` dan `Pelajaran` di sheet (Buffer 14 Des: simpan, share, rata-rata tonton).
- Data mentah: `data/hisvill-reels.csv`, `data/aulia-reels.csv`, `data/transkrip-hisvill.jsonl`, `data/transkrip-aulia.jsonl`.
- Simpan dan share @hisvill tidak publik. Semua temuan dari dua akun ini korelasi, bukan bukti sebab-akibat.

## Ringkasan

| | @hisvill | Aulia |
|---|---|---|
| Reels | 69 dalam 64 hari | 26 dalam 75 hari |
| Median play IG | 9.508 | 294 |
| Total play | 1,85 juta | 30.497 |
| Jam tayang | 57 dari 69 di 06.00-07.59 WIB, hampir setiap hari | tersebar 07.00-23.00, jeda sampai 12 hari, 3 kali unggah dua video dalam 3 jam |
| Durasi median | 123 dtk | 75 dtk |
| Kata per detik | 2,36 | 2,48 |
| Kata per video (median) | 276 | 189 |
| Like/play | 4,0% | 2,8% |
| Komentar per 1.000 play | 1,33 | 0 |
| Pembuka persona | "Hai, saya Hisyam" di 50 dari 69 transkrip | tidak ada |
| Penutup | simpan + tulis di komentar + traktir kopi + follow + tagline tetap | pertanyaan terbuka |

Lima temuan yang paling menentukan, urut dari dampak terbesar:

1. **Jenis isi menentukan, di kedua akun, dengan arah yang sama.** Video "cara bikin atau cara pakai" di aplikasi yang sudah dipakai penonton menang besar. Berita fitur, perubahan ketentuan, dan peringatan kalah. Di akun Aulia: cara bikin/pakai alat AI median **1.342** (n=6), berita/fitur/ketentuan/insiden median **207** (n=13). Separuh post Aulia adalah berita, dan 7 dari 9 post Desember berupa berita.
2. **Topik yang sama, hasil yang sama.** Claude Duet dan label AI Reels sepi di kedua akun. Skill Claude bikin sendiri dan video animasi dengan Claude tembus di kedua akun. Ini bukti terkuat bahwa yang kalah adalah topiknya, bukan eksekusi Aulia.
3. **Video pendek kalah di kedua akun.** Aulia: 100-130 detik median 1.548 (n=4), di bawah 100 detik median ±220 (n=22). Hisvill: 130 detik ke atas median 14.526, di bawah 130 detik ±7.460. Standar "padat 60-80 detik" (5 Nov) berlaku bersamaan dengan turunnya durasi Aulia ke 54-86 detik dan views ke 57-1.449. Video panjang menang hanya bila isinya langkah atau contoh, bukan kalimat pengaman.
4. **Mesin seri dan kebiasaan harian.** Puncak hisvill (18-31 Okt, median 50.226) adalah kurikulum pemula yang tayang tiap pagi jam 07.00 dan saling merujuk. Saat ia pindah ke topik lepas dan berita, median turun ke 7.213 (16-30 Nov) lalu 5.358 (Des). Transkrip yang merujuk video sebelumnya ("kemarin", "video sebelumnya"): median 42.195 (n=14) vs 7.543 (n=55).
5. **Persona dan ajakan yang konkret.** Hisvill selalu memperkenalkan diri, menyebut nama pendukung dan peminta, memberi aset di komentar atau link di bio, dan menutup dengan ritual yang sama. Komentar Aulia nyaris nol karena penutupnya meminta pendapat abstrak ("Pekerjaan apa yang rela Anda serahkan...?").

## 1. Jenis isi (klasifikasi saya dari caption dan transkrip)

### @hisvill, 69 reels

| Jenis isi | n | Median | Tertinggi |
|---|---|---|---|
| Penjelasan konsep pemula, bagian seri Okt (LLM vs chatbot vs agent, agentic AI) | 4 | **62.645** | 94.742 |
| Tutorial di aplikasi yang sudah dipakai penonton (prompt di Gemini/Claude, Gems, skill) | 9 | **40.667** | 320.237 |
| Tutorial pasang alat baru dari nol (Hermes, OpenCode, OpenRouter) | 5 | 24.781 | 70.149 |
| Aset milik sendiri (perpustakaan skill gratis, link di bio) | 3 | 20.844 | 34.249 |
| Berita / fitur baru | 10 | 8.250 | 14.039 |
| Penjelasan konsep lepas (Nov-Des) | 13 | 7.819 | 186.557 |
| Simulasi di luar niche | 4 | 6.786 | 12.028 |
| Kenalan alat niche / repo GitHub (OfficeCLI, AutoClip, GitHub) | 5 | 6.664 | 10.824 |
| Persona, kanal, komunitas | 11 | 6.630 | 69.000 |
| Peringatan risiko | 4 | 6.264 | 27.031 |

Yang terbaca:
- **Alat yang sudah ada di HP penonton mengalahkan alat baru.** Tutorial di Gemini/Claude/ChatGPT median 40 rb. Alat niche dari GitHub median 6,7 rb walau gratis dan berguna. Penonton pemula mau mencoba sesuatu malam ini juga, di aplikasi yang sudah terpasang.
- **Penjelasan konsep menang hanya di dalam seri** (62 rb) atau bila membawa teka-teki yang penonton lihat sendiri (nama model AI, 187 rb). Penjelasan lepas (MoE, kenapa banyak model, MCP) median 7,8 rb.
- **Berita kalah walau segar dan walau hisvill sudah punya 11 ribu follower.** Nano Banana 3, Gemini Transcribe, Claude Duet: 4,2-4,7 rb.

### Aulia, 26 reels

| Jenis isi | n | Median | Angka |
|---|---|---|---|
| Cara bikin/pakai alat AI (video animasi, Remotion vs HyperFrames, talking head, skill Claude, foto produk) | 6 | **1.342** | 408, 990, 1.236, 1.449, 2.107, 17.152 |
| Owner/bisnis (klien pamit, naskah vendor) | 2 | 358 | 129, 586 |
| Tips prompt/hemat (limit, effort, kata "kita", gratis vs Plus) | 5 | 353 | 135, 235, 353, 416, 1.184 |
| Berita, fitur, ketentuan, insiden | 13 | **207** | 57 sampai 918 |

Tips hemat menang di TikTok (PL-008) tapi tidak di IG. Di IG yang menang konsisten adalah "cara bikin sesuatu dengan AI", terutama video.

## 2. Topik yang sama di dua akun

| Topik | @hisvill (× median 9.508) | Aulia (× median 294) |
|---|---|---|
| Claude Duet | 4.681 dan 4.733 (0,5×) | 57 dan 146 (0,2-0,5×) |
| Label konten AI di Reels | 3.964 (0,4×) | 140 (0,5×) |
| Bikin skill Claude sendiri | 20.136 (2,1×) | 1.449 (4,9×) |
| Bikin video animasi/motion dengan Claude | 40.667 (4,3×) | 2.107 dan 17.152 (7-58×) |
| Batas pemakaian / limit | 9.195 (1,0×) | 235 (0,8×) |
| Nama dan tingkatan model | 186.557 (nama model, 19,6×), 4.887 (kenapa banyak model, 0,5×) | 603 (Fable di Pro, 2,1×) |

Topik yang kalah di akun 11 ribu follower juga kalah di akun Aulia. Jadi aturan pertama untuk mencapai 10 rb: **jangan menghabiskan slot tayang untuk topik yang kalah di kedua akun**, sebagus apa pun naskah dan visualnya.

## 3. Durasi dan isi tubuh naskah

| Akun | Durasi | n | Median |
|---|---|---|---|
| Aulia | < 70 dtk | 11 | 213 |
| Aulia | 70-99 dtk | 11 | 235 |
| Aulia | 100-130 dtk | 4 | **1.548** |
| hisvill | 70-99 dtk | 13 | 7.475 |
| hisvill | 100-129 dtk | 34 | 7.458 |
| hisvill | 130-180 dtk | 22 | **14.526** |

Pembaur: video panjang Aulia semuanya topik video AI (jenis isi pemenang). Tetapi PL-013 (TikTok) juga menunjukkan hanya video yang ditonton rata-rata >16 detik yang menembus, dan video pendek Aulia ditonton rata-rata 6-12 detik. Durasi pendek tidak menolong retensi; isi yang berguna yang menolong.

Perbedaan isi tubuh naskah (dari transkrip):

| | hisvill (pemenang) | Aulia (Des) |
|---|---|---|
| Kalimat pengaman | Hampir tidak ada. Batas disebut sekali secara praktis ("Model gratis biasanya punya batas pemakaian.") | Banyak: "Ini dugaan saya, bukan temuan studi." "Keduanya saran saya, belum diuji studi." "Jadi anggap ini kecenderungan, bukan jaminan." Tiga kalimat dalam satu video 70 detik |
| Sumber | Jarang disebut lisan | "Menurut halaman bantuan dan changelog Anthropic (10 Des 2026)" di hook dan caption |
| Langkah | "Satu, buka Gemini. Dua, pilih model..." sampai sembilan, tiap langkah satu tindakan di layar | Dua aturan atau tiga kebutuhan, tanpa tindakan di layar |
| Kait ulang | "Nah, di langkah berikutnya ada satu bagian yang sering bikin orang mengira gagal." "Tenang, Hermes sudah terpasang. Terminalnya saja yang belum tahu." | Jarang |
| Kata "misalnya/contohnya/bayangkan" | Tidak berbeda (9.508 vs 9.907) | 903 vs 216 (n=10 vs 16) |
| Kata "gratis" diucapkan | 13.172 vs 7.372 | 612 vs 288 |
| Meminta simpan ("simpan", "screenshot") | 16.048 vs 7.188 | hanya 3 video |

Akurasi tetap pembeda Aulia. Yang diubah adalah **tempat** pengaman: satu kalimat batas lisan, sisanya di caption.

## 4. Seri, jam, dan volume

- Hisvill tayang hampir setiap hari pukul 06.50-07.10 WIB. Fase 18-31 Okt: 15 video, 14 saling menyambung (anatomi prompt → alat pembuat prompt → skill Claude → Gems → LLM vs chatbot vs agent → agentic AI → bangun agent → dua agent gratis → pasang Hermes).
- Setelah 1 Nov topiknya melompat (batas pemakaian, model lokal, keamanan agent, teorema matematika, kampus 3D, perpustakaan skill, berita Google). Median turun dari 50 rb ke 10 rb, 7 rb, lalu 5 rb. Pemenang di fase ini tetap yang menyambung ("Kamu sudah kenal Hermes... sekarang ada OpenBot", 57 rb) atau yang punya teka-teki visual (nama model, 187 rb).
- Hisvill mengganti gaya visual berkali-kali sejak pertengahan Nov (krem + merah, gelap + kuning, putih biru, kampus 3D, monospace "Belajar AI") dan sempat membuat video menjelaskan alasannya (4.926). Video 187 rb memakai gaya yang berbeda dari pemenang Okt, jadi gaya bukan penyebab utama. Tapi tidak ada bukti bahwa ganti gaya membantu.
- Aulia: 26 reels, jeda terpanjang 12 hari (20 Okt ke 1 Nov), tiga kali dua video dalam 3 jam (11 Des: tiga video dalam 3,5 jam, semuanya di bawah 160 views di IG). Seri brand (Bukan Sulap, Sing Murah Wae) adalah label tema, bukan episode yang merujuk satu sama lain.

## 5. Persona, aset, dan ajakan

Pola tetap hisvill di hampir semua video:
1. Hook (≤2 kalimat).
2. "Hai, saya Hisyam." Kadang langsung terima kasih ke pendukung dan peminta, disebut nama.
3. "Video ini untuk semua orang, terutama yang baru belajar."
4. Isi.
5. Aset: "Prompt-nya ada di kolom komentar, langsung salin." / "Link perpustakaannya ada di bio." / "Pause dulu dan screenshot gambarnya."
6. Ajakan konkret: "Kalau ada yang error, tulis di komentar beserta pesan errornya." / "Mau tutorial apa lagi? Tulis di kolom komentar."
7. "Simpan video ini biar nggak lupa langkahnya." + "Follow, kita belajar bareng memanfaatkan AI, bukan sekadar memakainya."

Caption yang menyebut link di bio median 34.249 (n=9) vs 9.210; transkrip yang menyebut bio median 14.039 (n=31) vs 9.210. Hisvill punya **aset milik sendiri** (perpustakaan skill AI berbahasa Indonesia, gratis tanpa daftar) yang jadi alasan follow dan alasan kembali. Aulia belum punya.

Ajakan komentar Aulia (Des): "Apa kalimat pertama yang Anda ketik ke AI saat mau bertanya sesuatu?", "Pekerjaan apa yang rela Anda serahkan tanpa ditanya?", "Pilih A atau B". Pertanyaan pengalaman dan opini sulit dijawab dalam 3 detik. Permintaan konkret ("tulis nama alat yang mau dibahas", "tempel pesan error-nya") dijawab orang yang butuh bantuan.

## 6. Visual

Dari frame per video (grid di scratchpad sesi ini, tidak disimpan):
- **Detik 0,5 hisvill sudah terbaca utuh**: "Kalian masih... beli prompt?" + kartu Rp499.000 dan Rp1.500.000. Video 187 rb dibuka dengan tangkapan layar postingan yang dikenal penonton ("Pernah lihat ini?"). Hook kanvas Aulia jatuh kata per kata, jadi di detik 0,5 baru terbaca "Jumat jam tiga," atau "Naskah dari vendor". Ini sudah diperbaiki di kode (lihat bawah).
- **Panggung tengah hisvill selalu penuh isi**: layar Gemini asli di bingkai HP dengan stepper 1-9, kartu harga, diagram yang tumbuh. Di 35% dan 65% durasi video Aulia Desember, panggung sering hampir kosong (satu label kecil, awan kecil, chip "dua aturan").
- Rekaman layar asli muncul di semua tutorial pemenang hisvill. Video Aulia Desember tidak punya rekaman layar sama sekali.

## 7. Diagnosis akun Aulia

1. **Pemilihan topik** (dampak terbesar). Separuh slot dipakai berita, kategori yang kalah di kedua akun. Skill `ide-konten` menimbang kesegaran dan sumber primer, sehingga berita AI ≤14 hari selalu tersedia dan mudah lolos.
2. **Panjang dipangkas sampai muatan hilang.** Standar 60-80 detik memotong langkah dan contoh. Yang dipertahankan malah atribusi dan kalimat pengaman.
3. **Tidak ada kurikulum harian.** Satu video lepas tiap beberapa hari, jam acak, kadang tiga sekaligus.
4. **Tidak ada persona, aset, dan ritual penutup.** Penonton tidak tahu siapa yang bicara, apa yang bisa diambil, dan kenapa harus follow.
5. **Audiens owner di IG tidak terbukti.** Topik owner median 358. Yang berkomentar di IG adalah pembuat konten dan orang yang baru belajar AI (PL-002). Uji buta `Tinggi (pemula)` meramalkan 3 dari 4 tembus, `Tinggi` biasa 0 dari 4 (PL-012).
6. **Detik pertama belum terbaca** dan panggung tengah kosong (visual, bukan penyebab utama).

## 8. Yang diubah di repo (15 Des 2026)

| File | Perubahan |
|---|---|
| `remotion/src/kanvas/Kanvas.tsx`, `remotion/src/types.ts` | Hook kanvas terbaca utuh sejak frame 0 (`hook.reveal` bawaan `full`; `words` untuk gaya lama) |
| `.claude/skills/ide-konten/SKILL.md` | Kuota jenis isi: minimal 60% cara bikin/pakai di aplikasi yang sudah dipakai penonton, berita maksimal 1 dari 5 dan wajib jadi tutorial; daftar topik yang kalah di dua akun; arc kurikulum pemula harian |
| `.claude/skills/naskah/SKILL.md` | Durasi baru (tutorial 90-150 dtk), anggaran kalimat pengaman, pembuka persona, ritual penutup, ajakan komentar konkret, rekaman layar wajib untuk tutorial |
| `.claude/skills/hook/SKILL.md`, `references/data-hisvill.md` | Data 69 reels, tabel topik dua akun, gerbang "terbaca utuh di frame 0" |
| `.claude/skills/video-karakter/SKILL.md`, `references/kanvas.md` | Hook utuh di frame 0, `hook.until` berhenti di akhir kalimat, panggung tidak boleh kosong, durasi |
| `.claude/skills/auto-post/SKILL.md` | Jadwal satu video per hari di slot tetap 07.00 WIB, tidak ada dua video dalam 3 jam, berita tidak dipilih otomatis |
| `.claude/skills/belajar/SKILL.md` | Kolom jenis isi, jam tayang, dan pembanding akun pembanding tiap bulan |
| `.claude/skills/aulia-brand/references/brand-rules.md` | Urutan audiens di Reels (pemula dan pembuat konten dulu), persona pembuka, ritual penutup, struktur sampai 150 detik |
| `CLAUDE.md` | Tempo standar baru |

## 9. Rencana 14 hari menuju 10 rb

1. **Satu arc kurikulum 10 episode**, satu video per hari pukul 07.00 WIB, semuanya "cara bikin X dengan AI yang sudah Anda pakai" (contoh arah: bikin video animasi gratis → bikin skill Claude → suara narasi → talking head → foto produk → caption otomatis). Tiap episode merujuk episode sebelumnya dan menyebut judul episode besok.
2. **Satu aset milik sendiri** yang bisa ditaruh di bio (kumpulan prompt atau skill gratis berbahasa Indonesia dari video-video ini). Keputusan Aul; skill sudah menyiapkan slot "link di bio" bila asetnya ada.
3. **Berita hanya bila bisa jadi tutorial** ("cara mematikan Claude Duet sebelum 17 Des, 3 langkah"), maksimal satu per lima video.
4. **Durasi 90-150 detik** untuk tutorial, dengan rekaman layar asli.
5. Ukur dengan `/belajar` setelah 7 hari: rata-rata tonton, simpan per 1.000, dan follow.

Patokan realistis: median akun naik dari ±300 ke ±1.500 dulu (setara jenis isi pemenang sekarang). Video 10 rb datang dari topik pemenang yang kebetulan pas momennya, seperti Remotion vs HyperFrames (17 rb). Volume harian memperbesar peluang itu.

## Batasan

- Dua akun, n kecil di banyak kelompok. Klasifikasi jenis isi adalah penilaian saya.
- Audiens hisvill (11 rb follower) lebih besar, jadi angka mentah tidak sebanding; yang dibandingkan adalah kelipatan terhadap median akun sendiri.
- Whisper lokal kadang salah eja nama (Claude jadi "Cloud"). Angka kata per detik dan pola kalimat tetap terbaca.
- Pergantian audiens utama ke pemula dan pembuat konten di Reels adalah keputusan brand. Skill sudah diubah, tetapi Aul bisa membatalkannya di `aulia-brand`.
