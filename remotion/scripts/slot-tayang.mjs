#!/usr/bin/env node
// Memilih slot tayang berikutnya untuk /auto-post, atau LEWATI.
// Pemakaian:
//   node slot-tayang.mjs --posts <file list_posts Buffer> --sekarang <ISO dengan zona> --kanal <idIG,idTikTok>
//        [--jam 07:00,12:00,17:00] [--maks 3] [--jeda 4.5] [--min-menit 20] [--besok] [--boleh-kosong]
// Aturan (references/mesin.md di skill auto-post):
//   - slot hanya dari --jam (WIB, UTC+7) pada HARI INI (WIB), paling cepat --min-menit dari sekarang;
//     --besok mengizinkan slot hari berikutnya (hanya untuk sesi manual; run terjadwal tidak memakainya,
//     supaya putaran sore tidak mengisi slot besok sebelum /belajar memperbarui tab Arah);
//   - hanya post di kanal --kanal yang dihitung (kanal lain di Buffer, mis. LinkedIn, diabaikan);
//   - berkas yang tidak berisi satu post pun dianggap salah baca dan menghasilkan GAGAL (exit 3),
//     kecuali --boleh-kosong (akun benar-benar belum punya post dalam jendela yang ditarik);
//   - tiap kanal: maksimal --maks post per hari kalender WIB, jeda minimal --jeda jam ke post lain;
//   - post dihitung bila status scheduled, sending, atau sent (dari sumber mana pun).
// Keluaran baris pertama: "SLOT <ISO+07:00>" (exit 0) atau "LEWATI <alasan>" (exit 2).
import fs from 'node:fs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const file = opt('--posts');
const nowArg = opt('--sekarang');
if (!file || !nowArg) { console.error('perlu --posts <file> dan --sekarang <ISO>'); process.exit(1); }
const gagal = (m) => { console.log(`GAGAL ${m}`); process.exit(3); };
const jamRaw = opt('--jam', '07:00,12:00,17:00').split(',').map(s => s.trim()).filter(Boolean);
const maks = Number(opt('--maks', '3'));
const jeda = Number(opt('--jeda', '4.5')) * 3600e3;
const minLead = Number(opt('--min-menit', '20')) * 60e3;
const kanalArg = opt('--kanal');
const besok = args.includes('--besok');
const bolehKosong = args.includes('--boleh-kosong');
const WIB = 7 * 3600e3;
if (!/(Z|[+-]\d\d:?\d\d)$/.test(nowArg)) gagal('--sekarang harus memuat zona waktu (Z atau +07:00); ambil currentTime dari get_account');
const now = Date.parse(nowArg);
if (Number.isNaN(now)) gagal('--sekarang bukan ISO yang sah');
if (!Number.isInteger(maks) || maks < 1 || maks > 3) gagal('--maks harus bilangan bulat 1-3');
if (!kanalArg) gagal('--kanal wajib: ID kanal Instagram dan TikTok dari list_channels, dipisah koma');
// jam: HH:MM atau HH.MM, 05:00-21:00, jarak antar jam >= jeda
const jam = jamRaw.map(j => {
  const m = j.match(/^(\d{1,2})[:.](\d{2})$/);
  if (!m || +m[1] > 23 || +m[2] > 59) gagal(`--jam "${j}" bukan HH:MM`);
  const menit = +m[1] * 60 + +m[2];
  if (menit < 300 || menit > 1260) gagal(`--jam "${j}" di luar 05:00-21:00 (batas tab Arah)`);
  return menit;
}).sort((a, b) => a - b);
for (let i = 1; i < jam.length; i++) if ((jam[i] - jam[i - 1]) * 60e3 < jeda) gagal(`--jam: jarak ${jam[i - 1]} dan ${jam[i]} menit kurang dari jeda`);

// Berkas bisa berisi beberapa objek JSON berurutan (hasil MCP); ambil semuanya.
function parseAll(text) {
  const out = []; let i = 0;
  while (i < text.length) {
    const s = text.indexOf('{', i); if (s < 0) break;
    let depth = 0, str = false, esc = false, j = s;
    for (; j < text.length; j++) {
      const c = text[j];
      if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
      if (c === '"') str = true; else if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) break; }
    }
    try { out.push(JSON.parse(text.slice(s, j + 1))); } catch { /* lewati */ }
    i = j + 1;
  }
  return out;
}
const posts = [];
(function walk(o) {
  if (Array.isArray(o)) return o.forEach(walk);
  if (typeof o === 'string' && /^\s*[\[{]/.test(o)) { try { return walk(JSON.parse(o)); } catch { return; } } // hasil MCP terbungkus string
  if (o && typeof o === 'object') {
    if ((o.dueAt || o.sentAt) && (o.channelId || o.channel)) posts.push(o);
    else Object.values(o).forEach(walk);
  }
})(parseAll(fs.readFileSync(file, 'utf8')));
if (!posts.length && !bolehKosong) gagal(`tidak ada satu pun post terbaca dari ${file}; periksa berkas list_posts (format atau rentang tanggal). Pakai --boleh-kosong hanya bila kanal memang belum punya post.`);

const aktif = posts
  .filter(p => !p.status || ['scheduled', 'sending', 'sent'].includes(String(p.status).toLowerCase())) // tanpa status: dihitung (lebih aman)
  .map(p => ({ kanal: p.channelId || p.channel?.id, t: Date.parse(p.sentAt || p.dueAt) }))
  .filter(p => p.kanal && !Number.isNaN(p.t));
const kanal = kanalArg.split(',').map(s => s.trim()).filter(Boolean);

const hariWIB = t => new Date(t + WIB).toISOString().slice(0, 10);
const isoWIB = t => new Date(t + WIB).toISOString().replace(/\.\d+Z$/, '+07:00');

// Kandidat slot: tiap jam di --jam untuk hari ini (WIB), ditambah besok bila --besok.
const kandidat = [];
for (let d = 0; d < (besok ? 2 : 1); d++) {
  const tgl = hariWIB(now + d * 86400e3);
  for (const menit of jam) {
    const t = Date.parse(`${tgl}T${String(Math.floor(menit / 60)).padStart(2, '0')}:${String(menit % 60).padStart(2, '0')}:00+07:00`);
    if (t >= now + minLead) kandidat.push(t);
  }
}
kandidat.sort((a, b) => a - b);

const alasan = [];
for (const t of kandidat) {
  const masalah = [];
  for (const k of kanal) {
    const milik = aktif.filter(p => p.kanal === k);
    const n = milik.filter(p => hariWIB(p.t) === hariWIB(t)).length;
    if (n >= maks) masalah.push(`${k}: sudah ${n} post di ${hariWIB(t)} (maks ${maks})`);
    const dekat = milik.find(p => Math.abs(p.t - t) < jeda);
    if (dekat) masalah.push(`${k}: post lain ${isoWIB(dekat.t)}, jeda < ${jeda / 3600e3} jam`);
  }
  if (!masalah.length) {
    console.log(`SLOT ${isoWIB(t)}`);
    console.log(`kanal diperiksa: ${kanal.join(', ')}; post terbaca: ${posts.length}, aktif di kanal itu: ${aktif.filter(p => kanal.includes(p.kanal)).length}`);
    process.exit(0);
  }
  alasan.push(`${isoWIB(t)}: ${masalah.join('; ')}`);
}
console.log(`LEWATI ${kandidat.length ? 'tidak ada slot yang lolos' : 'tidak ada slot tersisa'} ${besok ? 'hari ini dan besok' : 'hari ini'} (WIB)`);
for (const a of alasan) console.log('  ' + a);
process.exit(2);
