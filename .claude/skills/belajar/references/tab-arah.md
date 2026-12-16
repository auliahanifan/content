# Tab "Arah": kenop mesin yang ditulis /belajar dan dibaca /auto-post

Kenapa tab ini ada: run terjadwal bekerja di branch sesi masing-masing, jadi perubahan skill yang ditulis `/belajar` tidak pernah sampai ke `main` yang dibaca `/auto-post` berikutnya. Tab di Google Sheet dibaca langsung tiap putaran, jadi pelajaran hari ini dipakai tiga putaran besok tanpa menunggu merge.

Spreadsheet sama dengan content bank (`CLAUDE.md`). Bila tab belum ada, buat dengan header di bawah, bekukan baris 1. Hanya `/belajar` yang menulis, kecuali baris `ikuti:<ID>` yang juga boleh ditulis `/auto-post` (langkah 0b); Aul boleh menimpa (baris yang Kolom Oleh-nya `Aul` tidak ditimpa `/belajar`).

## Kolom
| Kolom | Isi |
|---|---|
| Kunci | Salah satu kunci di tabel berikut |
| Nilai | Sesuai rentang kunci |
| Dasar | Bukti ringkas: kelompok, n, median rasio, ID contoh, kode PL bila ada |
| Tingkat | `awal` (umur post 24-72 jam), `indikasi`, `terbukti`, atau `bawaan` |
| Berlaku sampai | `YYYY-MM-DD`, wajib untuk `hindari_klaster`; kosong = sampai diubah |
| Diperbarui | `YYYY-MM-DD` |
| Oleh | `belajar`, `auto-post` (hanya baris `ikuti`), atau `Aul` |

## Kunci dan batas (nilai di luar batas diabaikan pembaca dan dilaporkan)
| Kunci | Bawaan | Batas | Siapa yang boleh mengubah |
|---|---|---|---|
| `kanal_utama` | `reels` | `reels` atau `threads` | **Hanya Aul** (16 Des 2026: fokus ke IG Reels); `/belajar` tidak pernah menulisnya |
| `ikut_tiktok` | `ya` | `ya` atau `tidak` | Hanya Aul. `ya`: video Reels juga dijadwalkan ke TikTok, angkanya dicatat tetapi tidak mengubah kenop |
| `threads:<kunci>` | `maks_post_per_hari`, `jam_tayang`, `min_skor`: mewarisi kunci umum. Bobot, `hindari_klaster`, `hook_menang`, `slot_besar`: 0, kosong, atau `12:00`, **tidak** mewarisi kunci umum (dihitung dari video) | batas sama dengan kunci umumnya; berlaku hanya untuk kanal Threads | sama dengan kunci umumnya; dihitung hanya dari post Threads, dengan aturan satu platform: n ≥3 post Threads menggantikan "dua platform" |
| `maks_post_per_hari` | 3 | 1-3 | `/belajar` lewat aturan rem di `auto-post/references/mesin.md`; Aul |
| `jam_tayang` | `07:00,12:00,17:00` | 1-3 jam, jarak antar jam ≥4,5 jam, antara 05:00 dan 21:00 WIB | `/belajar` hanya dengan tingkat `indikasi` dari ≥4 post per slot; Aul |
| `min_skor` | 45 | 45-80 (tidak pernah di bawah 45) | `/belajar` boleh menaikkan bila ≥10 post auto-post menunjukkan skor di bawah ambang baru selalu `rendah`; Aul |
| `bobot_jenis:<jenis>` | 0 | -10 sampai +10 | `/belajar` dari `indikasi`/`terbukti` |
| `bobot_cetakan:<A-E>` | 0 | -10 sampai +10 | `/belajar` dari `indikasi`/`terbukti` |
| `hindari_klaster:<klaster>` | - | Berlaku sampai ≤21 hari dari hari ditulis | `/belajar`, termasuk dari tingkat `awal` (lihat aturan) |
| `hook_menang:<ID>` | - | Teks hook yang tayang, rasio ≥3 di platform mana pun | `/belajar` |
| `ikuti:<ID>` | - | Video terobosan yang sedang diikuti (`remotion/scripts/terobosan.mjs` keluar `TEROBOSAN`); Nilai = `<platform> <views> rasio <x>`; Berlaku sampai = 3 hari dari deteksi pertama, ditetapkan sekali dan tidak diperpanjang | `/belajar` dan `/auto-post` (langkah 0b); paling banyak 2 baris aktif |
| `slot_besar` | `12:00` | Salah satu jam di `jam_tayang`, atau `tidak` | `/belajar` hanya dengan `indikasi` dari ≥6 post slot besar; Aul |

Jenis (`cara-bikin`, `penjelasan-seri`, `penjelasan-lepas`, `tips`, `berita`, `risiko`, `persona`) dan klaster (`alat/tugas`, huruf kecil, contoh `claude/video-animasi`) ditulis di Alasan Skor tab Talking Head oleh `/ide-konten` (`naskah/references/skor-ide.md`).

## Aturan menulis
- Satu baris per kunci; perbarui, jangan menambah baris kembar. Baris `hindari_klaster` dan `ikuti` yang sudah lewat tanggal dihapus dari tab (oleh `/belajar`, atau `/auto-post` saat membaca) (bukan ditandai), karena tab ini harus tetap pendek.
- **Tingkat `awal` hanya boleh menulis `hindari_klaster`**, dan hanya bila dua reel terakhir klaster itu sama-sama di bawah 0,5x median acuan Instagram pada umur 48 jam. Berlaku 7 hari. Bobot dan jam butuh `indikasi` atau `terbukti` dari post umur ≥3 hari.
- Bobot dihitung dari median rasio kelompok dibanding median semua post 30 hari terakhir: rasio kelompok ≥2x → +10; 1,3-2x → +5; 0,67-1,3x → 0; 0,4-0,67x → -5; <0,4x → -10. Minimal n=3 per kelompok. Sejak 16 Des 2026 (kanal utama Reels) bobot dihitung dari **Instagram Reels saja**; TikTok dilaporkan sebagai pembanding dan tidak mengubah bobot.
- `hook_menang` paling banyak 8 baris; yang terlama dibuang lebih dulu.
- Setiap perubahan ditulis juga di laporan `/belajar` dalam satu baris: kunci, nilai lama → baru, dasar.

## Cara membaca (dipakai `/auto-post`, `/ide-konten`, `/hook`)
- Baca seluruh tab sekali di awal putaran. Abaikan baris yang lewat Berlaku sampai atau nilainya di luar batas.
- Tab tidak ada atau kosong: pakai bawaan di tabel ini.
- Arah adalah kecenderungan untuk memilih dan mengurutkan. Arah tidak pernah membuka gerbang yang ditutup skill (sepuluh detik, fakta, jenis berita, unggah ulang).
