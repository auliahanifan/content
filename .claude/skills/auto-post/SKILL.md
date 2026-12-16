---
name: auto-post
description: Mesin konten Aulia Rahman, satu putaran = satu post dari ide sampai terjadwal lewat Buffer. Kanal utama sejak 16 Des 2026 adalah Instagram Reels @auliarahmanhf (video kanvas, suara AI bawaan, label AI); video yang sama ikut ke TikTok bila Arah ikut_tiktok = ya. Utas Threads (references/threads.md) hanya bila tab Arah berisi kanal_utama = threads. Semua kanal berjalan tanpa checkpoint manusia. Dirancang untuk jalan terjadwal sampai 3x sehari (slot default 07.00, 12.00, 17.00 WIB) bersama /belajar 1x sehari. Memilih hanya topik berjenis cara bikin/pakai yang permintaannya sudah terbukti di Indonesia, membaca arah terbaru dari tab Arah, menulis utas (Threads) atau naskah dan video kanvas (video), semuanya lewat challenge dan review brand, lalu menjadwalkan ke slot kosong. Gunakan ketika pengguna meminta /auto-post, auto post, posting otomatis, atau satu video dari ide sampai tayang. Tidak untuk tutorial rekam layar Aul dan tidak untuk mengedit atau menghapus post lama.
---

# Auto post (mesin konten)

Pengguna menyetujui alur ini: ide → naskah → video → **tayang** di Instagram dan TikTok, sampai 3 video per hari (Aulia, 16 Des 2026: "/auto-post 3x sehari dan /belajar 1x sehari"). Tayang tidak bisa ditarik kembali oleh skill, jadi semua kehati-hatian ada di **gerbang**. Gerbang gagal berarti putaran ini tidak menayangkan apa pun, bukan menurunkan standar.

**Tujuan Aulia (16 Des 2026): "namaku viral".** Views saja tidak cukup; setiap video harus membawa aset nama yang sama (`aulia-brand/references/aset-pembeda.md`) supaya penonton ingat dan mencari Aulia Rahman.

**Kanal utama: Instagram Reels** (Aulia, 16 Des 2026: fokus ke IG Reels; sempat tertulis Threads karena salah tangkap, lalu dikoreksi Aulia). Baca kunci `kanal_utama` di tab `Arah` (bawaan `reels`, hanya Aul yang mengubah).
- `reels` (bawaan): ikuti langkah di bawah. **Angka Instagram Reels yang menentukan**: acuan median, bobot Arah, bukti permintaan (b), deteksi terobosan, dan tahap sukses dihitung dari Reels. TikTok hanya menerima video yang sama bila `ikut_tiktok` = `ya` (bawaan `ya`, karena tidak menambah biaya produksi); angkanya dicatat tetapi tidak mengubah keputusan. Suara stok adalah bawaan; klon Aulia opsional (`SUARA_KLON=aktif`). Label AI tetap di setiap post.
- `threads`: ikuti [threads.md](references/threads.md) sebagai pengganti langkah video. Tidak jalan kecuali Aul menulisnya di Arah.

Baca dulu: [mesin.md](references/mesin.md) (loop harian, slot, kuota, kunci baris, kolom Mesin, tab Log, tabel keputusan tanpa manusia) dan [cetakan.md](references/cetakan.md) (lima cetakan yang tembus di niche ini). Dasar: `dates/2026-12-16/mesin-konten.md`, `dates/2026-12-15/riset-retensi-10-detik.md`, `dates/2026-12-15/riset-hisvill-semua-reels.md`, `dates/2026-12-14/riset-10k.md`.

**Arah views (Aulia setuju 16 Des 2026).** Bintang utara: 100 juta views per video. Mesin **tidak** dinilai dengan angka itu; mesin dinilai per tahap di `mesin.md` (median 5 rb, satu video 100 rb dalam 30 hari, satu video 1 juta). Untuk mengejar ekor kanan, bukan rata-rata, mesin melakukan tiga hal: (1) **mengikuti terobosan**: video yang meledak dibanding baseline akunnya sendiri langsung disusul sekuel, remix, atau jawaban komentar teratas dalam 72 jam (langkah 0b dan "Mode ikuti"); (2) **slot besar**: satu slot per hari memakai topik yang permintaannya terbukti ≥1 juta views di Indonesia; (3) **tembakan lebih banyak di tempat yang sama**: video yang sama juga tayang sebagai YouTube Shorts bila kanalnya terhubung di Buffer.

