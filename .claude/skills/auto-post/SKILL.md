---
name: auto-post
description: Mesin konten Aulia Rahman, satu putaran = satu video Reels/TikTok dari ide sampai terjadwal di Instagram dan TikTok lewat Buffer, tanpa checkpoint manusia. Dirancang untuk jalan terjadwal sampai 3x sehari (slot default 07.00, 12.00, 17.00 WIB) bersama /belajar 1x sehari. Memilih hanya topik berjenis cara bikin/pakai yang permintaannya sudah terbukti di Indonesia, membaca arah terbaru dari tab Arah, menulis naskah lewat naskah dan challenge, membuat video kanvas lewat video-karakter, lalu menjadwalkan ke slot kosong. Gunakan ketika pengguna meminta /auto-post, auto post, posting otomatis, atau satu video dari ide sampai tayang. Tidak untuk tutorial rekam layar Aul dan tidak untuk mengedit atau menghapus post lama.
---

# Auto post (mesin konten)

Pengguna menyetujui alur ini: ide → naskah → video → **tayang** di Instagram dan TikTok, sampai 3 video per hari (Aulia, 16 Des 2026: "/auto-post 3x sehari dan /belajar 1x sehari"). Tayang tidak bisa ditarik kembali oleh skill, jadi semua kehati-hatian ada di **gerbang**. Gerbang gagal berarti putaran ini tidak menayangkan apa pun, bukan menurunkan standar.

Baca dulu: [mesin.md](references/mesin.md) (loop harian, slot, kuota, kunci baris, kolom Mesin, tab Log, tabel keputusan tanpa manusia) dan [cetakan.md](references/cetakan.md) (lima cetakan yang tembus di niche ini). Dasar: `dates/2026-12-16/mesin-konten.md`, `dates/2026-12-15/riset-retensi-10-detik.md`, `dates/2026-12-15/riset-hisvill-semua-reels.md`, `dates/2026-12-14/riset-10k.md`.

**Batas jujur.** Tidak ada pipeline yang menjamin ratusan ribu views. Skill ini hanya memproduksi topik yang permintaannya sudah terlihat di Indonesia, dengan sepuluh detik pertama yang lolos gerbang, lalu mengukur hasilnya lewat `/belajar`. Jangan menulis "pasti viral" di laporan. Tahap sukses yang diukur ada di `mesin.md`.

Pemakaian: `/auto-post [TH-xxx] [--dry] [--sekarang]`
- `TH-xxx`: pakai ide itu, lewati pemilihan. Semua gerbang, kuota, dan jeda tetap berlaku.
- `--dry`: jalankan sampai `video.mp4` final dan caption, berhenti sebelum unggah ke Buffer. Kunci dilepas di akhir; Log mencatat `dry`.
- `--sekarang`: boleh memakai slot besok (`slot-tayang.mjs --besok`). Hanya bila Aul memintanya di pesannya sendiri untuk putaran ini; run terjadwal tidak pernah memakainya.
- Label AI selalu dipasang (aturan `CLAUDE.md` sejak 16 Des 2026); tidak ada argumen untuk mematikannya di run terjadwal. Lihat "Label AI dan suara".
- Tidak ada argumen untuk menurunkan ambang. Ambang hanya bisa naik lewat tab `Arah`.

