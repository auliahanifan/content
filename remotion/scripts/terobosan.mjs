#!/usr/bin/env node
// Deteksi video Aulia yang sedang meledak (terobosan), untuk /auto-post langkah 0b dan /belajar.
// Pemakaian:
//   node terobosan.mjs --sekarang <ISO dengan zona> [--akun auliarahmanhf] [--median-tiktok <views>] [--median-ig <views>] [--median-threads <views>] [--kanal <idThreads>] [--rasio 5] [--min 3000] [--jam 72] <berkas>...
// Masukan: hasil instan.ai v3 tiktok profile videos dan/atau v1 instagram user reels milik Aulia, dan/atau
//   Buffer list_posts dengan includeMetrics (post Threads: channelService threads, metrik views)
//   (boleh terbungkus hasil MCP, boleh beberapa berkas). Untuk berkas Buffer, --akun diabaikan: kanal sudah milik Aulia.
// Baseline: --median-tiktok / --median-ig (dari tab Performa, 15 post terakhir platform itu) bila diberikan; bila tidak,
//   median views post di berkas yang umurnya > --jam (post lama lebih adil: views sudah hampir final).
// Keluaran:
//   TEROBOSAN <platform> <id> views=<n> rasio=<x> umur=<jam>j  (exit 0)  : umur ≤ --jam, views ≥ --min, rasio ≥ --rasio
//   NAIK <platform> <id> ...                                          : rasio ≥ 3 tapi belum terobosan (informasi)
//   TIDAK ADA ...                                                     (exit 2)
//   GAGAL ...                                                         (exit 3) berkas kosong, bukan akun Aulia, argumen salah, atau baseline
//     satu platform tidak bisa dihitung dan tidak ada terobosan di platform lain (terobosan tetap exit 0)
import fs from 'node:fs';
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
const gagal = (m) => { console.log(`GAGAL ${m}`); process.exit(3); };
const sekarangArg = opt('--sekarang');
// angka gaya Indonesia: "1.548", "1,5 rb", "2 jt" -> bilangan bulat
const parseViews = (x, nama) => {
  if (x === undefined) return undefined;
  let t = String(x).trim().toLowerCase().replace(/\s+/g, '');
  let k = 1;
  if (/(rb|k)$/.test(t)) { k = 1e3; t = t.replace(/(rb|k)$/, ''); } else if (/(jt|m)$/.test(t)) { k = 1e6; t = t.replace(/(jt|m)$/, ''); }
  t = k > 1 ? t.replace(',', '.') : t.replace(/[.,]/g, '');
  const v = Math.round(Number(t) * k);
  if (!Number.isFinite(v) || v < 10) gagal(`${nama} "${x}" bukan angka views yang masuk akal (≥10)`);
  return v;
};
if (a.includes('--median')) gagal('--median diganti --median-tiktok dan --median-ig (baseline tiap platform berbeda)');
const medianArgs = { tiktok: parseViews(opt('--median-tiktok'), '--median-tiktok'), instagram: parseViews(opt('--median-ig'), '--median-ig'), threads: parseViews(opt('--median-threads'), '--median-threads') };
const rasioMin = Number(opt('--rasio', '5'));
const viewsMin = Number(opt('--min', '3000'));
const jamMaks = Number(opt('--jam', '72'));
const akunArg = opt('--akun', 'auliarahmanhf');
const kanalArg = opt('--kanal'); // id kanal Buffer Threads; post Buffer kanal lain diabaikan // hanya video akun ini yang dihitung (berkas akun lain diabaikan)
if (!sekarangArg || !/[zZ]|[+-]\d\d:?\d\d$/.test(sekarangArg)) gagal('--sekarang wajib, ISO dengan zona (currentTime dari Buffer get_account)');
const now = Date.parse(sekarangArg);
if (Number.isNaN(now)) gagal(`--sekarang "${sekarangArg}" bukan waktu`);
if (!(rasioMin >= 2) || !(viewsMin >= 0) || !(jamMaks > 0)) gagal('--rasio ≥2, --min ≥0, --jam >0');
if (!a.length) gagal('perlu minimal satu berkas hasil instan.ai');

