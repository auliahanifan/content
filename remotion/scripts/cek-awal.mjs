#!/usr/bin/env node
// Gerbang "sepuluh detik pertama" untuk naskah dan video.
//
//   node remotion/scripts/cek-awal.mjs <folder-video> [--avg <detik>] [--payoff <indeks-kata>]
//   node remotion/scripts/cek-awal.mjs --naskah <file.txt|->   (naskah teks, sebelum suara dibuat)
//
// Dasar: dates/2026-12-15/riset-retensi-10-detik.md. Di akun Aulia, penonton TikTok rata-rata pergi di detik 7-17,
// tepat saat kalimat 2-4 menarik kembali janji hook ("nggak kerasa bedanya", "paket individu nggak dapat",
// "syaratnya minimal Pro", "tapi ini bukan aplikasi chat"). Video AI Indonesia 100 rb+ masuk ke langkah atau hasil
// pertama di sekitar detik 10 (median, n=9); video Aulia sekitar detik 40.
//
// Mode video (folder berisi tts/words.json, opsional storyboard.json):
//  1. `payoff` (indeks kata langkah/hasil pertama) wajib ada di storyboard kanvas dan terucap sebelum detik 10.
//  2. Kata penarik janji antara akhir kalimat pertama dan langkah pertama, atau sampai detik 20 bila payoff kosong.
//     Kalimat pertama dikecualikan: menyebut segmen di sana ("Bayar Claude Team?") memang dianjurkan.
//  3. Hook kanvas tampil utuh dengan benda kunci di frame 0.
//  4. --avg: kalimat yang sedang terucap di detik rata-rata tonton (Buffer averageTimeWatched), untuk /belajar.
// Mode naskah (teks naskah /naskah, termasuk blok [HOOK] dengan baris Ucap: dan Langkah pertama:):
//  waktu diperkirakan 2,5 kata/dtk (suara Aulia terukur 2,48). Cek yang sama untuk butir 1 dan 2.
// Keluar dengan kode 1 bila ada GAGAL. `pnpm render` memanggil skrip ini dan berhenti bila gagal (lewati: --paksa).

import fs from 'node:fs';
import path from 'node:path';

const PAYOFF_MAX = 10; // detik
const WINDOW = 20; // detik, batas cek kata penarik bila payoff belum diketahui
const WPS = 2.5; // kata per detik suara standar (Aulia terukur 2,48; riset 15 Des 2026)

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const naskahArg = opt('--naskah');
const avg = opt('--avg') !== undefined ? Number(opt('--avg')) : null;
const payoffArg = opt('--payoff') !== undefined ? Number(opt('--payoff')) : null;
const dir = args.find((a, i) => !a.startsWith('--') && !['--avg', '--payoff', '--naskah'].includes(args[i - 1]));

const norm = (w) => w.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const BULAN = new Set(['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember', 'kemarin', 'minggu', 'bulan', 'tahun']);

// [frasa, jenis]. Frasa dicocokkan per kata (tanpa tanda baca, huruf kecil).
// Semua boleh dipakai SETELAH langkah pertama; yang dilarang adalah memakainya sebelum janji dibayar.
const PENARIK = [
  ['tapi ini bukan', 'membantah hook'],
  ['tapi bukan', 'membantah hook'],
  ['bukan aplikasi', 'membantah hook'],
  ['nggak kerasa bedanya', 'mengecilkan taruhan'],
  ['tidak terasa bedanya', 'mengecilkan taruhan'],
  ['nggak ada bedanya', 'mengecilkan taruhan'],
  ['sama aja', 'mengecilkan taruhan'],
  ['hampir sama', 'mengecilkan taruhan'],
  ['syaratnya', 'menyaring penonton'],
  ['minimal langganan', 'menyaring penonton'],
  ['harus langganan', 'menyaring penonton'],
  ['nggak dapat', 'menyaring penonton'],
  ['tidak dapat', 'menyaring penonton'],
  ['cuma paket', 'menyaring penonton'],
  ['hanya paket', 'menyaring penonton'],
  ['khusus paket', 'menyaring penonton'],
  ['adanya di paket', 'menyaring penonton'],
  ['masih beta', 'menyaring penonton'],
  ['menurut halaman', 'sumber lisan, pindahkan ke layar/caption'],
  ['halaman bantuan', 'sumber lisan, pindahkan ke layar/caption'],
  ['dokumentasinya', 'sumber lisan, pindahkan ke layar/caption'],
  ['dari dokumentasi', 'sumber lisan, pindahkan ke layar/caption'],
  ['contoh resmi', 'sumber lisan, pindahkan ke layar/caption'],
  ['menurut riset', 'sumber lisan, pindahkan ke layar/caption'],
  ['sampai berita terakhir', 'kalimat pengaman lisan'],
  ['saya enggak menilai', 'kalimat pengaman lisan'],
  ['saya nggak menilai', 'kalimat pengaman lisan'],
  ['itu hitungan bukan tes', 'kalimat pengaman lisan'],
  ['sejak *', 'pembuka berita bertanggal'], // * = angka atau nama bulan sesudahnya
];

