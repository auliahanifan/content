# Auto-post kanal Threads (utas)

**Jalur opsional, tidak aktif.** Ditulis 16 Des 2026 saat permintaan Aulia "fokus ke threads aja" dipahami sebagai Threads; Aulia lalu mengoreksi bahwa maksudnya Instagram Reels. Kanal utama mesin adalah Reels (`SKILL.md`). Jalur ini hanya dipakai bila Aul sendiri menulis `kanal_utama = threads` di tab `Arah`. Format: **utas teks** di Threads @auliahanifan. Dasar data: `dates/2026-12-16/riset-threads.md`.

Semua aturan umum `SKILL.md` tetap berlaku (tanpa bertanya, tanpa mengubah kode, kunci baris, tab Log, batas keras, laporan), kecuali yang khusus video: suara, render, label AI video, cek `ffprobe`. Bagian ini menggantikan langkah 0.2, 0.4, 0.5, **0b**, 2, 3, 4, dan 5 `SKILL.md` untuk kanal Threads; tarikan instan.ai video di `SKILL.md` 0b tidak dijalankan. `--dry`: jalan sampai `utas.txt` lolos semua gerbang, berhenti sebelum `create_post`, lepas kunci, Log `dry`.

**Batas jujur (data 16 Des):** di akun ini, enam post teratas semuanya tawaran waktu Aulia sendiri; post AI tanpa tawaran baru 3 dan mediannya 694, sama dengan median akun. Utas mesin adalah taruhan yang diukur `/belajar`, bukan pola yang sudah terbukti.

## 0. Slot dan prasyarat
1. Repo `main` terbaru. Baca tab `Arah` lebih dulu (Google Sheets) untuk `kanal_utama`; tab tidak terbaca berarti `threads`.
2. Buffer: `get_account` (`currentTime` dan zona), `list_channels`: tepat **satu** kanal `threads`; nol atau lebih dari satu berarti berhenti dan lapor. `list_posts` kanal itu dengan `dueAt` 24 jam lalu sampai 48 jam ke depan, status `scheduled`, `sending`, `sent`, simpan ke file.
3. Tab `Arah`: kunci khusus Threads berawalan `threads:` (`belajar/references/tab-arah.md`). Dari kunci umum, Threads hanya mewarisi `maks_post_per_hari`, `jam_tayang`, dan `min_skor` (tetap ≥45); bobot, `hindari_klaster`, dan `hook_menang` hanya dari kunci `threads:` (bawaan 0 atau kosong), karena kunci umum dihitung dari video.
4. Slot (post manual Aul lewat Buffer ikut dihitung dalam kuota dan jeda, jadi `LEWATI` akan sering terjadi di hari Aul aktif; post yang dibuat langsung di aplikasi Threads tidak terlihat di Buffer): `node remotion/scripts/slot-tayang.mjs --posts <file> --sekarang <currentTime> --kanal <idThreads> --jam <threads:jam_tayang atau jam_tayang> --maks <threads:maks_post_per_hari atau maks_post_per_hari>`. `SLOT`, `LEWATI`, `GAGAL` seperti `SKILL.md`.
5. Sesudah slot ada: Google Sheets, instan.ai (hanya untuk bukti permintaan dan radar, tunduk pada urutan saldo di `mesin.md`). Tidak perlu ElevenLabs, ffmpeg, Chromium.

## 0b. Terobosan Threads (gratis, dari Buffer)
1. `list_posts` kanal Threads, status `sent`, 14 hari terakhir, `includeMetrics: true`, simpan ke file (bisa besar; baca dengan skrip, jangan ke konteks).
2. `node remotion/scripts/terobosan.mjs --sekarang <currentTime> --kanal <idThreads> --median-threads <acuan Threads di tab Performa> <file Buffer>`. Acuan = median views 15 post Threads terakhir yang views-nya > 0 dan berumur ≥36 jam (16 Des 2026: 836). Tanpa acuan di Performa, skrip memakai median post >72 jam di file. Metrik Buffer bisa tertinggal ±24 jam, jadi deteksi bisa terlambat sehari.
3. `TEROBOSAN threads <postId> ...`: cocokkan ke baris Talking Head lewat kolom `Mesin` (`buffer th:<postId>`). Tidak cocok (post manual Aul): ID-nya `threads-<postId>`. Tulis `ikuti:<ID>` seperti `SKILL.md` 0b (sekali, tidak diperpanjang). Mode ikuti untuk Threads memakai aturan yang sama: maksimal 3 susulan per terobosan, 1 per hari, semua gerbang tetap.
4. Post manual Aul yang meledak karena tawaran waktunya (konsultasi, kopdar) **tidak** disusul dengan tawaran serupa; susulannya hanya isi (mis. "pertanyaan yang paling banyak muncul di balasan, dijawab di sini").

