#!/usr/bin/env node
// Gerbang utas Threads untuk /auto-post kanal threads (sejak 16 Des 2026; dasar: dates/2026-12-16/riset-threads.md).
// Pemakaian: node remotion/scripts/cek-utas.mjs <utas.txt|->  [--gambar-ai]
// Format masukan: post dipisah baris yang hanya berisi `---`. Catatan di awal berkas hanya `# Inti:`, `# Sumber:`,
// `# Gambar:`, `# Bukti:` (tidak diposting); baris `#` lain di awal berkas digagalkan. Teks yang diposting harus
// persis post yang dibaca skrip ini.
// Skrip ini menangkap pola yang jelas. Kejujuran fakta tetap dijaga challenge dan review brand, bukan skrip.
// Keluar 0 bila lolos, 1 bila ada GAGAL. Mencetak jumlah karakter per post.
import fs from 'node:fs';

const args = process.argv.slice(2);
const gambarAi = args.includes('--gambar-ai'); // ada gambar fotorealistik buatan AI di utas ini
const file = args.find((a) => !a.startsWith('--'));
if (!file) { console.error('Pakai: node remotion/scripts/cek-utas.mjs <utas.txt|-> [--gambar-ai]'); process.exit(2); }
const raw = file === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(file, 'utf8');

let fail = 0, warn = 0;
const out = (lvl, msg) => { console.log(`${lvl} ${msg}`); if (lvl === 'GAGAL') fail++; if (lvl === 'AWAS') warn++; };

