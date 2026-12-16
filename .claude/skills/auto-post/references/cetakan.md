# Lima cetakan yang tembus di niche AI Indonesia

Dasar: `dates/2026-12-14/riset-10k.md` (data akun sendiri + 49 video AI berbahasa Indonesia, 90 hari). Dipakai `/ide-konten --buru` untuk menemukan topik, `/naskah` untuk struktur, `/hook` untuk kalimat pertama, dan `/auto-post` untuk menolak ide yang tidak cocok satu cetakan pun. Nama cetakan ditulis di Alasan Skor (`Cetakan: A`).

## Prinsip

1. **Permintaan dulu, baru ide.** Mesin tidak berangkat dari berita. Ia berangkat dari video berbahasa Indonesia yang **sudah** tembus dalam 90 hari, lalu membuat versi Aulia yang lebih jelas, lebih jujur, atau lebih murah. Sudut Aulia: Rumit Jadi Jelas (mekanisme), Mahal Jadi Murah (hitungan rupiah), Katanya Nyatanya (koreksi klaim yang viral).
2. **Satu cetakan per video.** Video yang tidak cocok dengan satu dari lima cetakan di bawah tidak diproduksi oleh `/auto-post` (produksi manual boleh).
3. **Hasil terlihat di detik 0-2.** Penonton harus melihat benda konkret sebelum mendengar penjelasan: kartu harga yang dicoret jadi Rp0, hasil animasi, daftar butir, kutipan resmi vendor, dua kartu alat.
4. **Bawa pulang lengkap di caption**, bernomor, bisa disalin (PL-009, PL-014: simpan 12-47 per 1.000 views vs 0-3 untuk berita).
5. **Berita murni dilarang** di `/auto-post`: pengumuman fitur, perubahan ketentuan, insiden, tanggal rilis sebagai pembuka (PL-008, PL-014). Berita hanya boleh masuk bila dibungkus salah satu cetakan (misalnya fitur baru → "ini yang tadinya bayar Rp300 ribu, sekarang gratis").

## Lima cetakan

### A. Gratis lawan bayar (jangkar rupiah)
- Bukti: 1,52 jt ("Ngapain bayar ChatGPT 300 ribuan sebulan..."), 68,6 rb ("Claude Code $100/bln bisa jalan Rp0"), 17,9 rb ("nggak perlu beli kelasnya"), TH-099 v3 17,1 rb milik Aul ("Dua-duanya gratis. Satu berhenti gratis di orang keempat").
- Kalimat pertama: harga nyata dalam rupiah + nama tool yang dikenal + alternatif. "Masih bayar ChatGPT Rp300 ribu sebulan? Tiga hal ini bisa gratis."
- Isi: tiap butir = kebutuhan → alat gratis → batasnya (satu kalimat jujur). Akhiri dengan hitungan total hemat.
- Syarat: harga dan batas gratis dari halaman harga resmi, dicek `/challenge`. Alternatif gratis harus benar-benar bisa dipakai di Indonesia tanpa kartu kredit, atau syaratnya disebut.
- Seri: Sing Murah Wae. Durasi 40-60 dtk (uji durasi).
- Varian bongkar (Katanya Nyatanya): klaim "gratis tanpa batas" yang sedang viral dicek ("Claude Code gratis tanpa batas? Ini faktanya", 10,2 rb di akun 1,1 rb follower).

### B. Hasil viral, versi sendiri
- Bukti: 1,32 jt ("Video animasi 16 jt views ini ternyata dibikin pakai AI. Jadi gua coba bikin versi gua sendiri"), 450 rb, 119 rb, 77 rb, 54 rb, 14,6 rb; TH-098 milik Aul 2,1 rb.
- Kalimat pertama: hasil yang sudah dikenal + angka bukti + "bisa dibuat sendiri". Hasil diperlihatkan di detik 0.
- Isi: langkah bernomor, tiap 10-15 detik ada perubahan di layar, hasil akhir diperlihatkan lagi di akhir.
- Syarat paling ketat: **hasilnya benar-benar dibuat** dalam proses ini, dengan alat yang disebut. Pipeline Aul sendiri (Claude + Remotion/HyperFrames, suara AI) adalah hasil nyata yang boleh dipamerkan: video ini memang dibuat begitu. Jangan menyebut "pakai paket gratis" bila prosesnya memakai paket berbayar. Jangan memakai karya orang lain sebagai hasil sendiri; video pemicu hanya disebut atau ditautkan.
- Seri: Bukan Sulap atau Garapan Weekend. Durasi 90-130 dtk.

