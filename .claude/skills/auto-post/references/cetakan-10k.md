# Cetakan 10K dan gerbang 10K

Dasar: `dates/2026-12-14/riset-10k.md` (data akun sendiri + 49 video AI berbahasa Indonesia, 90 hari). Dipakai `/auto-post` untuk memilih, menulis, dan menolak ide. `/ide-konten` dan `/hook` boleh memakainya juga.

## Prinsip

1. **Permintaan dulu, baru ide.** `/auto-post` tidak lagi berangkat dari berita. Ia berangkat dari video berbahasa Indonesia yang **sudah** tembus dalam 90 hari, lalu membuat versi Aulia yang lebih jelas, lebih jujur, atau lebih murah. Sudut Aulia: Rumit Jadi Jelas (mekanisme), Mahal Jadi Murah (hitungan rupiah), Katanya Nyatanya (koreksi klaim yang viral).
2. **Satu cetakan per video.** Video yang tidak cocok dengan satu dari lima cetakan di bawah tidak diproduksi oleh `/auto-post`.
3. **Hasil terlihat di detik 0-2.** Penonton harus melihat benda konkret sebelum mendengar penjelasan: kartu harga yang dicoret jadi Rp0, hasil animasi, daftar butir, kutipan resmi vendor, dua kartu alat.
4. **Bawa pulang lengkap di caption**, bernomor, bisa disalin (PL-009, PL-014: simpan 12-47 per 1.000 views vs 0-3 untuk berita).
5. **Berita murni dilarang** di `/auto-post`: pengumuman fitur, perubahan ketentuan, insiden, tanggal rilis sebagai pembuka (PL-008, PL-014). Berita hanya boleh masuk bila dibungkus salah satu cetakan (misalnya fitur baru → "ini yang tadinya bayar Rp300 ribu, sekarang gratis").

## Lima cetakan

### A. Gratis lawan bayar (jangkar rupiah)
- Bukti: 1,52 jt ("Ngapain bayar ChatGPT 300 ribuan sebulan..."), 68,6 rb ("Claude Code $100/bln bisa jalan Rp0"), 17,9 rb ("nggak perlu beli kelasnya"), TH-099 v3 17,1 rb milik Aul ("Dua-duanya gratis. Satu berhenti gratis di orang keempat").
- Kalimat pertama: harga nyata dalam rupiah + nama tool yang dikenal + alternatif. "Masih bayar ChatGPT Rp300 ribu sebulan? Tiga hal ini bisa gratis."
- Isi: tiap butir = kebutuhan → alat gratis → batasnya (satu kalimat jujur). Akhiri dengan hitungan total hemat.
- Syarat: harga dan batas gratis dari halaman harga resmi, dicek `/challenge`. Alternatif gratis harus benar-benar bisa dipakai di Indonesia tanpa kartu kredit, atau syaratnya disebut.
- Seri: Sing Murah Wae. Durasi 35-55 dtk.
- Varian bongkar (Katanya Nyatanya): klaim "gratis tanpa batas" yang sedang viral dicek ("Claude Code gratis tanpa batas? Ini faktanya", 10,2 rb di akun 1,1 rb follower).

### B. Hasil viral, versi sendiri
- Bukti: 1,32 jt ("Video animasi 16 jt views ini ternyata dibikin pakai AI. Jadi gua coba bikin versi gua sendiri"), 450 rb, 119 rb, 77 rb, 54 rb, 14,6 rb; TH-098 milik Aul 2,1 rb.
- Kalimat pertama: hasil yang sudah dikenal + angka bukti + "bisa dibuat sendiri". Hasil diperlihatkan di detik 0.
- Isi: langkah bernomor, tiap 10-15 detik ada perubahan di layar, hasil akhir diperlihatkan lagi di akhir.
- Syarat paling ketat: **hasilnya benar-benar dibuat** dalam proses ini, dengan alat yang disebut. Pipeline Aul sendiri (Claude + Remotion/HyperFrames, suara AI) adalah hasil nyata yang boleh dipamerkan: video ini memang dibuat begitu. Jangan menyebut "pakai paket gratis" bila prosesnya memakai paket berbayar. Jangan memakai karya orang lain sebagai hasil sendiri; video pemicu hanya disebut atau ditautkan.
- Seri: Bukan Sulap atau Garapan Weekend. Durasi 90-120 dtk.