## 0. Slot dulu, baru prasyarat mahal
1. Repo: klon `main` terbaru (`git fetch && git status`); jangan memakai branch sesi lama sebagai dasar.
2. Buffer (ToolSearch "buffer"): `get_account` (catat `currentTime` beserta zonanya), `list_channels`: tepat **satu** kanal Instagram dan **satu** TikTok; lebih atau kurang berarti berhenti. `list_posts` dua kanal itu dengan `dueAt` dari 24 jam lalu sampai 48 jam ke depan, status `scheduled`, `sending`, `sent`; simpan keluarannya ke file.
3. Tab `Arah` (`belajar/references/tab-arah.md`): baca semua baris yang masih berlaku (`maks_post_per_hari`, `jam_tayang`, `min_skor`, `bobot_jenis:*`, `bobot_cetakan:*`, `hindari_klaster:*`, `hook_menang:*`). Tidak ada: pakai bawaan dan tulis "Arah belum ada" di laporan.
4. Slot: `node remotion/scripts/slot-tayang.mjs --posts <file> --sekarang <currentTime> --kanal <idIG>,<idTikTok> --jam <jam_tayang> --maks <maks_post_per_hari>`.
   - `SLOT <ISO>`: lanjut; waktu itu jadi `dueAt`.
   - `LEWATI ...` (exit 2): kuota hari ini penuh atau slot tersisa bentrok jeda 4,5 jam. Tulis satu baris di tab `Log`, laporan satu paragraf, selesai. Hasil normal.
   - `GAGAL ...` (exit 3): berkas atau argumen salah. Perbaiki sekali (tarik ulang `list_posts`); masih gagal berarti berhenti dan lapor. Jangan pernah lanjut tanpa slot.
5. Baru sesudah slot ada: Google Sheets (ToolSearch "google sheets"; skill `google-workspace` bila tersedia, aturan tulis sheet di `naskah/references/tab-talking-head.md`), instan.ai, ElevenLabs (`ELEVENLABS_API_KEY`, `.claude/skills/video-faceless/scripts/tts.sh`, suara Reza `2KPPJrKH5OCdxifqqdZe`, `TEMPO` bawaan skrip; tes satu kalimat, HTTP bukan 200 berarti berhenti), `ffmpeg`, `ffprobe`, `node`, `pnpm`, dependensi `remotion/`, Chromium, ruang disk ±4 GB. Laporkan semua yang kurang sekaligus.

## 1. Pilih ide (gerbang ide)
1. Baca tab Talking Head (jangan baca arsip penuh; `arsip/references/baca-arsip-hemat.md`), 30 baris terakhir tab Performa (ID, Platform, Tayang, Views, Tingkat, Klaster), dan tab `Log` hari ini.
2. **Baris lama tanpa penanda** `Jenis:`/`Klaster:`/`Cetakan:` di Alasan Skor (semua baris sebelum 16 Des 2026): nilai dulu **10 teratas menurut Skor Total** yang Format `ucap` dan Produksi `cepat` saja. Isi penanda dari Topik, Sudut Aul, dan Alasan, lalu tambahkan di ujung Alasan Skor (menambah penanda bukan mengubah skor). Bukti permintaan yang belum jelas dicek dengan paling banyak 3 pencarian instan.ai per putaran.
3. **Isi ulang bank bila tipis.** Bila kurang dari 3 baris yang lolos butir 4, jalankan `ide-konten --buru` (maksimal 8 ide, maksimal 14 kata kunci) **paling banyak sekali sehari**: tab `Log` hari ini sudah mencatat `buru: ya` berarti jangan berburu lagi, walaupun perburuan tadi tidak menghasilkan baris. Bank tetap tipis: pilih dari yang ada; nol kandidat berarti slot ini kosong, catat di Log, lapor.
4. Kandidat harus memenuhi **semua**:
   - Status `usulan`, atau `dipilih` yang tidak dikunci (kunci = kolom `Mesin` berisi `kunci <waktu WIB>` kurang dari 12 jam lalu).
   - Format `ucap`, Produksi `cepat`. Ide yang butuh rekam layar Aul dicatat di laporan sebagai "menunggu rekaman".
   - **Bisa dibuktikan dari sesi ini.** Setiap klaim kemampuan dan harga bisa diverifikasi dari halaman resmi yang bisa dibuka (harga, bantuan, dokumentasi), dan hasil yang akan diperlihatkan bisa dibuat di sesi ini dengan alat yang disebut. Klaim yang hanya bisa dibuktikan dengan masuk ke akun ChatGPT, Gemini, atau paket gratis Claude milik Aul tidak memenuhi syarat; ide itu dicatat "menunggu Aul". Hasil yang dibuat dengan Claude berbayar di sesi ini tidak membuktikan klaim "Claude gratis".
   - **Jenis isi** `cara-bikin` atau `penjelasan-seri`. Berita, fitur baru, ketentuan, insiden, dan peringatan tanpa langkah tidak dipilih (median 207 views IG, n=13).
   - **Permintaan terbukti**, salah satu dari tiga, dengan link yang tercatat di Alasan Skor atau Kenapa bisa viral: (a) video TikTok **berbahasa Indonesia** yang relevan, ≥100 rb views dalam 90 hari (`serupa <views> ID`); (b) post Aulia sendiri di klaster yang sama dengan rasio ≥3; (c) reel @hisvill ≥40 rb di topik yang sama. Video berbahasa Inggris tidak dihitung. Ini syarat inti untuk target ratusan ribu.
   - **Klaster** tidak tayang atau terjadwal dalam 7 hari (cek kolom `Mesin` baris `posting` dan post Buffer yang dibaca di langkah 0), tidak ada di `hindari_klaster` yang berlaku. Post lain di hari yang sama harus berbeda cetakan **atau** alat utama.
   - Bukan unggah ulang: naskah, video, atau isi yang sama dengan hook lain tidak tayang dalam 14 hari (TH-210: unggahan ulang 13 menit kemudian 132 views, versi pertama 432).
   - Padahal tanpa `(belum diverifikasi)`; bila bagian arc dan Episode > 1, episode sebelumnya sudah `posting`.
   - Logo seri `assets/<seri>.svg` dan `assets/<seri>-white.svg` ada (16 Des 2026: `katanya-nyatanya-white.svg` belum ada, jadi seri itu dilewati sampai filenya ditambahkan).