let fail = 0;
let warn = 0;
const out = (tag, msg) => {
  if (tag === 'GAGAL') fail++;
  if (tag === 'AWAS') warn++;
  console.log(`${tag.padEnd(5)} ${msg}`);
};

// ---------- masukan: daftar kata [teks, mulai, selesai] + indeks hook dan payoff ----------
let words;
// indeks kata terakhir KALIMAT PERTAMA (dikecualikan dari cek penarik: segmen di kalimat pertama dianjurkan).
// Bukan hook.until: blok hook sering memuat kalimat kedua, dan justru kalimat kedua yang sering menarik janji (OCTA).
const firstSentenceEnd = (ws) => {
  const e = ws.findIndex((w) => /[.?!]["'”)]*$/.test(w[0]));
  return e >= 0 ? e : 0;
};
let hookEnd = -1;
let payoff = null; // indeks kata langkah/hasil pertama
let sb = null;
let label;

if (naskahArg !== undefined) {
  const raw = naskahArg === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(naskahArg, 'utf8');
  label = naskahArg === '-' ? 'naskah (stdin)' : naskahArg;
  const lines = raw.split('\n');
  const field = (name) => {
    const l = lines.find((x) => x.trim().toLowerCase().startsWith(name.toLowerCase() + ':'));
    return l ? l.slice(l.indexOf(':') + 1).trim().replace(/\s+\(.*\)\s*$/, '') : null;
  };
  const ucap = field('Ucap');
  const langkah = field('Langkah pertama');
  // teks lisan: buang blok hook (baris berlabel), tag [..], dan baris kosong
  const spoken = lines
    .filter((l) => !/^\s*\[[^\]]*\]\s*$/.test(l) && !/^\s*(Ucap|Layar|Visual|Janji|Syarat|Istilah|Episode|Meter|Langkah pertama)\s*:/i.test(l))
    .join(' ')
    .replace(/\[[^\]]*\]/g, ' ');
  let toks = spoken.split(/\s+/).filter(Boolean);
  // bila badan naskah tidak mengulang hook, hook tetap terucap lebih dulu
  if (ucap) {
    const u = ucap.split(/\s+/).filter(Boolean);
    const starts = u.every((w, i) => toks[i] && norm(toks[i]) === norm(w));
    if (!starts) toks = [...u, ...toks];
  } else out('AWAS', 'blok hook tanpa baris "Ucap:"; kalimat pertama dianggap hook');
  words = toks.map((w, i) => [w, i / WPS, (i + 1) / WPS]);
  hookEnd = firstSentenceEnd(words);
  if (langkah) {
    const lk = langkah.split(/\s+/).filter(Boolean).map(norm).slice(0, 4);
    const idx = words.findIndex((_, i) => lk.every((w, k) => words[i + k] && norm(words[i + k][0]) === w));
    if (idx >= 0) payoff = idx;
    else out('GAGAL', `kalimat "Langkah pertama: ${langkah}" tidak ditemukan kata per kata di naskah`);
  } else out('GAGAL', 'blok hook tidak punya baris "Langkah pertama:" (kalimat langkah/hasil pertama, kata per kata)');
} else {
  if (!dir) {
    console.error('Pakai: node remotion/scripts/cek-awal.mjs <folder-video> [--avg <detik>] [--payoff <indeks>]\n      node remotion/scripts/cek-awal.mjs --naskah <file.txt|->');
    process.exit(2);
  }
  label = dir;
  const wordsPath = [path.join(dir, 'tts', 'words.json'), path.join(dir, 'words.json')].find((p) => fs.existsSync(p));
  if (!wordsPath) {
    console.error(`words.json tidak ditemukan di ${dir}/tts/. Untuk naskah teks pakai --naskah.`);
    process.exit(2);
  }
  words = JSON.parse(fs.readFileSync(wordsPath, 'utf8'));
  const sbPath = path.join(dir, 'storyboard.json');
  sb = fs.existsSync(sbPath) ? JSON.parse(fs.readFileSync(sbPath, 'utf8')) : null;
  hookEnd = firstSentenceEnd(words);
  payoff = payoffArg ?? (Number.isInteger(sb?.payoff) ? sb.payoff : null);
}

