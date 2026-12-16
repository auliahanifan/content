# Mesin konten: loop harian, kuota, dan keputusan tanpa manusia

Dipakai `/auto-post` dan `/belajar`. Dasar dan angka: `dates/2026-12-16/mesin-konten.md`.

## Loop harian (WIB)

| Jam | Yang jalan | Hasil |
|---|---|---|
| 04.30 | `/belajar` (1x sehari) | Angka semua post umur ≥20 jam disegarkan di `Performa`, `Pelajaran` diperbarui, tab `Arah` ditulis ulang. Mulai 04.30 supaya selesai sebelum putaran pertama membaca Arah. |
| 05.30 | `/auto-post` putaran 1 | Video dijadwalkan ke slot 07.00 |
| 10.30 | `/auto-post` putaran 2 | Slot 12.00 |
| 15.30 | `/auto-post` putaran 3 | Slot 17.00 |

Putaran dimulai ±90 menit sebelum slot karena satu putaran bisa 20-60 menit (run 15 Des: 17 menit dari bank, tanpa `/ide-konten`). Putaran yang selesai setelah slotnya memakai slot berikutnya di hari yang sama bila masih lolos; slot besok tidak diisi oleh run terjadwal, supaya `/belajar` besok pagi sempat memperbarui Arah. `slot-tayang.mjs` yang memutuskan.

**Kenapa 07.00, 12.00, 17.00.** @hisvill menayangkan 57 dari 69 reels di 06.00-07.59. Tiga post Instagram terbaik Aulia tayang 12.26, 15.58, dan 16.40; semua post di atas 22.00 (TH-118, TH-174, TH-193 v2, TH-210) rendah. Bukti jam masih bercampur dengan jenis isi, jadi ini titik awal. `/belajar` mengubah `jam_tayang` di tab `Arah` bila data per slot berkata lain (aturan di bawah).

## Kuota dan jeda (dipaksa `remotion/scripts/slot-tayang.mjs`)

- Maksimal `maks_post_per_hari` video per kanal per hari kalender WIB (default 3, rentang 1-3), dihitung dari semua post di kanal itu, termasuk yang diposting Aul sendiri atau sesi lain.
- Jeda minimal **4,5 jam** antar dua post di kanal yang sama. 11 Des 2026: lima unggahan dalam 3,5 jam, semua versi Instagram di bawah 160 views.
- Slot hanya dari `jam_tayang`. Tidak ada `shareNow` di run terjadwal.

## Kembar dan unggah ulang (diperiksa `/auto-post` langkah 2)

- Klaster yang sama (alat/tugas, contoh `claude/video-animasi`, `chatgpt/hemat-langganan`) tidak tayang dua kali dalam 7 hari.
- Dua post di hari yang sama harus berbeda cetakan atau alat utama.
- Naskah, video, atau isi yang sama dengan hook lain tidak tayang ulang dalam 14 hari. Uji hook dilakukan lewat `/hook` sebelum tayang, bukan dengan dua unggahan (PL-011). Naskah yang tembus boleh diproduksi ulang setelah 14 hari dengan visual berbeda (`naskah`, Daur ulang pemenang).

## Kolom `Mesin` di Talking Head (kunci dan jejak)

Talking Head tidak punya kolom catatan, jadi mesin memakai kolom **AB `Mesin`** (spesifikasi di `naskah/references/tab-talking-head.md`). Bila header AB belum ada, tulis header `Mesin` sekali di AB1; jangan menggeser kolom lain.
- Memilih: Status `dipilih`, `Mesin` = `kunci <YYYY-MM-DD HH:MM WIB> slot <HH:MM>`.
- Putaran lain melewati baris berkunci yang umurnya kurang dari 12 jam. Kunci lebih tua dianggap ditinggal run yang mati dan boleh diambil.
- Gagal: Status kembali `usulan`, `Mesin` = `gagal <tanggal>: <alasan singkat>` (baris ini boleh dicoba lagi setelah 7 hari bila alasannya bukan fakta).
- Tayang: `Mesin` = `tayang <dueAt WIB> buffer ig:<postId> tt:<postId> | langkah <detik> dtk | cetakan <A-E> | bukti <views> | <folder>`.

## Tab `Log` (satu baris per putaran, apa pun hasilnya)

Ditulis `/auto-post` dan `/belajar` di akhir putaran. Bila tab belum ada, buat dengan header ini dan bekukan baris 1.

| Kolom | Isi |
|---|---|
| Waktu | `YYYY-MM-DD HH:MM` WIB |
| Run | `auto-post` atau `belajar` |
| Hasil | `tayang`, `lewati`, `kosong` (tidak ada kandidat lolos), `gagal` (prasyarat, render, Buffer), `dry` |
| ID | `TH-xxx` bila ada |
| Slot | jam tayang, atau kosong |
| Buru | `ya` bila `ide-konten --buru` dijalankan di putaran ini, selain itu kosong |
| Alasan | satu kalimat: kenapa lewati, kosong, atau gagal; kandidat yang gugur |