const vids = new Map();
const num = (...xs) => xs.find((x) => Number.isFinite(Number(x)) && x !== null && x !== '' ) ;
for (const f of a) {
  let s;
  try { s = fs.readFileSync(f, 'utf8'); } catch { gagal(`berkas ${f} tidak bisa dibaca`); }
  const i = s.search(/[\[{]/);
  let d; try { d = JSON.parse(s.slice(i)); } catch { try { d = JSON.parse(s.slice(i, s.lastIndexOf('}') + 1)); } catch { console.error(`lewati ${f}: bukan JSON`); continue; } }
  (function walk(o) {
    if (typeof o === 'string' && /^\s*[\[{]/.test(o)) { try { walk(JSON.parse(o)); } catch { /* bukan JSON */ } return; }
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    // Buffer: node post dengan metrics [{type:'views', value}] dan sentAt (hanya Threads; views 0 dilewati karena itu
    // post kembar atau item lanjutan, lihat dates/2026-12-16/riset-threads.md)
    if (o.channelService === 'threads' && Array.isArray(o.metrics) && o.sentAt && (!kanalArg || o.channelId === kanalArg)) {
      const v = o.metrics.find((m) => m.type === 'views');
      if (v && Number(v.value) > 0) vids.set('th:' + o.id, { platform: 'threads', id: o.id, views: Number(v.value), t: Date.parse(o.sentAt), akun: '(buffer)' });
      return;
    }
    // TikTok: aweme dengan statistics.play_count
    if (o.aweme_id && o.statistics && o.statistics.play_count !== undefined) {
      vids.set('tt:' + o.aweme_id, { platform: 'tiktok', id: o.aweme_id, views: Number(o.statistics.play_count), t: Number(o.create_time) * 1000, akun: o.author?.unique_id });
      return;
    }
    // Instagram: media dengan play_count / ig_play_count / video_view_count dan taken_at
    const igViews = num(o.ig_play_count, o.play_count, o.video_view_count, o.view_count);
    const igT = num(o.taken_at, o.taken_at_timestamp);
    if ((o.code || o.shortcode || o.pk) && igViews !== undefined && igT !== undefined) {
      const id = o.code || o.shortcode || String(o.pk);
      vids.set('ig:' + id, { platform: 'instagram', id, views: Number(igViews), t: Number(igT) * 1000, akun: o.user?.username || o.owner?.username });
      return;
    }
    Object.values(o).forEach(walk);
  })(d);
}
const terbaca = [...vids.values()].filter((v) => Number.isFinite(v.views) && Number.isFinite(v.t) && v.t > 0);
if (!terbaca.length) gagal('tidak ada post terbaca; berkas bukan profil TikTok/Instagram instan.ai atau list_posts Buffer Threads (dengan includeMetrics), atau kosong');
const milik = (v) => v.akun === '(buffer)' || (v.akun && v.akun.toLowerCase() === akunArg.toLowerCase());
const lain = terbaca.filter((v) => !milik(v));
if (lain.length) console.error(`abaikan ${lain.length} video yang bukan milik @${akunArg} atau tanpa nama akun (${[...new Set(lain.map((v) => v.akun ? '@' + v.akun : 'tanpa akun'))].join(', ')})`);
const all = terbaca.filter(milik);
if (!all.length) gagal(`tidak ada video milik @${akunArg} di berkas`);

const median = (xs) => { const s = [...xs].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
let hasil = 0;
let gagalPlatform = 0;
for (const platform of ['tiktok', 'instagram', 'threads']) {
  const pv = all.filter((v) => v.platform === platform);
  if (!pv.length) continue;
  const umur = (v) => (now - v.t) / 3600e3;
  const lama = pv.filter((v) => umur(v) > jamMaks).map((v) => v.views);
  const mArg = medianArgs[platform];
  let base = mArg !== undefined ? mArg : (lama.length >= 3 ? median(lama) : NaN);
  if (!(base > 0)) {
    console.log(`GAGAL ${platform}: baseline tidak bisa dihitung (${lama.length} post lebih tua dari ${jamMaks} jam di berkas); beri --median-${platform === 'instagram' ? 'ig' : platform} dari tab Performa`);
    gagalPlatform++;
    continue;
  }
  base = Math.max(base, 100); // akun kecil: hindari rasio palsu dari median puluhan
  console.log(`${platform}: ${pv.length} post, baseline ${Math.round(base)} views${mArg !== undefined ? ' (tab Performa)' : ` (median ${lama.length} post >${jamMaks} jam)`}`);
  for (const v of pv.sort((x, y) => y.views - x.views)) {
    const r = v.views / base;
    const u = umur(v);
    const ket = `${platform} ${v.id} views=${v.views} rasio=${r.toFixed(1)} umur=${Math.round(u)}j`;
    if (u <= jamMaks && u >= 0 && v.views >= viewsMin && r >= rasioMin) { console.log(`TEROBOSAN ${ket}`); hasil++; }
    else if (u <= jamMaks && u >= 0 && r >= 3) console.log(`NAIK ${ket}`);
  }
}
if (!hasil && gagalPlatform) process.exit(3);
if (!hasil) { console.log(`TIDAK ADA terobosan (umur ≤${jamMaks} jam, ≥${viewsMin} views, rasio ≥${rasioMin})`); process.exit(2); }
process.exit(0);