**Batas jujur.** Tidak ada pipeline yang menjamin ratusan ribu views. Skill ini hanya memproduksi topik yang permintaannya sudah terlihat di Indonesia, dengan sepuluh detik pertama yang lolos gerbang, lalu mengukur hasilnya lewat `/belajar`. Jangan menulis "pasti viral" di laporan. Tahap sukses yang diukur ada di `mesin.md`.

Pemakaian: `/auto-post [TH-xxx] [--dry] [--sekarang]`
- `TH-xxx`: pakai ide itu, lewati pemilihan. Semua gerbang, kuota, dan jeda tetap berlaku.
- `--dry`: jalankan sampai `video.mp4` final dan caption, berhenti sebelum unggah ke Buffer. Kunci dilepas di akhir; Log mencatat `dry`.
- `--sekarang`: boleh memakai slot besok (`slot-tayang.mjs --besok`). Hanya bila Aul memintanya di pesannya sendiri untuk putaran ini; run terjadwal tidak pernah memakainya.
- Label AI selalu dipasang (aturan `CLAUDE.md` sejak 16 Des 2026); tidak ada argumen untuk mematikannya di run terjadwal. Lihat "Label AI dan suara".
- Tidak ada argumen untuk menurunkan ambang. Ambang hanya bisa naik lewat tab `Arah`.

## 0. Slot dulu, baru prasyarat mahal
1. Repo: klon `main` terbaru (`git fetch && git status`); jangan memakai branch sesi lama sebagai dasar.
2. Buffer (ToolSearch "buffer"): `get_account` (catat `currentTime` beserta zonanya), `list_channels`: tepat **satu** kanal Instagram (wajib) dan, bila `ikut_tiktok` = `ya`, tepat satu TikTok; Instagram tidak ada atau lebih dari satu berarti berhenti; masalah di TikTok saja berarti putaran ini hanya ke Instagram, disebut di laporan. Kanal `youtube`: nol berarti tanpa Shorts (sebut "YouTube belum terhubung" di laporan); tepat satu berarti ikut dijadwalkan sebagai Shorts, tetapi **tidak** ikut menentukan slot (langkah 4); lebih dari satu berarti YouTube dilewati dan disebut di laporan. `list_posts` kanal-kanal itu dengan `dueAt` dari 24 jam lalu sampai 48 jam ke depan, status `scheduled`, `sending`, `sent`; simpan keluarannya ke file.
3. Tab `Arah` (`belajar/references/tab-arah.md`): baca semua baris yang masih berlaku (`maks_post_per_hari`, `jam_tayang`, `min_skor`, `bobot_jenis:*`, `bobot_cetakan:*`, `hindari_klaster:*`, `hook_menang:*`). Tidak ada: pakai bawaan dan tulis "Arah belum ada" di laporan.
4. Slot: `node remotion/scripts/slot-tayang.mjs --posts <file> --sekarang <currentTime> --kanal <idIG>[,<idTikTok> bila ikut_tiktok] --jam <jam_tayang> --maks <maks_post_per_hari>`.
   - `SLOT <ISO>`: lanjut; waktu itu jadi `dueAt`. Bila ada kanal YouTube, cek terpisah `slot-tayang.mjs --posts <file> --sekarang <currentTime> --kanal <idYouTube> --jam <HH:MM slot itu> --maks <maks_post_per_hari> --boleh-kosong`: `SLOT` di waktu yang sama berarti YouTube ikut; selain itu YouTube saja yang dilewati putaran ini, IG dan TikTok tetap jalan.
   - `LEWATI ...` (exit 2): kuota hari ini penuh atau slot tersisa bentrok jeda 4,5 jam. Tulis satu baris di tab `Log`, laporan satu paragraf, selesai. Hasil normal.
   - `GAGAL ...` (exit 3): berkas atau argumen salah. Perbaiki sekali (tarik ulang `list_posts`); masih gagal berarti berhenti dan lapor. Jangan pernah lanjut tanpa slot.