## 1. Pilih ide
Sama dengan `SKILL.md` langkah 1, dengan perbedaan:
- Format kandidat `ucap`, `utas`, atau `tutorial` yang bisa ditulis sebagai langkah teks. Ide yang butuh rekaman layar Aul tetap "menunggu rekaman".
- **Bukti permintaan Threads**, salah satu, tercatat di Alasan Skor atau Kenapa bisa viral: (a) post Threads berbahasa Indonesia di topik yang sama dengan ≥500 like atau ≥5x median keterlibatan akunnya, dalam 30 hari (dari radar `ide-threads --mesin` atau tab `Threads`); (b) post Threads Aulia sendiri di klaster yang sama dengan views ≥3x median akun; (c) bukti video yang sudah ada (TikTok Indonesia ≥100 rb dalam 90 hari, atau @hisvill ≥40 rb); ini `dugaan` (permintaan lintas platform belum diuji) dan ditandai `bukti video` di Alasan Skor supaya `/belajar` bisa membandingkannya; (d) permintaan nyata di balasan post Aulia (Peminta, minimal 3 akun berbeda, atau dipasangkan dengan a-c).
- Bank tipis: **satu perburuan per hari, jenis apa pun** (dilihat dari kolom `Buru` tab Log: `threads`, `ya`, atau `besar`). Utamakan `ide-threads --mesin` (≤12 kredit, saldo ≥44, Log `Buru` = `threads`); bila hari itu sudah ada perburuan, pilih dari bank yang ada.
- Slot besar Threads (`threads:slot_besar`, bawaan `12:00`): bukti (a) ≥2.000 like, atau bukti video ≥1 juta views.
- Klaster 7 hari, beda cetakan atau alat di hari yang sama, larangan unggah ulang 14 hari: tetap. Untuk Threads, "unggah ulang" juga berarti teks yang sama atau hampir sama dengan post Threads Aulia mana pun dalam 14 hari (data 29 Nov: post kembar mendapat 0 views).

## 2. Tulis utas (gerbang fakta, brand, utas)
1. Lembar fakta lewat subagent `challenge` (sama dengan `naskah` tahap 4a): setiap angka, harga, batas, dan nama menu diverifikasi ke halaman resmi yang bisa dibuka. Thread orang lain bukan sumber fakta.
2. Tulis utas 2-5 post, masing-masing ≤500 karakter, dipisah baris `---`, dengan catatan `# Inti:` dan `# Sumber:` di atas:
   - **Post 1:** baris pertama ≤140 karakter berisi benda, angka, atau hasil milik pembaca (pola hook di `hook` tetap berlaku, tanpa pemanasan). Post 1 boleh langsung memberi isinya, atau menjanjikan isi yang konkret ("5 prompt ChatGPT buat balas komplain pelanggan, lengkap di bawah") yang **dibayar di post 2**, pola yang dipakai post AI Indonesia tertinggi dalam data (21.303 like). Janji tanpa angka atau benda ("simak sampai habis") gagal. Tanpa tautan atau nama domain.
   - **Post berikutnya:** langkah bernomor, prompt lengkap (bisa disalin), batas yang material, lalu sumber (tautan resmi boleh, satu per post).
   - **Post terakhir:** "rumit jadi jelas." (tepat sekali di utas) lalu satu pertanyaan yang bisa dijawab dalam 3 detik (A atau B, alat apa, kendalanya di mana). Pertanyaan pengalaman atau opini umum tidak dipakai.
   - **Nada:** santai seperti post Threads Aulia sendiri (huruf kecil boleh, sapaan "warga threads" atau "teman-teman"), tetapi sapaan orang kedua tetap **saya/Anda** sesuai keputusan Aulia 4 Nov 2026 di `aulia-brand`; "kamu", "lu", "lo" gagal di `cek-utas` sampai Aulia memutuskan pengecualian untuk Threads. Tanpa em dash, tanpa huruf kapital penuh, paling banyak satu tagar, tanpa emoji berlebihan.
   - **Tanpa janji atas nama Aulia:** tidak menawarkan waktu, pertemuan, konsultasi, DM, giveaway, diskon, atau jasa berbayar. Tidak mengarang pengalaman ("klien saya", "saya pakai ini tiap hari"); hasil yang disebut harus benar-benar dibuat di putaran ini dan disimpan di folder `dates/<tgl>/<slug>/`.
   - **Peminta:** handle orang tidak disebut; "ada yang nanya di balasan" boleh.