`/auto-post` membaca Log hari ini untuk aturan "berburu paling banyak sekali sehari". `/belajar` membaca Log untuk menghitung putaran tayang, lewati, kosong, dan gagal, serta aturan rem tiga hari tanpa kandidat.

## Tabel keputusan tanpa manusia

Run terjadwal tidak bertanya. Setiap keadaan punya keputusan:

| Keadaan | Keputusan |
|---|---|
| Prasyarat kurang (konektor, kunci API, Chromium, repo) | Berhenti sebelum kerja mahal; laporkan semua yang kurang. |
| `slot-tayang.mjs` keluar `LEWATI` | Berhenti; satu baris Log; laporan satu paragraf. Hasil normal. |
| `slot-tayang.mjs` keluar `GAGAL` (berkas kosong, argumen salah) | Tarik ulang `list_posts` sekali; masih `GAGAL`: berhenti. Tidak pernah lanjut tanpa slot. |
| Bank kurang dari 3 kandidat | `ide-konten --buru` paling banyak sekali sehari (dilihat dari Log), lalu pilih. Tetap nol: slot kosong. |
| Logo seri `-white` tidak ada | Lewati kandidat itu, pakai cadangan, sebut file yang kurang di laporan. |
| Nilai akhir teratas < `min_skor` | Berhenti; laporkan tiga teratas. Ambang tidak diturunkan. |
| Gerbang naskah gagal (challenge, review brand, cek-awal, `[ISI]`/`[REKAM]` tersisa, jumlah kata di luar rentang, skor naskah di bawah ambang, padahal keliru, klaim yang hanya bisa dibuktikan di akun Aul) | Satu perbaikan; masih gagal: cadangan berikutnya. Maksimal 3 kandidat, lalu slot kosong. Setiap perulangan di dalam `naskah` (uji awam, challenge ulang, cek-awal ulang) maksimal 2 putaran. |
| Uji buta hook tidak sah | Lanjut bila hook lolos 12 gerbang `hook` dan polanya 1-6 atau `hook_menang` di Arah; Potensi ditulis `proksi`. Bila tidak: gagal gerbang. |
| `pnpm cek` atau `pnpm density` gagal karena visual | Perbaiki storyboard, ulangi. Karena naskah: kembali ke `naskah` (dihitung satu perbaikan). |
| Butuh ilustrasi atau kode baru | Pakai elemen yang ada. Tidak mengubah kode. |
| Video >100 MB | Enkode ulang (perintah di SKILL.md langkah 4). |
| Post lain muncul di jendela jeda saat akan unggah | Hitung ulang slot; `LEWATI`: jangan unggah, Status kembali `usulan`, `Mesin` mencatat `naskah siap <folder>, slot habis`, Log, lapor. Video tidak dipakai ulang otomatis (folder `out/` tidak di-commit); naskahnya tetap ada di tab Naskah untuk Aul. |
| Buffer `error` | Baca pesan; buat ulang sekali bila kanal itu belum punya post dari video ini. Masih gagal: lapor, jangan coba jalur lain. |
| Satu platform sukses, satu gagal | Status `posting`; laporkan apa adanya. |
| Apa pun yang tidak ada di tabel | Pilih langkah yang tidak menayangkan apa pun dan lapor. |

## Biaya (dibaca sebelum menambah putaran)

- Satu putaran yang sampai render diperkirakan ±US$10 biaya model. Ini dari satu run saja (15 Des: US$9,81, 17 menit, bank sudah terisi, satu kandidat, tanpa perburuan, tidak sampai posting), jadi anggap batas bawah; putaran dengan perburuan dan cadangan bisa lebih mahal. Tiga putaran sehari ±US$30, ±US$900 per 30 hari, belum termasuk karakter ElevenLabs (±1.200-1.600 per video) dan kredit instan.ai untuk `--buru` (±1 kredit per kata kunci).
- Putaran yang `LEWATI` di langkah 0 murah: slot dicek tepat setelah Buffer, sebelum tes suara, sheet, dan perburuan.

## Tahap sukses dan kapan mesin melambat

Diukur `/belajar`, per platform, median 15 post terakhir:

1. **Tahap 1:** median 5 rb views per post (sekarang ±500 TikTok, ±300 Instagram).
2. **Tahap 2:** setidaknya satu video 100 rb dalam 30 hari.
3. **Tahap 3:** median 20 rb dan satu video 100 rb tiap pekan.

Aturan rem (ditulis `/belajar` ke `maks_post_per_hari` di `Arah`):
- Setelah minimal 14 hari dan 20 post di kecepatan 3 sehari: bila median views per post di periode itu di bawah 0,67x median 15 post sebelum periode itu, turunkan ke 2. Evaluasi lagi 14 hari kemudian; masih turun: 1.
- Naik kembali satu tingkat bila median periode terakhir ≥1,5x periode sebelumnya.
- Tiga hari berturut-turut tanpa satu pun kandidat lolos: tulis di laporan `/belajar` bahwa bank tidak cukup untuk 3 per hari, dan sarankan Aul memilih.