5. Baru sesudah slot ada: Google Sheets (ToolSearch "google sheets"; skill `google-workspace` bila tersedia, aturan tulis sheet di `naskah/references/tab-talking-head.md`), instan.ai, ElevenLabs (`ELEVENLABS_API_KEY`, `.claude/skills/video-faceless/scripts/tts.sh`, `TEMPO` bawaan skrip). **Kunci suara** (hanya kanal video; Aulia, 16 Des 2026: "its fine kok ga harus suara saya", jadi suara stok adalah bawaan dan klon opsional): bila `SUARA_KLON=aktif` (diset Aul sendiri di environment routine; `ELEVENLABS_AULIA_RAHMAN_VOICEID` saja tidak cukup karena variabel itu bisa tertinggal dari masa langganan lama), **setiap** putaran memakai **suara Aulia**: tes satu kalimat dengan `ELEVENLABS_VOICE_ID=$ELEVENLABS_AULIA_RAHMAN_VOICEID`; HTTP bukan 200 berarti slot ini kosong (catat `suara klon gagal` di Log, lapor), **tanpa** turun ke suara stok, supaya akun tidak berganti-ganti suara dan suara stok tidak pernah memakai naskah bernama. Tiga baris Log `suara klon gagal` berturut-turut: baris pertama laporan berbunyi "Klon suara gagal 3 kali berturut-turut; semua slot kosong sampai Aul memperbaiki langganan atau mengosongkan SUARA_KLON". Bila `SUARA_KLON` bukan `aktif`, semua putaran memakai **suara stok** Reza `2KPPJrKH5OCdxifqqdZe` (tes dengan `ELEVENLABS_VOICE_ID=2KPPJrKH5OCdxifqqdZe`); HTTP bukan 200 berarti berhenti. Simpan `SUARA=aulia|stok` dan `VOICE_ID` untuk langkah 2, 3, dan laporan, dan `export MESIN=1` untuk seluruh putaran (`pnpm cek` lalu mewajibkan cek suara dan aset nama), `ffmpeg`, `ffprobe`, `node`, `pnpm`, dependensi `remotion/`, Chromium, ruang disk ±4 GB. Laporkan semua yang kurang sekaligus.

### 0b. Cek terobosan (sesudah slot ada)
1. Baca baris `ikuti:<ID>` yang masih berlaku di tab `Arah` (ditulis `/belajar` 04.30 atau putaran sebelumnya).
2. Putaran 10.30 dan 15.30 saja, dan hanya bila saldo instan.ai ≥20 (`v1/account/credit-balance`; cadangan khusus deteksi terobosan, lihat aturan saldo di `mesin.md`): tarik reel terbaru Aulia (`v1/instagram/user/reels` handle `auliarahmanhf` dengan `trim: true`, 1 kredit; tambah `v3/tiktok/profile/videos` hanya bila saldo ≥33), simpan ke file, lalu `node remotion/scripts/terobosan.mjs --sekarang <currentTime> --median-ig <median 15 reel terakhir di Performa> [--median-tiktok <median 15 post TikTok terakhir>] <file IG> [<file TikTok>]`. Mode ikuti dipicu oleh terobosan Instagram; terobosan TikTok saja hanya dicatat di laporan.
   - `TEROBOSAN <platform> <id> ...` (exit 0): cocokkan video itu ke baris Talking Head lewat link di tab Performa (aweme_id TikTok atau kode reel Instagram ada di link) atau lewat `get_post` Buffer (`externalLink`) post yang tercatat di kolom `Mesin`. Tidak cocok dengan baris mana pun (mis. post manual Aul): ID-nya `<platform>-<id video>`, dan `ide-konten --ikuti` bekerja dari caption video itu. Lebih dari satu: ambil rasio tertinggi.
   - Tulis `ikuti:<ID>` di Arah hanya bila belum ada; **Berlaku sampai ditetapkan sekali** (tanggal deteksi pertama +3 hari) dan tidak diperpanjang saat terdeteksi lagi. Bila video terobosan sendiri adalah susulan (kolom `Mesin`-nya memuat `ikuti <ID induk>`), jangan buat baris baru: ia memakai ID dan jatah susulan induknya.
   - `TIDAK ADA` (exit 2) atau `NAIK`: lanjut normal. `GAGAL` (exit 3): lanjut normal, catat di Log.
