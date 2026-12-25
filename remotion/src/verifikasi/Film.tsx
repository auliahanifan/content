import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Abs, Arrow, C, Card, Code, Ctx, In, MONO, SANS, Title, prog, useAt, useNow, type FilmProps} from '../formal/lib';

const TS = ['function hargaAkhir(harga, diskon) {', '  return harga - diskon', '}'];
const TSFIX = ['function hargaAkhir(harga, diskon) {', '  if (diskon > harga) return 0', '  return harga - diskon', '}'];
const G = '#5DB184', R = '#E46A6A';

const Mark: React.FC<{bad?: boolean; s?: number}> = ({bad, s = 56}) => (
  <svg width={s} height={s} viewBox="0 0 52 52" style={{flex: 'none'}}><circle cx="26" cy="26" r="26" fill={bad ? C.bad : C.ok} />
    <path d={bad ? 'M17 17L35 35M35 17L17 35' : 'M15 27L23 35L38 18'} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* Peta: satu titik = satu pasangan harga dan diskon (0-200 ribu). Dipakai ulang di semua bagian. */
type Dot = {h: number; d: number; t: number; bad?: boolean; label?: string; hollow?: boolean; left?: boolean};
const Peta: React.FC<{x: number; y: number; s: number; t: number; out?: number; dots?: Dot[]; aman?: number; bug?: number; fix?: number; names?: boolean}> = ({x, y, s, t, out, dots = [], aman = 1e9, bug = 1e9, fix = 1e9, names = true}) => {
  const now = useNow();
  const X = (h: number) => (h / 200) * s, Y = (d: number) => s - (d / 200) * s;
  const pa = prog(now, aman, 0.7), pb = prog(now, bug, 0.7), pf = prog(now, fix, 0.7);
  const f = s / 640;
  return <Abs x={x} y={y} w={s} h={s}><In t={t} out={out} y={0}>
    <svg width={s} height={s} style={{overflow: 'visible', display: 'block'}}>
      <rect width={s} height={s} fill="#fff" />
      <path d={`M0 ${s}L${s} ${s}L${s} 0Z`} fill={G} opacity={pa * 0.55} />
      <path d={`M0 ${s}L0 0L${s} 0Z`} fill={R} opacity={pb * (1 - pf) * 0.55} />
      <path d={`M0 ${s}L0 0L${s} 0Z`} fill={G} opacity={pf * 0.55} />
      <path d={`M0 ${s}L${s} 0`} stroke={C.ink} strokeWidth={4} opacity={Math.max(pa, pb)} />
      <path d={`M0 0V${s}H${s}`} stroke={C.ink} strokeWidth={4} fill="none" />
      {dots.map((q, i) => { const p = prog(now, q.t, 0.3); const c = q.bad ? C.bad : C.ok; return <g key={i} opacity={p}>
        <circle cx={X(q.h)} cy={Y(q.d)} r={(q.label ? 15 : 9) * p * Math.max(f, 0.8)} fill={q.hollow ? '#fff' : c} stroke={c} strokeWidth={q.hollow ? 5 : 0} />
        {q.label && <text x={X(q.h) + (q.left ? -26 : 26)} y={Y(q.d) + 10} textAnchor={q.left ? 'end' : 'start'} fontSize={28} fontWeight={700} fill={C.ink} fontFamily={SANS}>{q.label}</text>}</g>; })}
      {names && <>
        <text x={s * 0.66} y={s * 0.76} textAnchor="middle" fontSize={34 * f} fontWeight={800} fill={C.ink} opacity={pa} fontFamily={SANS}><tspan x={s * 0.66}>diskon ≤ harga</tspan><tspan x={s * 0.66} dy={42 * f}>hasil 0 atau lebih</tspan></text>
        <text textAnchor="middle" y={s * 0.24} fontSize={34 * f} fontWeight={800} fill={C.ink} opacity={pb} fontFamily={SANS}><tspan x={s * 0.34}>diskon &gt; harga</tspan><tspan x={s * 0.34} dy={42 * f}>{now > fix ? 'hasil 0' : 'hasil minus'}</tspan></text></>}
      <text x={s / 2} y={s + 44} textAnchor="middle" fontSize={28} fill={C.mute} fontWeight={700} fontFamily={SANS}>harga →</text>
      <text transform={`translate(-22 ${s / 2}) rotate(-90)`} textAnchor="middle" fontSize={28} fill={C.mute} fontWeight={700} fontFamily={SANS}>diskon →</text>
    </svg></In></Abs>;
};
const PX = 1130, PY = 250, PS = 680;

const Hitung: React.FC<{t: number; a: string; b: string; c: string; bad?: boolean; tc: number}> = ({t, a, b, c, bad, tc}) => (
  <In t={t} style={{marginBottom: 26}}><Card style={{display: 'flex', alignItems: 'center', gap: 34, padding: '30px 40px', fontSize: 50, fontWeight: 700}}>
    <span>{a}</span><span style={{color: C.mute}}>dikurangi</span><span>{b}</span><span style={{color: C.mute}}>=</span>
    <In t={tc} y={0} style={{display: 'flex', gap: 24, alignItems: 'center', marginLeft: 'auto', fontWeight: 800, fontSize: 62, color: bad ? C.bad : C.ok}}>{c}<Mark bad={bad} s={62} /></In></Card></In>
);

/* 0 */
const Bug: React.FC = () => { const at = useAt(); return <>
  <Title t={-1}>Diskonnya kebesaran, harganya jadi minus</Title>
  <Abs x={110} y={250} w={1700}><In t={-1}><Code name="harga.ts (tipe datanya disembunyikan supaya ringkas)" lines={TS} size={50} /></In></Abs>
  <Abs x={110} y={620} w={1700}>
    <Hitung t={-1} tc={at(0, 'hasilnya delapan')} a="100.000" b="20.000" c="80.000" />
    <Hitung t={at(0, 'Tapi kalau')} tc={at(0, 'Hasilnya minus')} a="100.000" b="150.000" c="-50.000" bad /></Abs>
</>; };

/* 1 */
const Tanya: React.FC = () => { const at = useAt(); const q: [string, number][] = [['Apa bedanya unit test dengan formal verification?', at(1, 'Apa bedanya')], ['Bagaimana caranya di TypeScript?', at(1, 'Bagaimana caranya')], ['Selain itu, ada cara memeriksa apa lagi?', at(1, 'Dan selain')]];
  return <><Title t={at(1)}>Satu fungsi, tiga pertanyaan</Title>
    <Abs x={110} y={280} w={1700}><In t={at(1)} out={q[0][1] - 0.1}><Code name="harga.ts" lines={TS} size={50} /></In></Abs>
    <Abs x={110} y={280} w={1700}>{q.map(([s, t], i) => <In key={s} t={t} style={{marginBottom: 32}}><Card style={{display: 'flex', gap: 44, alignItems: 'center', padding: '42px 48px', fontSize: 54, fontWeight: 800}}><span style={{color: C.hp}}>{i + 1}</span>{s}</Card></In>)}</Abs></>; };

/* 2-3 */
const Unit: React.FC = () => { const at = useAt(); const z = at(3); const c1 = at(2, 'Harga seratus');
  const row = (t: number, a: string, b: string, col?: string) => <In t={t} style={{marginBottom: 22}}><Card style={{padding: '24px 36px'}}><div style={{fontSize: 32, color: C.mute}}>{a}</div><div style={{fontSize: 46, fontWeight: 800, marginTop: 4, color: col}}>{b}</div></Card></In>;
  return <>
    <Title t={at(2)} out={z}>Unit test: pilih contoh, cocokkan jawabannya</Title>
    <Title t={z + 0.2}>Unit test hanya tahu contoh yang kita tulis</Title>
    <Abs x={110} y={250} w={880}>
      {row(at(2, 'Kita pilih'), 'Contoh yang kita pilih', 'harga 100.000, diskon 20.000')}
      {row(at(2, 'harus delapan'), 'Jawaban yang benar, kita tulis sendiri', '80.000')}
      {row(at(2, 'Komputer menjalankan'), 'Hasil fungsi', '80.000')}
      <In t={at(2, 'Cocok')}><div style={{display: 'flex', alignItems: 'center', gap: 24, background: C.okBg, borderRadius: 16, padding: '26px 36px', fontSize: 46, fontWeight: 800, color: C.ok}}><Mark />Cocok, tesnya hijau</div></In></Abs>
    <Peta x={PX} y={PY} s={PS} t={c1} dots={[{h: 100, d: 20, t: c1 + 0.4, label: 'contoh kita'}, {h: 100, d: 150, t: at(3, 'contoh diskon'), bad: true, hollow: true, label: 'lupa dites'}]} />
    <Abs x={PX - 60} y={990} w={PS + 120}><In t={c1 + 0.8} style={{fontSize: 30, color: C.mute, textAlign: 'center'}}>Satu titik = satu pasangan harga dan diskon</In></Abs>
  </>; };

/* 4-6 */
const Formal: React.FC = () => { const at = useAt(); const b = at(5), k1 = at(5, 'Kelompok pertama'), k2 = at(5, 'Kelompok kedua'), f = at(6);
  const kel = (t: number, n: string, a: string, r: string, bad: boolean, out?: number) => <In t={t} out={out} style={{marginBottom: 26}}><Card style={{padding: '30px 36px', background: bad ? C.badBg : C.okBg, borderColor: bad ? C.bad : C.ok, display: 'flex', alignItems: 'center', gap: 30}}><Mark bad={bad} s={68} /><div><div style={{fontSize: 34, color: C.mute}}>{n}</div><div style={{fontSize: 42, fontWeight: 800, marginTop: 4}}>{a}</div><div style={{fontSize: 38, marginTop: 4}}>{r}</div></div></Card></In>;
  return <>
    <Title t={at(4)} out={b}>Formal verification: tulis aturannya</Title>
    <Title t={b + 0.2} out={f}>Bagi semua angka jadi dua kelompok</Title>
    <Title t={f + 0.2} out={at(6, 'Semua angka')}>Perbaiki kelompok yang salah</Title>
    <Title t={at(6, 'Semua angka') + 0.2}>Terbukti untuk semua angka</Title>
    <Abs x={110} y={280} w={900}><In t={at(4, 'Harga akhir')} out={k1 - 0.2}><Card style={{padding: '44px 48px', borderColor: C.ink}}><div style={{fontSize: 34, color: C.mute}}>Aturan</div><div style={{fontSize: 58, fontWeight: 800, lineHeight: 1.25, marginTop: 10}}>Harga akhir tidak boleh kurang dari 0</div><div style={{fontSize: 40, color: C.mute, marginTop: 18}}>berapa pun harga dan diskonnya</div></Card></In></Abs>
    <Abs x={110} y={680} w={900}><In t={at(5, 'angkanya tidak')} out={k1 - 0.2} style={{fontSize: 42, lineHeight: 1.45}}>Angkanya tidak dicoba satu per satu.<br /><b>Semua kemungkinan dibagi dulu.</b></In></Abs>
    <Abs x={110} y={270} w={900}>{kel(k1, 'Kelompok 1', 'diskon tidak lebih besar dari harga', 'Hasilnya pasti 0 atau lebih', false, f)}{kel(k2, 'Kelompok 2', 'diskon lebih besar dari harga', 'Hasilnya pasti minus', true, f)}</Abs>
    <Abs x={110} y={250} w={900}><In t={f + 0.2}><Code name="harga.ts, setelah diperbaiki" lines={TSFIX} size={37} marks={[{line: 1, t: at(6, 'Kalau diskonnya'), color: C.mark}]} /></In></Abs>
    <Abs x={110} y={610} w={900}>
      <In t={at(6, 'Kelompok kedua')} style={{marginBottom: 22}}><div style={{display: 'flex', gap: 24, alignItems: 'center', fontSize: 42, fontWeight: 700}}><Mark />Kelompok 1 aman, kelompok 2 aman</div></In>
      <In t={at(6, 'Semua angka')} style={{marginBottom: 22}}><div style={{display: 'flex', gap: 24, alignItems: 'center', fontSize: 42, fontWeight: 700}}><Mark />Tidak ada angka di luar keduanya</div></In>
      <In t={at(6, 'Jadi aturannya')}><div style={{background: C.ok, color: '#fff', borderRadius: 16, padding: '28px 36px', fontSize: 46, fontWeight: 800}}>Hasilnya tidak mungkin minus</div></In></Abs>
    <Peta x={PX} y={PY} s={PS} t={at(4)} aman={k1 + 0.3} bug={k2 + 0.3} fix={at(6, 'Kelompok kedua')} />
    <Abs x={PX} y={990} w={PS}><In t={at(4) + 0.6} style={{fontSize: 26, color: C.mute, textAlign: 'center'}}>harga dan diskon: bilangan bulat mulai dari 0</In></Abs>
  </>; };

/* 7 */
const Beda: React.FC = () => { const at = useAt(); const a = at(7, 'Unit test'), b = at(7, 'Formal verification');
  const h = (x: number, t: number, n: string, s: string) => <Abs x={x} y={240} w={820}><In t={t}><div style={{fontSize: 50, fontWeight: 800}}>{n}</div><div style={{fontSize: 40, color: C.mute, marginTop: 4}}>{s}</div></In></Abs>;
  return <><Title t={at(7)}>Bedanya di sini</Title>
    {h(150, a, 'Unit test', '“Contoh ini benar”')}{h(1030, b, 'Formal verification', '“Aturan ini benar untuk semua”')}
    <Peta x={150} y={400} s={540} t={a} dots={[{h: 100, d: 20, t: a + 0.4, label: 'contoh kita'}]} />
    <Peta x={1030} y={400} s={540} t={b} aman={b + 0.3} bug={b + 0.5} fix={b + 0.5} names={false} /></>; };

/* 8-10 */
const DF = (fix: boolean) => ['function HargaAkhir(harga: nat, diskon: nat): int', '  ensures HargaAkhir(harga, diskon) >= 0', '{', fix ? '  if diskon > harga then 0 else harga - diskon' : '  harga - diskon', '}'];
const Dafny: React.FC = () => { const at = useAt(); const now = useNow(); const z = at(9), fx = at(9, 'Setelah fungsinya'), g = at(10); const ens = at(8, 'ditambah satu');
  const flow: [string, string, number][] = [['Dafny', 'fungsi yang terbukti', g + 0.2], ['JavaScript', 'hasil terjemahan', at(10, 'menerjemahkannya')], ['TypeScript', 'kode aplikasi Anda', at(10, 'Kode TypeScript')]];
  return <>
    <Title t={at(8)} out={at(8, 'Salah satu')}>TypeScript belum punya alat bawaannya</Title>
    <Title t={at(8, 'Salah satu') + 0.2} out={z}>Tulis bagian penting dengan bahasa Dafny</Title>
    <Title t={z + 0.2} out={fx}>Versi lama: Dafny menolak</Title><Title t={fx + 0.2} out={g}>Setelah diperbaiki: Dafny menerima</Title>
    <Title t={g + 0.2}>Hasilnya dipanggil dari TypeScript</Title>
    <Abs x={110} y={400} w={1700}><In t={at(8, 'TypeScript belum')} out={at(8, 'Salah satu') - 0.1} style={{display: 'flex', gap: 40}}><Card style={{flex: 1}}><div style={{fontSize: 48, fontWeight: 800}}>TypeScript memeriksa tipe</div><div style={{fontSize: 40, color: C.mute, marginTop: 10}}>“harga harus angka”</div></Card><Card style={{flex: 1}}><div style={{fontSize: 48, fontWeight: 800}}>Yang mau kita buktikan</div><div style={{fontSize: 40, color: C.mute, marginTop: 10}}>“hasilnya tidak boleh minus”</div></Card></In></Abs>
    <Abs x={110} y={250} w={1700}><In t={at(8, 'Salah satu')} out={g}><Code name="Harga.dfy" size={46} lines={DF(now >= fx)} marks={[{line: 1, t: ens, color: C.mark, out: fx}, {line: 3, t: fx, color: '#5DB184'}]} /></In></Abs>
    <Abs x={110} y={750} w={1700}><In t={at(8, 'Bentuknya')} out={z} style={{fontSize: 42, lineHeight: 1.5}}><b style={{fontFamily: MONO}}>nat</b> = bilangan bulat mulai dari 0<br /><In t={ens} y={0}><b style={{fontFamily: MONO}}>ensures</b> = aturan yang harus selalu benar</In></In></Abs>
    <Abs x={110} y={750} w={1700}><In t={z + 0.3} out={fx}><div style={{background: C.badBg, borderRadius: 16, padding: '34px 40px', display: 'flex', gap: 32, alignItems: 'center'}}><Mark bad s={76} /><div><div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700}}>a postcondition could not be proved</div><div style={{fontSize: 38, marginTop: 6}}>Artinya: aturannya tidak bisa dibuktikan</div></div></div></In></Abs>
    <Abs x={110} y={750} w={1700}><In t={at(9, 'Dafny menerima')} out={g}><div style={{background: C.okBg, borderRadius: 16, padding: '34px 40px', display: 'flex', gap: 32, alignItems: 'center'}}><Mark s={76} /><div><div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700}}>1 verified, 0 errors</div><div style={{fontSize: 38, marginTop: 6}}>Artinya: aturannya terbukti</div></div></div></In></Abs>
    <svg style={{position: 'absolute', inset: 0, width: 1920, height: 1080}}><Arrow t={flow[1][2]} d="M625 400L695 400M677 382L695 400L677 418" w={6} /><Arrow t={flow[2][2]} d="M1225 400L1295 400M1277 382L1295 400L1277 418" w={6} /></svg>
    {flow.map(([a, b, t], i) => <Abs key={a} x={110 + i * 600} y={290} w={500}><In t={t}><Card style={{height: 220, padding: 38, background: i === 0 ? C.okBg : '#fff', borderColor: i === 0 ? C.ok : C.line}}><div style={{fontSize: 52, fontWeight: 800}}>{a}</div><div style={{fontSize: 38, color: C.mute, marginTop: 10}}>{b}</div></Card></In></Abs>)}
    <Abs x={110} y={610} w={1700}><In t={at(10, 'Tapi ingat')}><div style={{fontSize: 46, fontWeight: 800}}>Yang terbukti hanya fungsi itu</div></In>
      <In t={at(10, 'Tampilan')} style={{display: 'flex', gap: 30, marginTop: 30}}>{['Tampilan', 'API', 'Database'].map((s) => <Card key={s} style={{flex: 1, fontSize: 44, fontWeight: 700}}>{s}<div style={{fontSize: 34, color: C.mute, marginTop: 6}}>tetap perlu dites</div></Card>)}</In></Abs>
  </>; };