5. **Nilai akhir = Skor Total (W) + `bobot_jenis` + `bobot_cetakan` dari Arah.** Urutkan menurun; seri: views bukti permintaan tertinggi, lalu Kesegaran, lalu ID lebih kecil.
6. Nilai akhir teratas < `min_skor` (bawaan 45, tidak pernah di bawah 45): slot kosong, laporkan tiga teratas. Catatan: `skor-ide.md` menyebut skor "tidak menggugurkan" karena belum terkalibrasi; khusus mesin, skor tetap gerbang keras atas perintah Aul di routine ("Pakai ambang skor default (45). Jangan menurunkannya."). Gerbang utamanya tetap bukti permintaan di butir 4.
7. **Kunci baris:** baca ulang baris, tulis Status `dipilih` dan kolom `Mesin` = `kunci <YYYY-MM-DD HH:MM WIB> slot <HH:MM>`. Simpan dua kandidat berikutnya sebagai cadangan.

## 2. Naskah (gerbang fakta, brand, dan sepuluh detik)
Jalankan `naskah` mode naskah penuh dalam **mode otomatis** (bagian "Mode otomatis" di skill itu). Tanpa jalan pintas.
**Lolos** hanya bila semua ini benar:
- Verdict subagent `challenge` tahap cek: lolos (dibaca dari keluaran subagent, bukan dari Status yang ditulis sendiri).
- Verdict subagent review brand (`naskah` tahap 4b): "Sudah selaras", paling banyak satu putaran perbaikan dan review ulang.
- `node remotion/scripts/cek-awal.mjs --naskah - --otomatis --durasi <rentang cetakan, mis. 40-60>` exit 0. Skrip ini juga menggagalkan `[ISI: ...]`/`[REKAM: ...]` yang tersisa, kalimat "Saya Aulia" lisan, dan perkiraan durasi di luar rentang cetakan ±10%, sebelum suara dibuat.
- Skor dinilai ulang dari hook dan naskah final (mode otomatis di `skor-ide.md`: skor Hook = Hook tahap ide dinilai ulang dari hook final) ditambah bobot Arah masih ≥ `min_skor`.
**Gagal**: satu putaran perbaikan. Masih gagal: alasan di kolom `Mesin`, Status kembali `usulan`, kunci dihapus, pindah ke cadangan. Maksimal 3 kandidat per putaran; habis berarti slot kosong, catat di Log, lapor.
Run 15 Des 2026 menurunkan skor TH-194 dari 53 ke 41 setelah hook diganti, tetap merender, lalu berhenti dengan pertanyaan. Daftar Lolos di atas mencegah itu.

