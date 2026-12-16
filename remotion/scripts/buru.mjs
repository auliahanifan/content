#!/usr/bin/env node
// Penyaring hasil pencarian TikTok instan.ai untuk /ide-konten --buru.
// Pemakaian: node buru.mjs [--min 100000] [--bahasa id] [--hari 90] <file hasil pencarian>...
// Masukan: berkas hasil mcp__instan__v1_tiktok_search_keyword (boleh beberapa, boleh berisi teks lain di depan JSON).
// Keluaran: satu baris per video unik yang lolos, urut views menurun:
//   views | follower | detik | share | simpan | tanggal | @akun | url | 130 karakter caption
// Disaring: bahasa caption (desc_language), bukan iklan/paid partnership/affiliate, umur ≤ --hari, views ≥ --min.
import fs from 'node:fs';
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
const min = Number(opt('--min', '100000'));
const bahasa = opt('--bahasa', 'id');
const hari = Number(opt('--hari', '90'));
if (!a.length) { console.error('perlu minimal satu berkas hasil pencarian'); process.exit(1); }
const now = Date.now();
const seen = new Map();
let total = 0;
for (const f of a) {
  const s = fs.readFileSync(f, 'utf8');
  const i = s.indexOf('{');
  let d; try { d = JSON.parse(s.slice(i, s.lastIndexOf('}') + 1)); } catch { console.error(`lewati ${f}: bukan JSON`); continue; }
  // cari search_item_list di mana pun, termasuk di dalam string JSON (hasil MCP terbungkus)
  const lists = [];
  (function walk(o) {
    if (typeof o === 'string' && /^\s*[\[{]/.test(o)) { try { walk(JSON.parse(o)); } catch { /* bukan JSON */ } return; }
    if (Array.isArray(o)) return o.forEach(walk);
    if (o && typeof o === 'object') { if (Array.isArray(o.search_item_list)) lists.push(o.search_item_list); else Object.values(o).forEach(walk); }
  })(d);
  for (const it of lists.flat()) {
    const v = it.aweme_info || it; total++;
    const st = v.statistics || {};
    const t = v.create_time_utc ? Date.parse(v.create_time_utc) : (v.create_time || 0) * 1000;
    if (v.is_ad || v.is_paid_partnership || v.is_eligible_for_commission) continue;
    if (bahasa !== 'semua' && v.desc_language !== bahasa) continue;
    if (!(st.play_count >= min)) continue;
    if (t && now - t > hari * 86400e3) continue;
    seen.set(v.aweme_id, {
      views: st.play_count, fol: v.author?.follower_count ?? '', dtk: Math.round((v.video?.duration || 0) / 1000),
      share: st.share_count ?? '', simpan: st.collect_count ?? '', tgl: t ? new Date(t).toISOString().slice(0, 10) : '',
      akun: v.author?.unique_id || '', url: v.url || '', desc: String(v.desc || '').replace(/\s+/g, ' ').slice(0, 130),
    });
  }
}
if (!total) { console.log('GAGAL tidak ada video terbaca; berkas bukan hasil pencarian TikTok instan.ai atau pencarian kosong'); process.exit(3); }
const rows = [...seen.values()].sort((x, y) => y.views - x.views);
console.log(`dibaca ${total} video, lolos ${rows.length} (bahasa ${bahasa}, ≥${min} views, ≤${hari} hari, tanpa iklan/affiliate)`);
for (const r of rows) console.log([r.views, r.fol, r.dtk, r.share, r.simpan, r.tgl, '@' + r.akun, r.url, r.desc].join(' | '));