const at = (s) => words.filter((w) => w[1] < s).map((w) => w[0]).join(' ');
console.log(`\n== ${label}${naskahArg !== undefined ? ` (perkiraan ${WPS} kata/dtk)` : ''}`);
console.log(`0-3 dtk : ${at(3)}`);
console.log(`0-10 dtk: ${at(10)}\n`);

// 1. payoff
const isKanvas = sb && (sb.style === 'kanvas' || sb.panels);
if (payoff !== null && words[payoff]) {
  const w = words[payoff];
  if (w[1] > PAYOFF_MAX) out('GAGAL', `langkah/hasil pertama ("${words.slice(payoff, payoff + 6).map((x) => x[0]).join(' ')}...") baru di detik ${w[1].toFixed(1)}; batas ${PAYOFF_MAX} dtk`);
  else out('LOLOS', `langkah/hasil pertama ("${words.slice(payoff, payoff + 6).map((x) => x[0]).join(' ')}...") di detik ${w[1].toFixed(1)}`);
} else if (payoff !== null) out('GAGAL', `payoff ${payoff} di luar daftar kata`);
else if (naskahArg === undefined) {
  if (isKanvas) out('GAGAL', 'storyboard tidak punya "payoff" (indeks kata kalimat Langkah pertama dari naskah). Wajib sejak 16 Des 2026');
  else out('AWAS', 'tidak ada payoff; batas 10 dtk tidak bisa dicek (isi --payoff <indeks>)');
}

// 2. kata penarik setelah hook dan sebelum langkah pertama
const payoffT = payoff !== null && words[payoff] ? words[payoff][1] : Infinity;
const limitT = Math.min(WINDOW, payoffT);
const toks = words.map((w, i) => ({i, n: norm(w[0]), t: w[1]}));
const found = [];
for (const [frasa, jenis] of PENARIK) {
  const parts = frasa.split(' ');
  for (let i = hookEnd + 1; i + parts.length <= toks.length && toks[i].t < limitT; i++) {
    const ok = parts.every((p, k) => {
      const tk = toks[i + k];
      if (p === '*') return /^\d/.test(tk.n) || BULAN.has(tk.n);
      return tk.n === norm(p);
    });
    if (ok) found.push({t: toks[i].t, i, frasa: frasa.replace(' *', ` ${words[i + 1][0]}`), jenis});
  }
}
found.sort((a, b) => a.t - b.t);
if (!found.length) out('LOLOS', `tidak ada kata penarik janji setelah hook dan sebelum ${payoffT === Infinity ? `detik ${WINDOW}` : 'langkah pertama'}`);
for (const f of found) {
  const ctx = words.slice(Math.max(0, f.i - 4), f.i + 8).map((w) => w[0]).join(' ');
  out('GAGAL', `detik ${f.t.toFixed(1)} "${f.frasa}" (${f.jenis}) sebelum langkah pertama: ...${ctx}...`);
}

// 3. hook visual kanvas
if (isKanvas) {
  if (!sb.hook) out('GAGAL', 'storyboard kanvas tanpa blok hook; frame 0 tidak punya kalimat hook dan benda kunci');
  else {
    if (sb.hook.reveal === 'words') out('GAGAL', 'hook.reveal "words": frame 0 hanya berisi satu kata di kartu kosong. Hapus (bawaan "full")');
    else out('LOLOS', 'kalimat hook tampil utuh sejak frame 0 (reveal full)');
    const early = (sb.hook.items ?? []).filter((e) => e.at === undefined || e.at <= 3);
    if (!early.length) out('GAGAL', 'hook tanpa benda kunci di frame 0 (hasil jadi, layar HP asli, harga dicoret, A vs B); separuh bawah layar kosong');
    else out('LOLOS', `benda kunci di frame 0: ${early.map((e) => e.kind + (e.title ? ` "${e.title}"` : e.text ? ` "${e.text}"` : '')).join(', ')}`);
  }
}

// 4. titik rata-rata tonton
if (avg !== null && !Number.isNaN(avg)) {
  const before = words.filter((w) => w[1] < avg).slice(-14).map((w) => w[0]).join(' ');
  const after = words.filter((w) => w[1] >= avg && w[1] < avg + 4).map((w) => w[0]).join(' ');
  console.log(`\nRata-rata tonton ${avg} dtk: ...${before} ||PERGI|| ${after}`);
}

console.log(`\n${fail} gagal, ${warn} awas`);
process.exit(fail ? 1 : 0);
