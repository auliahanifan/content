# Riset: kenapa /auto-post belum tembus 10 ribu views, dan apa yang tembus

Tanggal: 14 Des 2026. Dasar perombakan `/auto-post` (cetakan 10K, gerbang 10K, aturan jeda posting).

## 1. Angka akun sendiri (tab Performa, tarikan 14 Des)

- Sekitar 25 post Instagram dan 24 post TikTok sejak 2 Okt 2026. Median views sekitar 400 di kedua platform.
- **Hanya satu post yang pernah lewat 10 ribu:** TH-099 v3 di Instagram, 17.145 views, 798 simpan, 258 share. Hook: "Dua-duanya gratis. Satu berhenti gratis di orang keempat." Topik: membuat video dengan AI (Remotion vs HyperFrames), sedang ramai.
- Lima post lain di atas 1.000: TH-098 IG 2.105 ("bikin video animasi pakai Claude gratisan"), TH-118 TikTok 2.150 (limit Claude, daftar lima kebiasaan), TH-181 IG 1.448 dan TikTok 1.504 (skill Claude, enam langkah di caption), TH-099 v3 TikTok 1.352, TH-104 IG 1.236. Semuanya **cara hemat atau cara bikin sendiri**.
- Semua post berita, fitur baru, atau ketentuan platform (TH-071, 073, 074, 095, 174, 193, 210) berhenti di 21 sampai 900 views (PL-008, PL-014).
- 11 Des 2026: lima unggahan dalam 3,5 jam (TH-193 dua versi, TH-210 dua versi, plus TikTok TH-181). Semua versi Instagram di bawah 160 views. Unggahan ulang dengan hook lain membuat urutan, jam, dan hook tidak bisa dibedakan (PL-011), dan memecah penonton yang sama ke dua post.
- Pipeline `/auto-post` lama memilih ide dengan Skor Total tertinggi dari `/ide-konten`, yang sumber utamanya berita AI ≤14 hari dan anggapan yang dibongkar. Skor itu memberi Kesegaran 10 poin untuk berita, sehingga pipeline cenderung memilih jenis topik yang datanya paling sering gagal.

## 2. Konten AI berbahasa Indonesia yang tembus (TikTok, 90 hari terakhir)

Pencarian instan.ai `/v1/tiktok/search/keyword`, region ID, 14 Des 2026, kata kunci: "claude ai", "claude gratis", "cara pakai ai gratis", "chatgpt gemini tips", "prompt ai bikin sendiri". 49 video unik. Yang relevan dan berbahasa Indonesia, diurutkan views:

| Views | Follower akun | Dtk | Pembuka caption | Cetakan |
|---|---|---|---|---|
| 1.523.676 | 11,5 rb | 46 | "Ngapain bayar ChatGPT 300 ribuan sebulan kalau China udah bikin versi gratisnya? 1️⃣ Ngobrol & nulis → DeepSeek..." | A gratis lawan bayar |
| 1.320.611 | 9,7 rb | 118 | "Video animasi 16 jt views ini ternyata dibikin pakai AI. Jadi gua coba bikin versi gua sendiri, pakai Claude gratisan." | B hasil viral, versi sendiri |
| 769.070 | 1,2 rb | 49 | "Google sendiri bilang: jangan masukin rahasia ke Gemini... 5 data yang jangan kamu kasih" (14.210 share) | C kata pembuatnya + daftar |
| 450.400 | 29,9 rb | 113 | "Yang kemarin nanya 'beneran gratis bang?', ini jawabannya. Animasi motion graphic pakai Claude gratis + tool gratis" | B (+ permintaan dikabulkan) |
| 182.161 | 66 rb | 47 | "Claude sekarang udah bisa ngambil kerjaan arsitek" | B (hasil) |
| 170.729 | 12,4 rb | 119 | "KALIAN WAJIB TAHU 10 KODE INI DI GEMINI!" | D daftar siap salin |
| 119.261 | 1,2 rb | 162 | "Bikin video motion pakai Claude AI gratis, gampang banget!" | B |
| 77.067 | 1,3 rb | 44 | "cara buat animasi ai dari claude gratis" | B |
| 71.035 | 0,8 rb | 53 | "Yang mau prompt-nya, komen: 'Nasi Goreng'" | D (komen kata kunci) |
| 70.044 | 1,2 rb | 18 | "Comment 'PROMPT' kalau lo mau gue kasih prompt-nya! Poster AI lo masih kelihatan kayak buatan AI?" | D |
| 68.591 | 1,5 rb | 50 | "Claude Code $100/bln bisa jalan Rp0 modal satu repo GitHub ini." | A |
| 54.291 | 18,5 rb | 177 | "Bikin motion graphic gratis pakai ai" | B |
| 31.574 | 13,4 rb | 104 | "Gemini 4 Neon vs GPT 6.2 Sol" | E dua alat |
| 17.925 | 1,5 rb | 63 | "Setup ngedit video pakai Claude itu cuma 5 langkah, nggak perlu beli kelasnya." | A + D |
| 14.649 | 7,8 rb | 65 | "Video masak anime kayak gini ada yang tembus 40 juta views. Dan ternyata bisa kamu bikin sendiri pakai AI, gratis" | B |
| 10.189 | 1,1 rb | 58 | "Claude Code gratis tanpa batas? Jangan kemakan fomo dulu, ini faktanya!" | A versi bongkar (Katanya Nyatanya) |