3. Gambar (opsional): hanya hasil nyata dari putaran ini (keluaran yang dibuat, tangkapan layar halaman resmi lewat `.claude/skills/video-faceless/scripts/shot.mjs`). Tidak ada gambar dekoratif. Gambar fotorealistik buatan AI wajib disebut "dibuat dengan AI" di teks post itu, dan `cek-utas` dijalankan dengan `--gambar-ai`.
4. Review brand lewat subagent (`aulia-brand` mode Review) atas utas final, dengan tambahan instruksi: tandai "Perlu penyesuaian" bila ada tawaran waktu, pertemuan, konsultasi, kelas, jasa, DM, atau pengalaman pribadi Aulia yang tidak dibuat di putaran ini. Harus "Sudah selaras", paling banyak satu perbaikan. Kejujuran dijaga `challenge` dan review ini; `cek-utas` hanya menangkap pola yang jelas.
5. `node remotion/scripts/cek-utas.mjs dates/<tgl>/<slug>/utas.txt` exit 0. Catatan di atas utas hanya `# Inti:`, `# Sumber:`, `# Gambar:`, `# Bukti:`; kalimat "saya coba/pakai/bikin" wajib punya `# Bukti: dates/<tgl>/<slug>/<berkas>` yang menunjuk hasil putaran ini. Perbaikan teks sesudah review atau `cek-utas` yang mengubah atau menambah klaim kembali ke `challenge` dan review; perbaikan ejaan atau panjang saja cukup `cek-utas` ulang.
6. Skor dinilai ulang (mode otomatis `skor-ide.md`) dari post 1 sebagai hook, ≥ `min_skor`.
Gagal: satu perbaikan, lalu cadangan, maksimal 3 kandidat, seperti `SKILL.md` langkah 2.

## 3. Posting
1. Cek ulang slot tepat sebelum unggah (`list_posts` lagi, `slot-tayang.mjs` lagi). `LEWATI`: jangan unggah; Status kembali `usulan`, kolom `Mesin` = `utas siap <folder>, slot habis`, Log, lapor. Cek juga 80 karakter pertama post 1 tidak sama dengan post Threads mana pun di `list_posts` 14 hari; sama berarti kandidat ini gugur (unggah ulang) dan putaran pindah ke cadangan.
2. Gambar: `upload_asset` lalu tunggu `ready`, seperti `SKILL.md` langkah 5.3. Gambar untuk post 1 dipasang di `assets` tingkat atas **dan** di item utas pertama (keduanya sama); gambar post lain hanya di item utasnya.
3. `create_post`: `channelId` = kanal Threads, `mode: customScheduled`, `dueAt` = slot, `schedulingType: automatic`, `text` = teks post 1 persis, `metadata.threads.thread` = semua post utas berurutan (post 1 ikut, teksnya sama dengan `text`), `assets` di item yang punya gambar.
4. `get_post` sampai `scheduled` (selang 30 detik, maksimal ±5 menit). Pastikan jumlah item utas dan teksnya sama dengan yang dikirim. Tidak sama: hapus **hanya** post yang baru dibuat putaran ini (`delete_post` dengan id dari `create_post` tadi, selama statusnya masih `scheduled` dan `dueAt` belum lewat), karena utas setengah jadi melanggar gerbang; lalu Log `gagal`, kolom `Mesin` `gagal <tanggal>: utas tidak tersimpan utuh`, lapor. Jangan pernah mengedit atau menghapus post lain. `error`: buat ulang sekali hanya bila kanal belum punya post dari utas ini.

## 4. Catat dan lapor
- Talking Head: Status `posting`; kolom `Mesin` = `tayang <dueAt WIB> buffer th:<postId> |[ ikuti <ID> |] post <jumlah post> | tanya <AB/alat/kendala> | gambar <0/1> | bukti <angka> | <folder>`. Format kolom `utas`. `/belajar` membaca atribut utas dari kolom ini, karena teks Buffer terpotong dan folder ada di branch sesi.
- Folder `dates/<tgl>/<slug>/`: `utas.txt`, lembar fakta, gambar bila ada. Commit hanya folder itu ke branch sesi.
- Tab `Log`: satu baris, Run `auto-post`, kolom Suara kosong, kolom Kanal `threads`, kolom Buru `threads` bila `ide-threads --mesin` dijalankan.
- Laporan: terobosan (atau "tidak ada"), Mode ikuti atau slot besar, ID, topik, bukti permintaan, post 1 utuh, jumlah post utas, slot, ID post Buffer dan statusnya, kandidat gugur.