/* 11 */
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const ACAK = Array.from({length: 90}, () => ({h: 6 + rnd() * 188, d: 6 + rnd() * 188}));
const Cepat: React.FC = () => { const at = useAt(); const r = at(11, 'komputer mencoba'), n = at(11, 'dia menemukan');
  return <><Title t={at(11)} out={at(11, 'Ini belum')}>Jalan tengah: fast-check</Title><Title t={at(11, 'Ini belum') + 0.2}>Belum jadi bukti, tapi jauh lebih luas</Title>
    <Abs x={110} y={260} w={900}>
      <In t={at(11, 'Kita tetap')} style={{marginBottom: 28}}><Card style={{padding: '34px 40px'}}><div style={{fontSize: 34, color: C.mute}}>Kita menulis aturan</div><div style={{fontSize: 46, fontWeight: 800, marginTop: 6}}>hasil tidak boleh minus</div></Card></In>
      <In t={r} style={{marginBottom: 28}}><Card style={{padding: '34px 40px'}}><div style={{fontSize: 34, color: C.mute}}>Komputer mencoba</div><div style={{fontSize: 46, fontWeight: 800, marginTop: 6}}>banyak angka acak</div></Card></In>
      <In t={n}><div style={{background: C.badBg, borderRadius: 16, padding: '34px 40px'}}><div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.bad}}>Counterexample: [0,1]</div><div style={{fontSize: 40, marginTop: 8}}>harga 0, diskon 1, hasilnya -1</div></div></In></Abs>
    <Peta x={PX} y={PY} s={PS} t={at(11)} dots={ACAK.map((q, i) => ({...q, bad: q.d > q.h, t: r + 0.4 + i * 0.03}))} />
    <Abs x={PX} y={990} w={PS}><In t={r} style={{fontSize: 26, color: C.mute, textAlign: 'center'}}>Ilustrasi: merah berarti melanggar aturan</In></Abs></>; };