### C. Kata pembuatnya sendiri + daftar
- Bukti: 769 rb, 14,2 rb share, akun 1,2 rb follower ("Google sendiri bilang: jangan masukin rahasia ke Gemini... 5 data yang jangan kamu kasih").
- Kalimat pertama: nama vendor + "sendiri bilang/nyaranin" + hal yang dikenal penonton. Kutipan resmi diperlihatkan sebagai bukti layar (`bukti.mjs`) di detik 0-3.
- Isi: daftar 3-5 butir tindakan. Bukan peringatan tanpa tindakan (dilarang di `/hook`).
- Syarat: kutipan diambil kata per kata dari halaman resmi yang dibuka hari itu.
- Seri: Katanya Nyatanya atau Bukan Sulap. Durasi 40-60 dtk (uji durasi).

### D. Daftar siap salin
- Bukti: 171 rb ("10 kode ini di Gemini"), 71 rb dan 70 rb (prompt yang diminta lewat komentar), TH-118 TikTok 2,1 rb dan TH-181 1,5 rb milik Aul (lima kebiasaan, enam langkah).
- Kalimat pertama: angka butir + nama tool + hasil. "Lima prompt Claude ini saya pakai tiap hari untuk..." hanya bila benar dipakai; bila tidak, "Lima prompt Claude untuk ..., tinggal salin."
- Isi: butir diperlihatkan satu per satu, tiap butir ≤8 detik. Daftar lengkap ditulis di caption.
- Syarat: tiap prompt atau kode diuji sekali dalam proses dan hasilnya sesuai yang diucapkan; jangan mengarang hasil.
- Seri: Bukan Sulap. Durasi 40-60 dtk (uji durasi).

### E. Dua alat, satu syarat tersembunyi
- Bukti: TH-099 v3 17,1 rb milik Aul, 31,5 rb ("Gemini 4 Neon vs GPT 6.2 Sol").
- Kalimat pertama: dua nama alat yang dikenal + satu syarat yang mengejutkan (harga, batas, lisensi).
- Isi: mengikuti struktur Perbandingan per kasus di `naskah` (matriks tiga kolom, satu mekanisme, contoh kasus nyata; PL-003).
- Seri: Bukan Sulap atau Sing Murah Wae. Durasi 90-130 dtk.

## Durasi dan sepuluh detik pertama

Rentang durasi tiap cetakan di atas berasal dari pemenang di sampel 49 video (14 Des). Data akun Aulia sendiri (PL-016) menunjukkan video 100-130 detik jauh di atas yang di bawah 100 detik, tetapi semua video pendek Aulia yang kalah juga berjenis berita. Jadi: B dan E memakai 90-130 detik; A, C, dan D boleh 40-60 detik dan ditandai `uji durasi` di kolom `Mesin` supaya `/belajar` bisa memisahkan efek durasi dari efek jenis isi. Hindari 60-90 detik tanpa hasil yang terlihat.

Semua cetakan tunduk ke gerbang sepuluh detik (`naskah`, bagian "Sepuluh detik pertama"; `cek-awal.mjs`): butir, langkah, atau hasil pertama terucap sebelum detik 10, tanpa syarat atau sumber lisan di antaranya.

## Kejujuran (berlaku di semua cetakan)

- Hasil yang diperlihatkan harus benar-benar dibuat dengan alat yang disebut. Video ini sendiri dibuat dengan Claude + Remotion + suara ElevenLabs; itu boleh dipamerkan apa adanya. Jangan menyebut "pakai paket gratis" bila prosesnya memakai paket berbayar, dan jangan menampilkan keluaran Claude sebagai keluaran ChatGPT atau sebaliknya.
- Prompt atau kode di cetakan D diuji sekali dalam putaran, dengan alat yang disebut. Bila alat itu tidak bisa dijangkau dari sesi (misalnya butuh akun Aul), ide itu menunggu Aul, bukan diproduksi dengan hasil karangan.
- Video pemicu milik orang lain hanya disebut atau ditautkan, tidak dipakai sebagai hasil sendiri.