### C. Kata pembuatnya sendiri + daftar
- Bukti: 769 rb, 14,2 rb share, akun 1,2 rb follower ("Google sendiri bilang: jangan masukin rahasia ke Gemini... 5 data yang jangan kamu kasih").
- Kalimat pertama: nama vendor + "sendiri bilang/nyaranin" + hal yang dikenal penonton. Kutipan resmi diperlihatkan sebagai bukti layar (`bukti.mjs`) di detik 0-3.
- Isi: daftar 3-5 butir tindakan. Bukan peringatan tanpa tindakan (dilarang di `/hook`).
- Syarat: kutipan diambil kata per kata dari halaman resmi yang dibuka hari itu.
- Seri: Katanya Nyatanya atau Bukan Sulap. Durasi 35-55 dtk.

### D. Daftar siap salin
- Bukti: 171 rb ("10 kode ini di Gemini"), 71 rb dan 70 rb (prompt yang diminta lewat komentar), TH-118 TikTok 2,1 rb dan TH-181 1,5 rb milik Aul (lima kebiasaan, enam langkah).
- Kalimat pertama: angka butir + nama tool + hasil. "Lima prompt Claude ini saya pakai tiap hari untuk..." hanya bila benar dipakai; bila tidak, "Lima prompt Claude untuk ..., tinggal salin."
- Isi: butir diperlihatkan satu per satu, tiap butir ≤8 detik. Daftar lengkap ditulis di caption.
- Syarat: tiap prompt atau kode diuji sekali dalam proses dan hasilnya sesuai yang diucapkan; jangan mengarang hasil.
- Seri: Bukan Sulap. Durasi 30-50 dtk.

### E. Dua alat, satu syarat tersembunyi
- Bukti: TH-099 v3 17,1 rb milik Aul, 31,5 rb ("Gemini 4 Neon vs GPT 6.2 Sol").
- Kalimat pertama: dua nama alat yang dikenal + satu syarat yang mengejutkan (harga, batas, lisensi).
- Isi: mengikuti struktur Perbandingan per kasus di `naskah` (matriks tiga kolom, satu mekanisme, contoh kasus nyata; PL-003).
- Seri: Bukan Sulap atau Sing Murah Wae. Durasi 75-110 dtk.

## Gerbang 10K (0-100, ambang 70)

Dinilai `/auto-post` untuk tiap kandidat sebelum naskah ditulis, lalu dinilai ulang setelah naskah jadi. Ditulis di kolom Alasan Skor (Z) dengan awalan `10K:` supaya `/belajar` bisa mengkalibrasi.

| Butir | Nilai |
|---|---|
| **Bukti permintaan** (wajib ≥20) | Video berbahasa Indonesia yang membahas tool atau hasil yang sama, ≤90 hari: ≥500 rb views = 40; ≥100 rb = 30; ≥30 rb dari akun di bawah 20 rb follower = 20; selain itu 0 dan kandidat gugur. Hitung hanya yang relevan (bukan affiliate, bukan topik lain yang kebetulan sama kata kuncinya). |
| **Cetakan** | Cocok penuh dengan A-E = 20; cocok sebagian (mis. daftar tanpa bawa pulang yang bisa disalin) = 10; berita atau pengumuman = 0. |
| **Hook** | Kalimat pertama ≤9 kata dan memuat nama tool yang dikenal (5), angka rupiah/jumlah butir/angka bukti (5), dan celah yang baru terjawab di tengah (5). |
| **Bukti di detik 0-2** | Hasil nyata, bukti layar, atau kartu harga resmi sudah tersedia atau pasti bisa dibuat = 10; hanya ilustrasi = 3. |
| **Bawa pulang** | Daftar, prompt, atau hitungan lengkap yang bisa disalin dari caption = 5. |

Ambang 70 dan bobot ini **belum terkalibrasi**. `/belajar` menghitung Spearman skor 10K terhadap views setelah 10 post `/auto-post`, lalu melaporkan usulan perubahan bobot ke Aul.

## Larangan jeda dan unggah ulang

- Satu kanal maksimal satu post per 20 jam. Bila ada post (dari mana pun) di kanal itu dalam 20 jam terakhir, `/auto-post` menjadwalkan ke slot berikutnya yang lolos, bukan menembak sekarang.
- Video yang sama, atau isi yang sama dengan hook lain, tidak diunggah ulang dalam 7 hari. Uji hook dilakukan lewat `/hook` sebelum tayang, bukan dengan dua unggahan (PL-011).
- Post yang sepi tidak dihapus atau diunggah ulang oleh skill.