/* 12-13 */
const Lain: React.FC = () => { const at = useAt(); const z = at(13);
  const it: [string, string, string, number][] = [['Pemeriksa tipe', 'hargaAkhir("100000", 20_000)', 'Harga diisi teks, padahal harusnya angka', at(12, 'Pemeriksa tipe')], ['Code review', '“Memangnya diskon boleh lebih besar dari harga?”', 'Ditanyakan oleh manusia', at(12, 'Code review')], ['Tes', '100.000 dan 20.000 → 80.000', 'Mencoba beberapa contoh', at(12, 'Tes')], ['Validasi', 'diskon 150.000 → ditolak', 'Diperiksa waktu aplikasi berjalan', at(12, 'Validasi')]];
  return <><Title t={at(12)} out={z}>Cara lain untuk memeriksa fungsi yang sama</Title><Title t={z + 0.2}>Semuanya verification</Title>
    <Abs x={110} y={250} w={1700}><In t={at(12)} out={it[0][3] - 0.1}><Code name="harga.ts" lines={TS} size={50} /></In></Abs>
    {it.map(([a, b, c, t], i) => <Abs key={a} x={110 + (i % 2) * 865} y={240 + Math.floor(i / 2) * 292} w={835}><In t={t}><Card style={{height: 264, padding: '30px 36px'}}><div style={{fontSize: 46, fontWeight: 800}}>{a}</div><div style={{fontSize: 34, marginTop: 12, fontFamily: i === 0 ? MONO : SANS, fontWeight: 700, color: C.hp, lineHeight: 1.3}}>{b}</div><div style={{fontSize: 34, color: C.mute, marginTop: 10}}>{c}</div></Card></In></Abs>)}
    <Abs x={110} y={830} w={1700}><In t={at(13, 'Formal verification')}><div style={{background: C.code, color: '#fff', borderRadius: 16, padding: '34px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={{fontSize: 46, fontWeight: 800}}>Formal verification</span><span style={{fontSize: 38, color: '#C4CDDC'}}>paling ketat, paling banyak usahanya</span></div></In></Abs></>; };

/* 14 */
const Akhir: React.FC = () => { const at = useAt(); const z = at(14, 'Kalau mau'), a = at(14, 'Tes mencoba'), b = at(14, 'Formal verification membuktikan');
  const r: [string, string, number][] = [['Kode sehari-hari', 'pemeriksa tipe, review, unit test', at(14, 'Untuk kode')], ['Hitungan uang', 'tambah fast-check', at(14, 'Untuk hitungan')], ['Salah sedikit, akibatnya besar', 'pertimbangkan formal verification', at(14, 'Kalau salah')]];
  return <><Title t={at(14)} out={z}>Mulai dari mana?</Title><Title t={z + 0.2}>Ingat satu hal ini</Title>
    <Abs x={110} y={270} w={1700}>{r.map(([x, y, t]) => <In key={x} t={t} out={z} style={{marginBottom: 30}}><Card style={{padding: '38px 44px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={{fontSize: 46, fontWeight: 800}}>{x}</span><span style={{fontSize: 42, color: C.mute}}>{y}</span></Card></In>)}</Abs>
    <Abs x={110} y={290} w={1700}><In t={a} style={{marginBottom: 40}}><Card style={{padding: '60px 64px', fontSize: 78, fontWeight: 800}}>Tes mencoba contoh.</Card></In>
      <In t={b}><div style={{background: C.code, color: '#fff', borderRadius: 16, padding: '60px 64px', fontSize: 78, fontWeight: 800, lineHeight: 1.2}}>Formal verification membuktikan aturan.</div></In></Abs></>; };

const SCENES: [number, React.FC, number][] = [[0, Bug, 0], [1, Tanya, 0], [2, Unit, 1], [4, Formal, 2], [7, Beda, 2], [8, Dafny, 3], [11, Cepat, 3], [12, Lain, 4], [14, Akhir, 5]];
const CH = ['Contoh', 'Unit test', 'Formal verification', 'Di TypeScript', 'Cara lain', 'Mulai dari mana'];
const Stage: React.FC<{start: number; end: number; children: React.ReactNode}> = ({start, end, children}) => { const now = useNow();
  return now < start || now >= end ? null : <AbsoluteFill style={{opacity: 1 - prog(now, end - 0.22, 0.2)}}>{children}</AbsoluteFill>; };
const Head: React.FC = () => { const at = useAt(); const now = useNow(); const cur = [...SCENES].reverse().find(([p]) => now >= at(p) - 0.2)?.[2] ?? 0;
  return <Abs x={110} y={52} w={1700} style={{display: 'flex', gap: 44, fontSize: 26}}>{CH.map((c, k) => <span key={c} style={{fontWeight: k === cur ? 800 : 500, color: k === cur ? C.ink : '#6B7588'}}>{c}</span>)}</Abs>; };
export const Film: React.FC<FilmProps> = (props) => (
  <Ctx.Provider value={props}><AbsoluteFill style={{background: C.bg, color: C.ink, fontFamily: SANS, fontWeight: 500}}>
    {props.paras.length > 0 && <><Head />{SCENES.map(([p, S], k) => <Stage key={p} start={k ? props.paras[p].start - 0.2 : -1} end={k + 1 < SCENES.length ? props.paras[SCENES[k + 1][0]].start - 0.2 : props.total + 1}><S /></Stage>)}<Audio src={staticFile('tts/final.mp3')} /></>}
  </AbsoluteFill></Ctx.Provider>
);
