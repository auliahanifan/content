# Aset pembeda nama "Aulia Rahman"

Tujuan Aulia (16 Des 2026): "The goal is viral is namaku viral!" Video yang ditonton ratusan ribu kali tetapi tidak membuat orang ingat dan mencari nama Aulia Rahman belum memenuhi tujuan itu. File ini mengatur benda yang **selalu sama** di setiap video supaya penonton mengaitkannya dengan Aulia. Dipakai `naskah`, `hook`, `video-karakter`, dan `auto-post`. Dasar teori dan bukti: `dates/2026-12-16/nama-viral.md`.

**Prinsip (Romaniuk, *Building Distinctive Brand Assets*, 2018; Sharp, *How Brands Grow*, 2010):** aset hanya bekerja bila **konsisten** dari waktu ke waktu dan **unik** milik satu kreator. Mengganti aset per video membuang ingatan yang sudah terbentuk. Karena itu daftar di bawah tidak diubah per video, dan perubahan apa pun butuh persetujuan Aul.

## Aset tetap

| Aset | Wujud | Kapan | Syarat |
|---|---|---|---|
| Nama lisan | "Saya Aulia Rahman." | Setelah kalimat hook, detik 2-7, satu kalimat | **Hanya** dengan suara Aulia sendiri (rekaman, atau klon suara Aulia di ElevenLabs bila `SUARA_KLON=aktif`). Dengan suara stok, nama tidak diucapkan dan narasi tidak memakai "saya" di luar kutipan; penonton tidak boleh mengira suara orang lain adalah suara Aul. |
| Nama tertulis | Tanda tangan + "Aulia Rahman" (teks biasa, bisa dibaca dan dicari) + `@auliarahmanhf` di kanan atas header | Sepanjang video | Bawaan header kanvas sejak 16 Des 2026 (`sb.handle`). |
| Wajah | Paper Cutout Aulia (`assets/paper-cutout-aulia/`) | Minimal di hook atau langkah pertama, dan di penutup | Karakter yang sama, tidak diganti gaya lain di mode kanvas. Wajah asli Aul (rekaman kamera) lebih kuat lagi; lihat rekomendasi di riset. |
| Seri | Logo dan warna seri (`assets/<seri>.svg`), nama seri tertulis | Header sepanjang video | Lima seri tetap; tidak membuat seri baru tanpa Aul. |
| Kalimat brand | "Rumit jadi jelas." | Penutup, kata per kata, sebelum ajakan | Diucapkan dengan suara apa pun (tanpa klaim identitas), tampil juga sebagai teks. |
| Penutup tetap | Pendek (≤60 dtk): "Rumit jadi jelas. Kirim ke <orang konkret>. Follow buat episode berikutnya." Panjang (>60 dtk): "Rumit jadi jelas. Langkahnya ada di caption. Kirim ke <orang konkret>. Simpan dulu biar nggak lupa. Follow buat episode berikutnya." | Penutup | Sama di setiap video (ritual `naskah` butir 9); hanya <orang konkret> yang berubah. Dikecualikan dari aturan variasi. Tidak menjanjikan topik episode berikutnya (pilihan A/B ada di caption). |
| Kartu profil | Elemen `ui` `profile` dengan `meta: "@auliarahmanhf"`, tanpa angka follower atau like | 2-3 detik terakhir | Wajib di penutup kanvas video `/auto-post` (`pnpm cek` memeriksanya bila `storyboard.otomatis`). Angka karangan dilarang. |
| Caption | Baris terakhir sebelum hashtag: "Aulia Rahman · Rumit jadi jelas" lalu `#RumitJadiJelas` | Setiap post | Tanpa em dash. |

## Threads (jalur opsional, hanya bila `kanal_utama = threads`)
- Utas memuat "rumit jadi jelas." tepat sekali, di post terakhir, sebelum pertanyaan penutup (`cek-utas.mjs`).
- Nama di Threads datang dari profil. Per 16 Des 2026 profil @auliahanifan masih bernama tampil "Aulia Hanifan", sedangkan nama yang ingin diingat adalah "Aulia Rahman" (IG dan TikTok @auliarahmanhf). Mengganti nama tampil dan menambahkan "Rumit jadi jelas" di bio adalah keputusan Aul; mesin tidak mengubah profil dan tidak menulis "Aulia Rahman" di utas sebagai pengganti.

## Yang dilarang
- Suara stok yang mengucapkan "Aulia", "Rahman", atau "saya", atau menyiratkan bahwa itu suara Aul.
- Menyebut atau menampilkan handle orang yang berkomentar di video atau caption run terjadwal.
- Angka follower, like, atau views karangan di kartu profil atau elemen lain.
- Mengganti tanda tangan, karakter, warna seri, atau kalimat brand untuk satu video "biar beda".
- Menyebut nama kreator lain atau meniru aset mereka (palet, avatar, kalimat pembuka) (`aulia-brand`).

## Cara diukur (`/belajar`)
Views tidak mengukur nama. Yang dicatat: jumlah follower IG dan TikTok per hari (tab `Log`), follow per 1.000 views bila platform memberi, dan komentar yang menyebut nama ("Aulia", "Mas Aul", "Pak Aulia", "bang Aulia") per 1.000 komentar. Tahap nama ada di `auto-post/references/mesin.md`.