3. Ada `ikuti:<ID>` yang berlaku, ID itu baru punya <3 susulan yang `tayang` (hitung baris Talking Head yang kolom `Mesin`-nya diawali `tayang` dan memuat `ikuti <ID>`), dan hari ini belum ada susulan `tayang` untuk ID mana pun: putaran ini memakai **Mode ikuti** di langkah 1.

## 1. Pilih ide (gerbang ide)

**Mode ikuti (terobosan, sejak 16 Des 2026).** Algoritme sedang memberi jangkauan pada topik dan bentuk itu; susulan cepat menangkap penonton yang sama sebelum perhatian pindah. Kandidat diambil dulu dari baris `usulan` yang Arc atau Klasternya sama dengan video terobosan; bila kurang dari 2, jalankan `ide-konten --ikuti <ID>` (paling banyak 3 ide: sekuel "bagian 2" yang menjawab langkah berikutnya, remix pola hook dan cetakan yang sama pada alat atau tugas saudara, dan jawaban atas permintaan komentar teratas video itu). Aturan khusus:
- Bukti permintaan (b) terpenuhi oleh video terobosan itu sendiri (rasio ≥3), **hanya** untuk sekuel dan jawaban komentar di klaster yang sama. Remix pada alat atau tugas saudara (klaster lain) butuh bukti (a) atau (c) sendiri. Gerbang lain tetap: bisa dibuktikan dari sesi ini, jenis isi, fakta, brand, sepuluh detik, `min_skor`, dan larangan unggah ulang 14 hari (susulan harus naskah baru, bukan versi lain dari video yang sama).
- Dikecualikan dari cooldown klaster 7 hari dan dari aturan episode berurutan (susulan punya Arc sendiri `ikuti-<ID>`), hanya untuk susulan ini. Aturan "beda cetakan atau alat utama dari post lain di hari yang sama" tetap berlaku.
- Hook pola 3 ("Kemarin kita bahas...") tidak dipakai untuk susulan; rujukan ke bagian sebelumnya datang sesudah langkah pertama.
- Kandidat Mode ikuti yang lolos ambang didahulukan di atas semua kandidat biasa. Tidak ada yang lolos: lanjut pemilihan biasa.
- Kolom `Mesin` susulan memuat `ikuti <ID>` di format kunci dan tayang (butir 7 dan langkah 6). Paling banyak 3 susulan per terobosan, paling banyak 1 susulan per hari untuk semua terobosan.

