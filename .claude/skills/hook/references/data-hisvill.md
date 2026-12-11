# Data hook @hisvill (Instagram Reels, 12 Okt sampai 11 Des 2026)

Sumber: ScrapeCreators (12 reels terbaru + 27 reels awal di `dates/2026-11-04/riset-hisvill.md`), transkrip kalimat pertama. Views = play Instagram saja. Ini korelasi dari satu akun, bukan bukti sebab-akibat. Akunnya 11,5 rb follower, jadi angka 3-9 rb adalah "sepi" untuk akun ini.

## Hook yang menang

| Play | Hook (ucapan atau caption baris pertama) | Mekanisme |
|---|---|---|
| 307.720 | "Masih beli prompt atau ikut kelas prompt mahal-mahal? Sini, saya kasih cara gratisnya." | Hadiah + jangkar harga. Ada barang bawa pulang (prompt di komentar). |
| 102.758 | "Tutor Gems, Bang? Oke, request kalian saya kabulkan." (caption menyebut @peminta) | Permintaan dikabulkan, peminta disebut nama. |
| 55.002 | "Kamu sudah kenal Hermes yang belajar sendirian... sekarang ada OpenBot, agen AI yang bekerja sebagai satu tim." | Lanjutan dari yang penonton sudah ikuti (seri). |
| 39.833 | "Konten saya kemarin meledak. Ada yang tanya videonya bikin pakai apa? Jawabannya pakai AI. Hari ini saya bagikan caranya, gratis." | Bukti sosial + hasil terlihat di layar + hadiah. |
| 18.466 | "Bikin skill sendiri di Claude, tanpa harus bisa coding." | Hasil yang diinginkan + hambatan dihapus. |
| 70.137 (Okt) | "Prompt kamu cuma satu kalimat? Pantes hasilnya setengah matang." | Kena kebiasaan penonton + akibat yang sudah mereka rasakan. |
| 44.041 (Okt) | "Kalau kamu pikir ChatGPT, Claude, atau Gemini itu AI-nya, sebenarnya kamu baru melihat bungkusnya." | Anggapan milik penonton dibalik. |

## Hook yang sepi (3-9 rb)

| Play | Hook | Kenapa kemungkinan sepi |
|---|---|---|
| 8.761 | "Model AI yang sama bisa terasa jenius di satu aplikasi tapi biasa saja di aplikasi lain. Kenapa?" | Pertanyaan abstrak, tidak ada barang yang dibawa pulang, penonton tidak diminta melakukan apa pun. |
| 6.137 | "Berapa jam kamu habis cuma buat memotong satu video panjang jadi klip?" | Pertanyaan umum yang bisa diskip, tidak ada hadiah di kalimat pertama. |
| 5.094 | "Sering lihat '7B', '31B', atau 'MoE' di nama model AI tapi bingung artinya?" | Kebingungan kecil, taruhan rendah, tidak menjanjikan hasil. |
| 4.715 | "Bang, buka kelas privat dong!" (curhat, 56 komentar) | Menarik komentar, bukan views. Hook identitas, bukan hadiah. |
| 4.625 | "Jutaan program gratis ada di satu tempat... dan banyak orang cuma lewat." | Kabur, tidak menyebut tempat atau hasil. |
| 3.635 | "Reels kamu mendadak sepi? Coba cek dulu, jangan-jangan ada konten AI yang lupa kamu kasih label." | Ada taruhan, tapi hanya relevan untuk sebagian penonton dan ditulis sebagai kecurigaan. |
| 3.241 | "Edit foto AI sekarang cukup pakai jari." | Pengumuman fitur. Tidak ada "untuk saya" dan tidak ada barang bawa pulang. |

## Pola yang terbaca

1. **Hadiah, permintaan, dan lanjutan seri menang.** Tiga hook teratas semuanya memberi sesuatu atau menyambung sesuatu yang penonton kenal.
2. **Hook pertanyaan umum dan pengumuman fitur kalah**, walau topiknya baru. Berita baru saja tidak cukup.
3. **Angka turun saat akun beralih dari kurikulum seri ke topik berita lepas** (Des). Ini pengamatan, bukan kepastian: ada faktor jam posting dan algoritma yang tidak terlihat.
4. Hook confessional ("Bang, buka kelas...") menarik komentar (56 vs median 4), berguna untuk membangun komunitas, bukan untuk jangkauan.
5. Hisvill memakai "kamu". Aulia memakai "Anda": ambil mekanismenya, bukan kata ganti.

## Set kalibrasi uji buta

Dipakai di `/hook` tahap 5. Hook di bawah punya hasil nyata. Uji buta tidak sah kalau penguji menilai hook kalah (4-5 di bawah) sebanding atau lebih baik dari hook menang.

Menang: nomor 1, 2, 3, 5 pada tabel menang.
Kalah: "Berapa jam kamu habis cuma buat memotong satu video panjang jadi klip?", "Sering lihat 7B, 31B, atau MoE di nama model AI tapi bingung artinya?", "Edit foto AI sekarang cukup pakai jari.", "Jutaan program gratis ada di satu tempat dan banyak orang cuma lewat."

Tambahkan hasil nyata dari akun Aulia (tab `Performa` di sheet) ke set ini tiap `/belajar` dijalankan.

## Hook Aulia yang gagal (pelajaran sendiri)

- TH-193, 11 Des 2026: "Jumat jam tiga, Claude Duet bekerja sendiri." Adegan tanpa taruhan, nama produk belum dikenal, tidak ada hadiah atau tindakan. Views sepi. Lolos uji buta persona simulasi, tapi uji itu tidak dikalibrasi.