Yang sepi di sampel yang sama: berita fitur ("Selama ini kamu yang nyuruh Claude. Sekarang Claude yang nyamperin kamu... Claude Duet", 2.102 views, 4,1 rb follower), dan tips teknis kecil tanpa hasil yang terlihat ("trik point.md", 1.280).

Instagram (pencarian Reels terindeks Google, "claude ai gratis", sebulan terakhir, akun luar negeri): pola sama. "Free Claude AI" 150 rb, "Free $500 From Claude. Comment CLAUDE" 66 rb, "13 Claude skills that run your entire Instagram. Comment CONTENT" 43 rb. Berita penawaran dengan judul netral ("Is Claude Ultra really free?") di bawah 1.000.

**Kesimpulan data:**
1. Akun kecil (1-12 ribu follower) di niche ini rutin tembus 50 ribu sampai 1,5 juta. Ukuran akun Aulia bukan penghalang utama; **jenis topik dan cetakan** yang menentukan.
2. Lima cetakan menutupi hampir semua yang tembus: (A) gratis lawan bayar dengan angka rupiah, (B) hasil yang sudah viral lalu dibuat ulang sendiri dengan AI gratis, (C) kata pembuat tool sendiri + daftar, (D) daftar kode/prompt siap salin, (E) dua alat dengan satu syarat tersembunyi.
3. Kalimat pertama hampir selalu memuat **nama tool yang dikenal + angka (rupiah, views, jumlah butir) atau hasil yang terlihat**. Tidak ada yang dibuka dengan tanggal rilis atau nama fitur baru.
4. Durasi dua kelompok: daftar dan gratis-lawan-bayar 18-63 detik; tutorial hasil 104-177 detik dengan hasil diperlihatkan. Post Aulia yang gagal mayoritas di 56-86 detik tanpa hasil yang terlihat.
5. Bahasa pemenang santai ("gua", "kamu", "lo"). Brand Aulia memakai saya/Anda. Belum ada data akun ini yang membandingkan keduanya; ini keputusan Aul, bukan perubahan skill.

## 3. Sinyal platform (sumber sekunder, dibaca hati-hati)

- Instagram: kepala Instagram, Adam Mosseri (Jan 2025), menyebut tiga sinyal utama ranking Reels: waktu tonton, like per jangkauan, dan kiriman (sends) per jangkauan; kiriman paling berpengaruh untuk menjangkau non-follower. Sumber: [Buffer](https://buffer.com/resources/instagram-algorithms/), [reeldrop](https://www.reeldrop.io/blog/instagram-reels-algorithm/), [highstyle](https://www.highstyle.ai/insights/instagram-reels-algorithm-2026). Klaim "orisinalitas" dan penalti repost belum terverifikasi ke sumber primer.
- Instagram Trial Reels: Reels yang diperlihatkan ke non-follower dulu ([Meta](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers/)). **Buffer belum menyediakan opsi trial**, jadi `/auto-post` tidak bisa memakainya.
- TikTok: banyak blog menyebut ambang penyelesaian tonton sekitar 70% untuk distribusi luas di 2026, tetapi tidak ada sumber resmi TikTok ([syncstudio](https://syncstudio.ai/blog/tiktok-algorithm-2026), [strategia-x](https://www.strategia-x.com/blog/2026-04-28-tiktok-algorithm-2026-creator-growth-guide/)). Data akun sendiri lebih kuat: tiga post TikTok terbaik adalah satu-satunya dengan rata-rata tonton di atas 16 detik (PL-013).

## 4. Batas jujur

10 ribu views di setiap post tidak bisa dijamin oleh skill apa pun. Akun ini baru sekali lewat 10 ribu dari sekitar 49 post. Yang bisa dilakukan skill: hanya memproduksi topik yang permintaannya sudah terbukti di Indonesia, memakai cetakan yang terbukti, menolak posting bila buktinya tidak ada, dan mengukur hasilnya supaya ambangnya bisa dikalibrasi. Target realistis untuk 10 post pertama dengan cetakan baru: median di atas 1.000 dan setidaknya 2 dari 10 lewat 10 ribu. Bila setelah 10 post tidak tercapai, cetakan dan gerbangnya yang direvisi lewat `/belajar`.