**Slot besar.** Bila slot putaran ini sama dengan `slot_besar` di Arah (bawaan `12:00`) dan tidak ada Mode ikuti: kandidat wajib punya bukti (a) dengan video Indonesia **≥1 juta** views dalam 90 hari (`serupa <views> ID` ≥1.000.000). Topik boleh lebih lebar dari AI untuk kerja, selama masih AI atau teknologi yang dipakai orang Indonesia sehari-hari (HP, aplikasi, penipuan berbasis AI, AI untuk pelajar dan orang tua), tetap cara bikin atau penjelasan seri, dan review brand "Sudah selaras". Bila bank tidak punya kandidat seperti itu, jalankan `ide-konten --buru --besar` (jatah tersendiri: paling banyak sekali sehari, dicatat `buru: besar` di Log, tunduk pada aturan saldo). Tetap tidak ada: pakai kandidat biasa, jangan mengosongkan slot.
1. Baca tab Talking Head (jangan baca arsip penuh; `arsip/references/baca-arsip-hemat.md`), 30 baris terakhir tab Performa (ID, Platform, Tayang, Views, Tingkat, Klaster), dan tab `Log` hari ini.
2. **Baris lama tanpa penanda** `Jenis:`/`Klaster:`/`Cetakan:` di Alasan Skor (semua baris sebelum 16 Des 2026): nilai dulu **10 teratas menurut Skor Total** yang Format `ucap` dan Produksi `cepat` saja. Isi penanda dari Topik, Sudut Aul, dan Alasan, lalu tambahkan di ujung Alasan Skor (menambah penanda bukan mengubah skor). Bukti permintaan yang belum jelas dicek dengan paling banyak 3 pencarian instan.ai per putaran, hanya bila saldo ≥33.
3. **Isi ulang bank bila tipis.** Bila kurang dari 3 baris yang lolos butir 4, jalankan `ide-konten --buru` (maksimal 8 ide, maksimal 14 kata kunci) **paling banyak sekali sehari** dan hanya bila saldo instan.ai ≥44 (14 kredit perburuan + 30 cadangan): tab `Log` hari ini sudah mencatat `buru: ya` berarti jangan berburu lagi, walaupun perburuan tadi tidak menghasilkan baris. Bank tetap tipis: pilih dari yang ada; nol kandidat berarti slot ini kosong, catat di Log, lapor.
4. Kandidat harus memenuhi **semua**:
   - Status `usulan`, atau `dipilih` yang tidak dikunci (kunci = kolom `Mesin` berisi `kunci <waktu WIB>` kurang dari 12 jam lalu).
   - Format `ucap`, Produksi `cepat`. Ide yang butuh rekam layar Aul dicatat di laporan sebagai "menunggu rekaman".
   - **Bisa dibuktikan dari sesi ini.** Setiap klaim kemampuan dan harga bisa diverifikasi dari halaman resmi yang bisa dibuka (harga, bantuan, dokumentasi), dan hasil yang akan diperlihatkan bisa dibuat di sesi ini dengan alat yang disebut. Klaim yang hanya bisa dibuktikan dengan masuk ke akun ChatGPT, Gemini, atau paket gratis Claude milik Aul tidak memenuhi syarat; ide itu dicatat "menunggu Aul". Hasil yang dibuat dengan Claude berbayar di sesi ini tidak membuktikan klaim "Claude gratis".
   - **Jenis isi** `cara-bikin` atau `penjelasan-seri`. Berita, fitur baru, ketentuan, insiden, dan peringatan tanpa langkah tidak dipilih (median 207 views IG, n=13).
   - **Permintaan terbukti**, salah satu dari tiga, dengan link yang tercatat di Alasan Skor atau Kenapa bisa viral: (a) video TikTok **berbahasa Indonesia** yang relevan, ≥100 rb views dalam 90 hari (`serupa <views> ID`); (b) post Aulia sendiri di klaster yang sama dengan rasio ≥3 (termasuk video terobosan di Mode ikuti); (c) reel @hisvill ≥40 rb di topik yang sama; (d) permintaan nyata di komentar video Aulia sendiri (Sumber `komentar`, kolom Peminta terisi) pada post yang rasionya ≥1,5 (tingkat `baik` atau `tembus`), dan **minimal 3 akun berbeda** meminta hal yang sama, atau (d) dipasangkan dengan salah satu dari (a)-(c). Satu komentar saja membuktikan minat satu orang, bukan permintaan pasar. Video berbahasa Inggris tidak dihitung. Ini syarat inti untuk target ratusan ribu.
   - **Klaster** tidak tayang atau terjadwal dalam 7 hari (cek kolom `Mesin` baris `posting` dan post Buffer yang dibaca di langkah 0), tidak ada di `hindari_klaster` yang berlaku. Post lain di hari yang sama harus berbeda cetakan **atau** alat utama.
   - Bukan unggah ulang: naskah, video, atau isi yang sama dengan hook lain tidak tayang dalam 14 hari (TH-210: unggahan ulang 13 menit kemudian 132 views, versi pertama 432).
   - Padahal tanpa `(belum diverifikasi)`; bila bagian arc dan Episode > 1, episode sebelumnya sudah `posting` (kecuali susulan Mode ikuti).
   - Logo seri `assets/<seri>.svg` dan `assets/<seri>-white.svg` ada (16 Des 2026: `katanya-nyatanya-white.svg` belum ada, jadi seri itu dilewati sampai filenya ditambahkan).