const lines = raw.replace(/\r/g, '').split('\n');
let i = 0;
const catatan = [];
while (i < lines.length && (/^\s*#\s*(Inti|Sumber|Gambar|Bukti)\s*:/i.test(lines[i]) || !lines[i].trim())) { if (lines[i].trim()) catatan.push(lines[i]); i++; }
const bukti = catatan.some((c) => /^\s*#\s*Bukti\s*:\s*dates\/\S+/i.test(c)); // artefak hasil putaran ini
const posts = lines.slice(i).join('\n').split(/^\s*---\s*$/m).map((p) => p.trim()).filter(Boolean);
const len = (s) => [...s].length; // Threads menghitung karakter, bukan byte

console.log(`\n== ${file === '-' ? 'utas (stdin)' : file}: ${posts.length} post`);
posts.forEach((p, k) => console.log(`  post ${k + 1}: ${len(p)} karakter | ${p.split('\n')[0].slice(0, 80)}`));

// 1. bentuk
if (posts.length < 2 || posts.length > 5) out('GAGAL', `utas harus 2-5 post (sekarang ${posts.length}); post pertama memberi nilai, sisanya langkah/prompt/sumber, terakhir pertanyaan`);
posts.forEach((p, k) => { if (len(p) > 500) out('GAGAL', `post ${k + 1} ${len(p)} karakter; batas Threads 500`); });

const p1 = posts[0] ?? '';
const baris1 = p1.split('\n')[0].trim();
if (len(baris1) > 140) out('GAGAL', `baris pertama ${len(baris1)} karakter; feed Threads memotong, taruhan dan bendanya harus di ≤140 karakter pertama`);
if (/^(utas|thread|🧵|a thread|mau tau|kalian tau (gak|nggak|ga)|pernah (gak|nggak|ga) sih|halo (semua|guys)|selamat (pagi|siang|malam))/i.test(baris1))
  out('GAGAL', `baris pertama dibuka pemanasan ("${baris1.slice(0, 40)}"); buka dengan benda, angka, atau hasil`);
const PENUNJUK = /(👇|⬇️|🧵|simak|lanjut(an)?\b|di bawah|di balasan|di utas|di komen)/i;
const isiP1 = p1.split('\n').filter((l) => !(PENUNJUK.test(l) && len(l.replace(PENUNJUK, '').trim()) < 40)).join(' ').trim();
if (len(isiP1) < 40) out('GAGAL', 'post pertama hanya teaser ke balasan; post pertama harus memuat benda, angka, atau hasil yang jelas (≥40 karakter di luar kalimat penunjuk)');
if (/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|id|ai|co|io|org|net|app|dev|me)(\/|\b)/i.test(p1)) out('GAGAL', 'tautan atau domain di post pertama; taruh di post berikutnya (dugaan: tautan di post pertama menekan jangkauan)');

const semua = posts.join('\n');
// 2. kejujuran dan janji atas nama Aulia
const janji = [
  [/\b(komen|komentar|tulis|reply|balas)\b[^.\n]{0,40}\b(nanti|ntar|aku|gue|gua|gw|saya|kami)\b[^.\n]{0,20}\b(kirim|dm|send|japri)/i, 'umpan "komen X nanti saya kirim"; mesin tidak bisa mengirim pesan pribadi'],
  [/\b(dm|japri|direct message|chat (saya|aku|gue)|hubungi (saya|aku)|(wa|whatsapp) (saya|aku|ke saya|ke aku))\b|\b(kirim|chat|hubungi|kontak)\b[^.\n]{0,20}\b(wa|whatsapp)\b[^.\n]{0,20}\b(saya|aku)\b/i, 'meminta pesan pribadi ke Aulia; mesin tidak bisa membalas atas nama Aulia'],
  [/\b(ketemu(an)? (di|sama|bareng|saya|aku|langsung)|ketemuan|ngopi|kopdar|ikutan|meetup|konsultasi|consult\w*|diundang|open (slot|consultation)|sesi 1-on-1|saya tunggu|nongkrong|sharing\s?(session|sesi)|(saya|aku) mau sharing|daftar(kan)? diri|link pendaftaran)\b/i, 'tawaran waktu, pertemuan, atau konsultasi dengan Aulia; itu hanya boleh Aulia tulis sendiri'],
  [/\b(kelas|privat|jasa)\b[^.\n]{0,30}\b(saya|aku|kami)\b|\b(saya|aku|kami)\b[^.\n]{0,30}\b(buka|bikin|adakan|ngadain|tawarkan)\b[^.\n]{0,20}\b(kelas|privat|jasa|mentoring)\b|\bkuota\b[^.\n]{0,15}\b(terbatas|tinggal|sisa|peserta|orang)\b|harga(nya)? (jasa|kelas)|saya bantu (pasang|bikin|setup)/i, 'tawaran jasa atau kelas Aulia'],
  [/\bsaya\b[^.\n]{0,40}\b(jam \d|besok|hari ini|minggu (ini|depan)|di (kafe|cafe|kantor|kampus))/i, 'menyebut jadwal atau keberadaan Aulia'],
  [/\b(saya|kami|aku)\b[^.\n]{0,25}\b(kasih|bagi(kan)?|berikan)\b[^.\n]{0,25}\b(giveaway|hadiah|voucher|diskon)\b|\bgiveaway\b/i, 'giveaway, hadiah, atau diskon atas nama Aulia'],
  [/link di bio/i, '"link di bio"; mesin tidak mengatur isi bio'],
  [/\b(klien saya|murid saya|peserta saya|tim saya|tim kami|kantor saya|di kantor|kemarin saya|minggu lalu saya|saya sudah pakai (ini )?(bertahun|tiap hari|setiap hari))\b/i, 'klaim pengalaman pribadi Aulia'],
  [/belum diverifikasi|perlu dicek|\(cek\)|\btbd\b|\btodo\b/i, 'penanda fakta yang belum dicek'],
];
for (const [re, msg] of janji) if (re.test(semua)) out('GAGAL', `${msg}: "${semua.match(re)[0]}"`);
if (!bukti && /\bsaya (sudah |pernah |barusan |tadi )?(coba|pakai|tes|uji|bikin)\b/i.test(semua)) out('GAGAL', 'menyebut "saya coba/pakai/bikin" tanpa baris "# Bukti: dates/..." yang menunjuk hasil putaran ini');
// kurung siku boleh di dalam template prompt (setelah tempel/isi/masukkan/ganti, atau di dalam kutipan)
const ph = (semua.match(/[^\n]*?\[[^\]]*\]/g) ?? []).filter((x) => !/(tempel|isi|masukkan|ganti|tulis)\b[^\[]{0,40}\[[^\]]*\]$|["“][^"”]*\[[^\]]*\]$/i.test(x)).map((x) => x.slice(x.lastIndexOf('[')));
if (ph.length) out('GAGAL', `masih ada tanda kurung siku ${ph.slice(0, 3).join(', ')}; utas diposting apa adanya, isi atau buang`);
if (/—|–/.test(semua)) out('GAGAL', 'ada em dash atau en dash; pakai titik, koma, atau titik dua');
if (/\b(kamu|lu|lo|elu)\b/i.test(semua)) out('GAGAL', 'sapaan "kamu/lu"; aturan brand (keputusan Aulia 4 Nov 2026) tetap saya/Anda sampai Aulia memutuskan lain untuk Threads');
const kapital = baris1.replace(/[^A-Za-z]/g, '');
if (kapital.length >= 12 && kapital === kapital.toUpperCase()) out('GAGAL', 'baris pertama huruf kapital semua; bertentangan dengan nada brand yang rendah hati');
const tagar = semua.match(/(^|\s)#\p{L}[\p{L}\d_]*/gu) ?? [];
if (tagar.length > 1) out('GAGAL', `${tagar.length} tagar; Threads memakai satu topik per post, cukup satu tagar atau tanpa tagar`);
if (/@[a-z0-9._]{2,}/i.test(semua.replace(/@auliahanifan|@auliarahmanhf/gi, ''))) out('GAGAL', 'menyebut handle orang lain; run terjadwal tidak menandai atau menyebut akun orang');
if (gambarAi && !/dibuat dengan ai|buatan ai|hasil ai/i.test(semua)) out('GAGAL', 'utas memuat gambar fotorealistik buatan AI tetapi teksnya tidak menyebut "dibuat dengan AI"');

// 3. penutup: pertanyaan yang memancing balasan dan aset nama
const akhir = posts.at(-1) ?? '';
const barisAkhir = akhir.replace(/https?:\/\/\S+/g, '').trim().split('\n').filter((l) => l.trim()).at(-1) ?? '';
if (!/\?[\s\p{Extended_Pictographic}\uFE0F]*$/u.test(barisAkhir)) out('GAGAL', 'baris terakhir utas bukan pertanyaan; di akun ini balasan dan views bergerak bersama (korelasi 0,78, sebabnya belum pasti)');
const posRumit = akhir.toLowerCase().indexOf('rumit jadi jelas');
if (posRumit < 0) out('GAGAL', '"rumit jadi jelas." harus ada di post terakhir, sebelum pertanyaan penutup');
else if (posRumit > akhir.toLowerCase().lastIndexOf(barisAkhir.toLowerCase().slice(0, 20))) out('GAGAL', '"rumit jadi jelas." harus sebelum pertanyaan penutup');
if (/\b(gimana menurut kalian|setuju (gak|nggak|ga)|ada yang (relate|sama))\?/i.test(akhir)) out('AWAS', 'pertanyaan penutup terlalu umum; pilih yang bisa dijawab dalam 3 detik (A atau B, alat apa, kendalanya di mana)');
const rumit = (semua.match(/rumit jadi jelas/gi) ?? []).length;
if (rumit !== 1) out('GAGAL', `"Rumit jadi jelas" harus muncul tepat sekali di utas (sekarang ${rumit}); aset nama brand`);

if (!fail) out('LOLOS', `utas ${posts.length} post, semua ≤500 karakter, tanpa janji atas nama Aulia, ditutup pertanyaan`);
console.log(`\n${fail} gagal, ${warn} awas`);
process.exit(fail ? 1 : 0);