## 3. Video
Ikuti `video-karakter` gaya `kanvas`, bagian "Mode otomatis". Isi dan klaim naskah tidak berubah.
- Suara: `bash .claude/skills/video-faceless/scripts/tts.sh tts/final.txt tts/final` lalu `python3 .claude/skills/video-faceless/scripts/words.py tts/final.align.json tts/words.json` (dari folder video, sesuaikan path relatif). Cek: jumlah kata `words.json` sama dengan `tts/final.txt` (bukan naskah sheet; angka ditulis sebagai kata di `final.txt`), durasi masuk rentang cetakan.
- `storyboard.json` wajib memuat `payoff` dan `langkahPertama` (kalimat `Langkah pertama:` dari naskah, kata per kata); `pnpm cek` menolak payoff yang tidak cocok dengan kalimat itu.
- **Frame 0 memperlihatkan hasil atau bukti** (hasil jadi dari putaran ini, kartu harga resmi, butir pertama daftar, atau layar asli), plus kalimat hook utuh.
- Wajib exit 0: `pnpm cek ../dates/<tgl>/<slug>` dan `pnpm density ../dates/<tgl>/<slug>`. Render hanya lewat `pnpm render` (yang menjalankan `pnpm cek` lebih dulu); memanggil `remotion render` langsung atau `--paksa` **dilarang**.
- Stills `f0`, `0.5`, 35%, 65% dilihat sebelum render.
- **Tidak mengubah kode** (`remotion/src`, `remotion/scripts`, `.claude/skills`, `CLAUDE.md`). Ilustrasi yang belum ada diganti elemen yang sudah ada. Run 14-15 Des menambah ilustrasi di `remotion/src` pada branch sesi yang tidak pernah masuk `main`, sehingga storyboard itu tidak bisa dirender ulang.

Cek akhir `out/video.mp4` (gagal berarti berhenti, catat di Log, lapor):
- `ffprobe`: 1080x1920, durasi dalam rentang cetakan (±10%), ada audio. >100 MB: `ffmpeg -c:v libx264 -preset medium -b:v 7M -maxrate 9M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`, cek ulang (render 15 Des 104,8 MB → 59,5 MB).
- `volumedetect` mean di atas -40 dB.
- Frame 0, detik 0,5, dan tengah dilihat: hook utuh, hasil atau bukti terlihat, tidak tertutup UI Reels/TikTok (sepertiga bawah, tepi kanan).

## 4. Caption
Dari tab Naskah (Caption, Hook cadangan), lalu sesuaikan:
- Baris pertama = kata yang dicari orang: nama alat + kegiatan + "gratis"/angka bila benar.
- Saya/Anda, tanpa em dash, `#RumitJadiJelas` + hashtag seri, maksimal 5 hashtag.
- Barang bawa pulang lengkap dan bernomor. Belum ada dan tidak bisa diambil dari naskah: berhenti.
- Baris "Suara pada video ini dibuat dengan AI." wajib ada selama suara bukan rekaman atau klon suara Aul.
- Penutup: dua pilihan episode berikutnya (A atau B), bukan pertanyaan terbuka (PL-006).
- Judul TikTok: hook, ±90 karakter.
- **Klaim baru di caption** (angka, harga, batas, langkah yang tidak ada di naskah) dicek ulang lewat `challenge` tahap cek sebelum dipakai; gagal berarti klaim itu dibuang dari caption.