5. **Nilai akhir = Skor Total (W) + `bobot_jenis` + `bobot_cetakan` dari Arah.** Urutkan menurun. **Pemecah seri nama**, hanya di antara kandidat yang nilai akhirnya sudah ≥ `min_skor` dan selisihnya ≤5: dahulukan (1) ide dengan kolom Peminta (pola "permintaan dikabulkan"; di @hisvill mediannya 69,8 rb tetapi hanya 3 video, jadi ini petunjuk, bukan hukum), lalu (2) episode berikutnya dari arc yang sedang berjalan (paparan berulang dalam seri). Pemecah seri tidak pernah menambah nilai dan tidak membuka gerbang di butir 4 atau 6. Masih seri: views bukti permintaan tertinggi, lalu Kesegaran, lalu ID lebih kecil.
6. Nilai akhir teratas < `min_skor` (bawaan 45, tidak pernah di bawah 45): slot kosong, laporkan tiga teratas. Catatan: `skor-ide.md` menyebut skor "tidak menggugurkan" karena belum terkalibrasi; khusus mesin, skor tetap gerbang keras atas perintah Aul di routine ("Pakai ambang skor default (45). Jangan menurunkannya."). Gerbang utamanya tetap bukti permintaan di butir 4.
7. **Kunci baris:** baca ulang baris, tulis Status `dipilih` dan kolom `Mesin` = `kunci <YYYY-MM-DD HH:MM WIB> slot <HH:MM>[ | ikuti <ID>]`. Simpan dua kandidat berikutnya sebagai cadangan.

## 2. Naskah (gerbang fakta, brand, dan sepuluh detik)
Jalankan `naskah` mode naskah penuh dalam **mode otomatis** (bagian "Mode otomatis" di skill itu). Tanpa jalan pintas.
**Lolos** hanya bila semua ini benar:
- Verdict subagent `challenge` tahap cek: lolos (dibaca dari keluaran subagent, bukan dari Status yang ditulis sendiri).
- Verdict subagent review brand (`naskah` tahap 4b): "Sudah selaras", paling banyak satu putaran perbaikan dan review ulang.
- `node remotion/scripts/cek-awal.mjs --naskah - --otomatis --suara <aulia|stok> --durasi <rentang cetakan, mis. 40-60>` exit 0, dengan `--suara $SUARA` dari langkah 0 (tanpa `--suara`, mode otomatis gagal). Skrip ini juga menggagalkan `[ISI: ...]`/`[REKAM: ...]` dan placeholder seperti `[cek harga resmi]` yang tersisa; untuk suara stok: kata "Aulia", "Rahman", "saya", "aku" yang diucapkan (suara stok tidak boleh terdengar sebagai Aulia); untuk suara Aulia: "Saya Aulia Rahman." yang tidak ada setelah kalimat hook di detik 2-7 (kata di dalam kutipan, seperti prompt atau komentar yang dibacakan, tidak dihitung sebagai "saya" narator, tetapi "Aulia"/"Rahman" tetap dilarang untuk suara stok); dan perkiraan durasi di luar rentang cetakan ±10%, sebelum suara dibuat.
- Skor dinilai ulang dari hook dan naskah final (mode otomatis di `skor-ide.md`: skor Hook = Hook tahap ide dinilai ulang dari hook final) ditambah bobot Arah masih ≥ `min_skor`.
**Gagal**: satu putaran perbaikan. Masih gagal: alasan di kolom `Mesin`, Status kembali `usulan`, kunci dihapus, pindah ke cadangan. Maksimal 3 kandidat per putaran; habis berarti slot kosong, catat di Log, lapor.
Run 15 Des 2026 menurunkan skor TH-194 dari 53 ke 41 setelah hook diganti, tetap merender, lalu berhenti dengan pertanyaan. Daftar Lolos di atas mencegah itu.

## 3. Video
Ikuti `video-karakter` gaya `kanvas`, bagian "Mode otomatis". Isi dan klaim naskah tidak berubah.
- Suara: `ELEVENLABS_VOICE_ID=$VOICE_ID bash .claude/skills/video-faceless/scripts/tts.sh tts/final.txt tts/final` (id suara **selalu** ditulis eksplisit; jangan mengandalkan bawaan skrip), lalu `cat tts/final.voice` harus sama dengan `$VOICE_ID`, lalu `python3 .claude/skills/video-faceless/scripts/words.py tts/final.align.json tts/words.json` (dari folder video, sesuaikan path relatif). Cek: jumlah kata `words.json` sama dengan `tts/final.txt` (bukan naskah sheet; angka ditulis sebagai kata di `final.txt`), durasi masuk rentang cetakan.
- `storyboard.json` wajib memuat `"otomatis": true`, `"suara": "<aulia|stok>"`, `payoff`, dan `langkahPertama` (kalimat `Langkah pertama:` dari naskah, kata per kata); `pnpm cek` menolak payoff yang tidak cocok dengan kalimat itu, suara yang tidak cocok dengan `tts/*.voice`, suara stok yang mengucapkan nama atau "saya", dan panel terakhir tanpa kartu profil.
- **Frame 0 memperlihatkan hasil atau bukti** (hasil jadi dari putaran ini, kartu harga resmi, butir pertama daftar, atau layar asli), plus kalimat hook utuh.
- **Aset nama** (`aset-pembeda.md`): Paper Cutout Aulia muncul di hook atau langkah pertama dan di penutup; panel terakhir memuat `ui` `profile` dengan `meta: "@auliarahmanhf"` dan tanpa angka follower/like (angka karangan dilarang, `items` dikosongkan atau berisi label tanpa angka); 1,5 detik terakhir kembali memperlihatkan benda kunci frame 0, supaya tonton ulang menyambung.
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
- Baris suara wajib: "Narasi memakai suara AI, bukan suara Aulia." (suara stok) atau "Suara Aulia pada video ini dibuat dengan AI." (klon suara Aulia).
- Baris terakhir sebelum hashtag: "Aulia Rahman · Rumit jadi jelas" (aset nama di caption).
- Penutup caption: dua pilihan episode berikutnya ("Komen A atau B"), bukan pertanyaan terbuka (PL-006). Video sendiri hanya bilang "Follow buat episode berikutnya"; jangan menjanjikan topik atau hari episode berikutnya, karena run besok bisa memilih ide lain.
- **Privasi peminta:** handle atau nama orang yang berkomentar tidak pernah diucapkan, ditampilkan, atau ditulis di caption oleh run terjadwal. Boleh "Ada yang minta di komentar"; "banyak yang minta" hanya bila Peminta ≥2 akun berbeda.
- Judul TikTok: hook, ±90 karakter. Judul YouTube (bila ada kanal YouTube): hook, ≤100 karakter.
- Susulan Mode ikuti: satu baris "Bagian sebelumnya ada di profil @auliarahmanhf." sebelum baris nama. Di video, rujukan ke bagian sebelumnya hanya satu kalimat **sesudah** langkah pertama.
- **Klaim baru di caption** (angka, harga, batas, langkah yang tidak ada di naskah) dicek ulang lewat `challenge` tahap cek sebelum dipakai; gagal berarti klaim itu dibuang dari caption.

## 5. Posting (satu kali, tanpa ulang buta)
1. **Cek ulang tepat sebelum unggah:** `list_posts` lagi, jalankan ulang `slot-tayang.mjs`. Slot berubah: pakai slot baru. `LEWATI`: jangan unggah; Status kembali `usulan`, kolom `Mesin` mencatat `naskah siap <folder>, slot habis`, catat di Log, lapor. (Run 15 Des menemukan post lain tayang semenit setelah cek pertama.)
2. Video atau caption yang sama sudah `sending`/`sent`/`scheduled` di kanal itu: jangan posting; lapor.
3. `upload_asset` (nama dan ukuran byte persis) lalu PUT berkas dengan `curl` ke URL unggahan yang diberikan (jalur ini dipakai run 15 Des dan berhasil `ready`). `list_assets` sampai `ready`; `failed` boleh diunggah ulang sekali.
4. `create_post` per kanal, `mode: customScheduled`, `dueAt` = slot (zona dari `get_account`), `schedulingType: automatic`, aset sama:
   - Instagram: `metadata.instagram = { type: "reel", shouldShareToFeed: true, isAiGenerated: true }`.
   - TikTok (hanya bila `ikut_tiktok` = `ya`): `metadata.tiktok = { title: <judul>, isAiGenerated: true }`. Gagal di TikTok tidak membatalkan Instagram.
   - YouTube (hanya bila langkah 0 menemukan tepat satu kanal YouTube dan video ≤3 menit): `metadata.youtube = { type: "short", title: <judul YouTube>, categoryId: "27", isAiGenerated: true, madeForKids: false, privacy: "public" }`. Gagal di YouTube tidak membatalkan dua platform lain; laporkan.
   - Sesudah `get_post`, pastikan label tersimpan di setiap platform yang dijadwalkan, YouTube termasuk (`isAiGenerated` true di metadata yang dikembalikan). Bila label tidak tersimpan, jangan mengedit atau menghapus post; tulis di baris pertama laporan dan di Log supaya Aul bisa memperbaikinya sebelum jam tayang.