## 5. Posting (satu kali, tanpa ulang buta)
1. **Cek ulang tepat sebelum unggah:** `list_posts` lagi, jalankan ulang `slot-tayang.mjs`. Slot berubah: pakai slot baru. `LEWATI`: jangan unggah; Status kembali `usulan`, kolom `Mesin` mencatat `naskah siap <folder>, slot habis`, catat di Log, lapor. (Run 15 Des menemukan post lain tayang semenit setelah cek pertama.)
2. Video atau caption yang sama sudah `sending`/`sent`/`scheduled` di kanal itu: jangan posting; lapor.
3. `upload_asset` (nama dan ukuran byte persis) lalu PUT berkas dengan `curl` ke URL unggahan yang diberikan (jalur ini dipakai run 15 Des dan berhasil `ready`). `list_assets` sampai `ready`; `failed` boleh diunggah ulang sekali.
4. `create_post` per kanal, `mode: customScheduled`, `dueAt` = slot (zona dari `get_account`), `schedulingType: automatic`, aset sama:
   - Instagram: `metadata.instagram = { type: "reel", shouldShareToFeed: true, isAiGenerated: true }`.
   - TikTok: `metadata.tiktok = { title: <judul>, isAiGenerated: true }`.
   - Sesudah `get_post`, pastikan label tersimpan (`isAiGenerated` true di metadata yang dikembalikan). Bila label tidak tersimpan, jangan mengedit atau menghapus post; tulis di baris pertama laporan dan di Log supaya Aul bisa memperbaikinya sebelum jam tayang.
5. `get_post` tiap post sampai `scheduled` (selang 30 detik, maksimal ±5 menit). `error`: baca pesannya; buat ulang hanya bila kanal itu tidak punya post `scheduled`/`sending`/`sent` dari video ini, maksimal sekali. Jangan pernah mengedit atau menghapus post lain.
6. Satu platform sukses dan satu gagal: laporkan apa adanya.

## 6. Catat dan lapor
- Talking Head (baca ulang sebelum menulis): Status `posting` bila minimal satu post `scheduled`/`sent`. Kolom `Mesin` diganti `tayang <dueAt WIB> buffer ig:<postId> tt:<postId> | langkah <detik> dtk | cetakan <A-E> | bukti <views> | <folder>`; `/belajar` mencocokkan post dan mengelompokkan hasil lewat kolom ini. Angka skor tidak diubah.
- Tab `Log`: satu baris per putaran apa pun hasilnya (format di `mesin.md`).
- Git: commit hanya `dates/<tgl>/<slug>/` (tanpa `out/`) ke branch sesi, push. Jangan ke `main`, jangan berkas lain.
- Laporan (ringkas, Bahasa Indonesia): ID, topik, klaster, cetakan, nilai akhir (Skor Total + bobot Arah), bukti permintaan (views + link), durasi, detik langkah pertama, slot, ID post per platform dan statusnya, label AI terpasang atau tidak, kandidat gugur dan alasannya, ide "menunggu rekaman" atau "menunggu Aul", folder video.

## Label AI dan suara
- **Label AI dipasang di setiap post** (`isAiGenerated: true` di Instagram dan TikTok). Aulia, 16 Des 2026: "its fine pakai label AI". Alasannya kebijakan Meta 2 Des 2026: audio realistis buatan AI yang wajib berlabel tetapi tidak dilabeli bisa membuat post tidak direkomendasikan ke non-follower, dan risikonya berlipat pada 3 post sehari (`dates/2026-12-14/label-ai-instagram/`).
- Suara Reza adalah suara stok, bukan suara Aul. Selama itu, naskah mode otomatis **tidak** mengucapkan "Saya Aulia." (penonton akan mengira itu suara Aul); nama Aulia tampil sebagai teks di layar pada detik 3-6, dan caption memuat baris suara AI.

## Tanpa manusia: jangan bertanya
Run terjadwal tidak punya orang yang menjawab. Pertanyaan di akhir run berarti slot kosong dan sesi menggantung (run 15 Des berhenti dengan pertanyaan setelah 17 menit dan ±US$10). Semua keputusan ikut tabel di `mesin.md`. Laporan boleh berisi saran untuk Aul, tetapi tidak menunggu jawaban.

## Batas keras
- Satu video per putaran; tidak ada loop atau antrean.
- Jangan posting bila ada gerbang yang gagal, klaim yang tidak terverifikasi, atau cek video yang gagal. Tidak ada pengecualian "sudah terlanjur render".
- Jangan mengarang pengalaman, hasil tes, angka, atau hasil yang tidak benar-benar dibuat (`aulia-brand`).
- Jangan menghapus berkas, mengedit post lama, atau membuat routine dari dalam skill.