5. `get_post` tiap post sampai `scheduled` (selang 30 detik, maksimal ±5 menit). `error`: baca pesannya; buat ulang hanya bila kanal itu tidak punya post `scheduled`/`sending`/`sent` dari video ini, maksimal sekali. Jangan pernah mengedit atau menghapus post lain.
6. Satu platform sukses dan satu gagal: laporkan apa adanya.

## 6. Catat dan lapor
- Talking Head (baca ulang sebelum menulis): Status `posting` bila minimal satu post `scheduled`/`sent`. Kolom `Mesin` diganti `tayang <dueAt WIB> buffer ig:<postId> tt:<postId>[ yt:<postId>] |[ ikuti <ID> |] langkah <detik> dtk | cetakan <A-E> | bukti <views> | <folder>`; `/belajar` mencocokkan post dan mengelompokkan hasil lewat kolom ini. Angka skor tidak diubah.
- Tab `Log`: satu baris per putaran apa pun hasilnya (format di `mesin.md`).
- Git: commit hanya `dates/<tgl>/<slug>/` (tanpa `out/`) ke branch sesi, push. Jangan ke `main`, jangan berkas lain.
- Laporan (ringkas, Bahasa Indonesia): terobosan yang terdeteksi (atau "tidak ada"), Mode ikuti atau slot besar bila dipakai, jenis suara (`aulia`/`stok`), ID, topik, klaster, cetakan, nilai akhir (Skor Total + bobot Arah), bukti permintaan (views + link), durasi, detik langkah pertama, slot, ID post per platform dan statusnya, label AI terpasang atau tidak, kandidat gugur dan alasannya, ide "menunggu rekaman" atau "menunggu Aul", folder video.

## Label AI dan suara
- **Label AI dipasang di setiap post** (`isAiGenerated: true` di Instagram dan TikTok). Aulia, 16 Des 2026: "its fine pakai label AI". Alasannya kebijakan Meta 2 Des 2026: audio realistis buatan AI yang wajib berlabel tetapi tidak dilabeli bisa membuat post tidak direkomendasikan ke non-follower, dan risikonya berlipat pada 3 post sehari (`dates/2026-12-14/label-ai-instagram/`).
- **Suara Aulia** (klon dari suaranya sendiri, aktif bila `SUARA_KLON=aktif` dan `ELEVENLABS_AULIA_RAHMAN_VOICEID` terisi): naskah mengucapkan "Saya Aulia Rahman." setelah kalimat hook, di detik 2-7, aset nama terkuat yang bisa diotomatisasi. Caption: "Suara Aulia pada video ini dibuat dengan AI."
- **Suara stok** (Reza): bukan suara Aul, jadi nama tidak diucapkan dan narasi tidak berbicara sebagai "saya" (penonton akan mengira itu suara Aul). Nama tampil lewat header (tanda tangan, "Aulia Rahman", handle) dan kartu profil, dan caption memuat "Narasi memakai suara AI, bukan suara Aulia."
- **Satu akun, satu suara.** Begitu klon diaktifkan, semua putaran memakai klon; gagal berarti slot kosong, bukan ganti suara. Laporan setiap putaran bersuara stok menyebut bahwa aset nama lisan tidak terpasang.

## Tanpa manusia: jangan bertanya
Run terjadwal tidak punya orang yang menjawab. Pertanyaan di akhir run berarti slot kosong dan sesi menggantung (run 15 Des berhenti dengan pertanyaan setelah 17 menit dan ±US$10). Semua keputusan ikut tabel di `mesin.md`. Laporan boleh berisi saran untuk Aul, tetapi tidak menunggu jawaban.

## Batas keras
- Satu video per putaran; tidak ada loop atau antrean.
- Jangan posting bila ada gerbang yang gagal, klaim yang tidak terverifikasi, atau cek video yang gagal. Tidak ada pengecualian "sudah terlanjur render".
- Jangan mengarang pengalaman, hasil tes, angka, atau hasil yang tidak benar-benar dibuat (`aulia-brand`).
- Jangan menghapus berkas, mengedit post lama, atau membuat routine dari dalam skill.
