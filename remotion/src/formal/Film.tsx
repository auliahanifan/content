import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolateColors, staticFile} from 'remotion';
import {Abs, Arrow, C, Card, Code, Ctx, In, MONO, SANS, Title, prog, useAt, useNow, type FilmProps} from './lib';

const PY = ['def tarik(jumlah):', '    global saldo', '    if saldo >= jumlah:', '        saldo -= jumlah', '        return "berhasil"', '    return "ditolak"'];
const rp = (n: number) => (n < 0 ? '-' : '') + 'Rp' + Math.abs(n).toLocaleString('id-ID');
const svg: React.CSSProperties = {position: 'absolute', inset: 0, width: 1920, height: 1080, overflow: 'visible'};

/* 0-1: bug yang lolos tes */
const Hook: React.FC = () => {
  const at = useAt(); const now = useNow();
  const minus = at(0, 'dan sekarang saldonya');
  const a = at(1);
  return <>
    <Title t={-1} out={a}>Semua tes lolos, tetapi saldonya bisa minus</Title>
    <Title t={a + 0.2}>Formal verification: memeriksa dengan logika matematika</Title>
    <In t={-1} out={a}>
      <Abs x={110} y={270} w={940}><Code name="tarik.py" lines={PY} size={46} /></Abs>
      <Abs x={1100} y={270} w={710}>
        <Card style={{padding: '36px 40px'}}>
          <div style={{fontSize: 28, color: C.mute}}>Hasil tes</div>
          <div style={{fontFamily: MONO, fontSize: 72, fontWeight: 700, color: C.ok, marginTop: 6}}>3 passed</div>
        </Card>
        <Card style={{marginTop: 28, padding: '36px 40px', borderColor: now > minus ? C.bad : C.line, background: now > minus ? C.badBg : C.card}}>
          <div style={{fontSize: 28, color: C.mute}}>Saldo setelah dua penarikan bersamaan</div>
          <div style={{fontSize: 92, fontWeight: 800, letterSpacing: -3, color: C.bad, marginTop: 4}}>{rp(-100000)}</div>
        </Card>
      </Abs>
    </In>
    <Abs x={110} y={400} w={1700}><In t={a + 0.6} out={at(1, 'Tes biasa') - 0.1} style={{display: 'flex', alignItems: 'center', gap: 34}}>
      {[['Program', 'yang mau diperiksa'], ['Logika matematika', 'yang memeriksa'], ['Terbukti', 'atau ketahuan salahnya']].map(([h, d], n) => <React.Fragment key={h}>{n > 0 && <div style={{fontSize: 60, color: C.mute}}>→</div>}<Card style={{flex: 1, height: 230, padding: 36}}><div style={{fontSize: 46, fontWeight: 800}}>{h}</div><div style={{fontSize: 34, color: C.mute, marginTop: 12}}>{d}</div></Card></React.Fragment>)}</In></Abs>
    <Compare t={at(1, 'Tes biasa')} t2={at(1, 'Formal verification memeriksa')} />
  </>;
};
const Compare: React.FC<{t: number; t2: number}> = ({t, t2}) => {
  const now = useNow();
  const grid = (all: boolean, t0: number) => (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 34px)', gap: 12, justifyContent: 'center', marginTop: 36}}>
      {Array.from({length: 128}, (_, i) => {
        const pick = all || [19, 58, 101].includes(i);
        const p = pick ? prog(now, t0 + 0.4 + (all ? i * 0.02 : i * 0.012), 0.2) : 0;
        const bad = all && i === 76;
        return <div key={i} style={{width: 34, height: 34, borderRadius: 8, background: interpolateColors(p, [0, 1], ['#DDE2EA', bad ? C.bad : '#5DB184'])}} />;
      })}
    </div>
  );
  return <>
    <Abs x={110} y={270} w={820}><In t={t}><Card style={{height: 660}}><b style={{fontSize: 42}}>Tes biasa</b><div style={{fontSize: 32, color: C.mute, marginTop: 6}}>mencoba beberapa contoh</div>{grid(false, t)}</Card></In></Abs>
    <Abs x={990} y={270} w={820}><In t={t2}><Card style={{height: 660}}><b style={{fontSize: 42}}>Formal verification</b><div style={{fontSize: 32, color: C.mute, marginTop: 6}}>memeriksa semua kemungkinan di dalam model</div>{grid(true, t2)}</Card></In></Abs>
  </>;
};

/* 2-3: kode dan tes */
const Kode: React.FC = () => {
  const at = useAt();
  const tests: [string, string, number][] = [
    ['Saldo cukup', 'berhasil', at(3, 'Saldo cukup')],
    ['Saldo kurang', 'ditolak', at(3, 'Saldo kurang')],
    ['Ditarik dua kali berturut-turut', 'yang kedua ditolak', at(3, 'Ditarik dua kali')],
  ];
  return <>
    <Title t={at(2)} out={at(3)}>Fungsinya cuma mengecek, lalu mengurangi</Title>
    <Title t={at(3) + 0.2}>Tiga tes, semuanya lolos</Title>
    <Abs x={110} y={270} w={940}><In t={at(2)}><Code name="tarik.py" lines={PY} size={46} marks={[
      {line: 2, t: at(2, 'mengecek'), out: at(2, 'Kalau cukup')}, {line: 3, t: at(2, 'Kalau cukup'), out: at(2, 'Kalau tidak')}, {line: 5, t: at(2, 'Kalau tidak'), out: at(3)}]} /></In></Abs>
    <Abs x={1100} y={270} w={710}>
      {tests.map(([a, b, t]) => <In key={a} t={t} style={{marginBottom: 22}}><Card style={{display: 'flex', alignItems: 'center', gap: 26, padding: '24px 30px'}}>
        <Tick /><div><div style={{fontSize: 36, fontWeight: 700}}>{a}</div><div style={{fontSize: 30, color: C.mute}}>{b}</div></div></Card></In>)}
      <In t={at(3, 'Semuanya lolos')}><div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.ok, padding: '8px 30px'}}>3 passed</div></In>
    </Abs>
  </>;
};
const Tick: React.FC<{bad?: boolean; s?: number}> = ({bad, s = 52}) => (
  <svg width={s} height={s} viewBox="0 0 52 52" style={{flex: 'none'}}><circle cx="26" cy="26" r="26" fill={bad ? C.bad : C.ok} />
    <path d={bad ? 'M17 17L35 35M35 17L17 35' : 'M15 27L23 35L38 18'} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* 4-5: race condition */
const Race: React.FC = () => {
  const at = useAt(); const now = useNow();
  const st: {who: 'HP' | 'ATM'; txt: string; saldo: number; t: number}[] = [
    {who: 'HP', txt: 'Cek saldo: cukup', saldo: 100000, t: at(4, 'HP mengecek')},
    {who: 'ATM', txt: 'Cek saldo: cukup', saldo: 100000, t: at(4, 'ATM ikut')},
    {who: 'HP', txt: 'Kurangi Rp100.000', saldo: 0, t: at(4, 'Lalu HP')},
    {who: 'ATM', txt: 'Kurangi Rp100.000', saldo: -100000, t: at(4, 'ATM juga')},
  ];
  const Y = (i: number) => 400 + i * 138;
  const b = at(5, 'Tes tadi');
  return <>
    <Title t={at(4)} out={at(5)}>Dua penarikan masuk hampir bersamaan</Title>
    <Title t={at(5) + 0.2} out={b}>Race condition: hasilnya tergantung siapa yang jalan duluan</Title>
    <Title t={b + 0.2}>Tes tadi tidak pernah mencoba urutan ini</Title>
    {(['HP', 'ATM'] as const).map((w, k) => <Abs key={w} x={k ? 1290 : 110} y={270} w={520}><In t={at(4, k ? 'dari ATM' : 'dari HP')}>
      <div style={{background: k ? C.atm : C.hp, color: '#fff', borderRadius: 16, fontSize: 38, fontWeight: 800, textAlign: 'center', padding: '16px 0'}}>{w}</div></In></Abs>)}
    <Abs x={740} y={270} w={440}><In t={at(4)}><div style={{border: `2px solid ${C.line}`, background: '#fff', borderRadius: 16, fontSize: 38, fontWeight: 800, textAlign: 'center', padding: '14px 0'}}>Saldo</div></In></Abs>
    <svg style={svg}>{st.map((s, i) => <Arrow key={i} t={s.t + 0.3} color={s.who === 'HP' ? C.hp : C.atm} d={s.who === 'HP' ? `M640 ${Y(i) + 52}L728 ${Y(i) + 52}` : `M1280 ${Y(i) + 52}L1192 ${Y(i) + 52}`} />)}</svg>
    {st.map((s, i) => { const hp = s.who === 'HP'; const bad = s.saldo < 0; return <React.Fragment key={i}>
      <Abs x={hp ? 110 : 1290} y={Y(i)} w={520}><In t={s.t}><div style={{height: 104, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', borderRadius: 16, background: hp ? C.hpBg : C.atmBg, fontSize: 36, fontWeight: 700}}>
        <span style={{color: hp ? C.hp : C.atm, fontWeight: 800}}>{i + 1}</span>{s.txt}</div></In></Abs>
      <Abs x={740} y={Y(i)} w={440}><In t={s.t + 0.5}><div style={{height: 104, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 16, fontSize: 48, fontWeight: 800, color: bad ? C.bad : C.ink, background: bad ? C.badBg : 'transparent'}}>{rp(s.saldo)}</div></In></Abs>
    </React.Fragment>; })}
    {now > b && <Abs x={110} y={966} w={1700}><In t={b} style={{fontSize: 34, color: C.mute, textAlign: 'center'}}>Yang dites: cek, kurangi, cek, tolak. Yang terjadi: cek, cek, kurangi, kurangi.</In></Abs>}
  </>;
};

/* 6-7: tiga bahan */
const Bahan: React.FC = () => {
  const at = useAt(); const now = useNow();
  const z = at(7);
  const items: [string, string, number][] = [['Aturan', 'Apa yang harus selalu benar', at(6, 'Pertama')], ['Model', 'Langkah apa saja yang bisa terjadi', at(6, 'Kedua')], ['Pemeriksa', 'Alat yang mencari langkah yang melanggar aturan', at(6, 'Ketiga')]];
  return <>
    <Title t={at(6)} out={z}>Formal verification butuh tiga bahan</Title>
    <Title t={z + 0.2}>Bahan pertama: aturan</Title>
    {items.map(([a, b, t], i) => <Abs key={a} x={110 + i * 580} y={270} w={540}><In t={t}>
      <Card style={{height: 300, padding: 36, opacity: i ? 1 - prog(now, z) * 0.6 : 1, borderColor: i === 0 && now > z ? C.ink : C.line}}>
        <div style={{fontSize: 34, fontWeight: 800, color: C.mute}}>{i + 1}</div>
        <div style={{fontSize: 50, fontWeight: 800, margin: '4px 0 12px'}}>{a}</div><div style={{fontSize: 34, lineHeight: 1.35, color: C.mute}}>{b}</div></Card></In></Abs>)}
    <Abs x={110} y={620} w={1700}><In t={at(7, 'Saldo tidak')}><div style={{background: C.code, borderRadius: 16, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, color: C.codeInk}}>
      <span style={{fontFamily: MONO, fontVariantLigatures: 'none', fontSize: 76, fontWeight: 700}}>saldo &gt;= 0</span><span style={{fontSize: 40, color: '#B8C2D3'}}>Saldo tidak boleh kurang dari nol</span></div></In></Abs>
    <Abs x={110} y={880} w={1700}><In t={at(7, 'Aturan yang harus')} style={{fontSize: 40, textAlign: 'center'}}><b>Invariant</b>: aturan yang harus benar di setiap keadaan</In></Abs>
  </>;
};

const TLA = ['variables saldo = 100;', '', 'process p \\in Penarikan', 'begin', '  Cek:', '    if saldo >= 100 then', '  Kurangi:', '      saldo := saldo - 100;', '    end if;', 'end process;'];
/* 8: model */
const Model: React.FC = () => {
  const at = useAt();
  const cek = at(8, 'Cek dan'), kur = at(8, 'Kurangi'), sela = at(8, 'Di antara dua');
  const box = (x: string, d: string): React.ReactNode => <Card style={{padding: '26px 32px'}}><div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700}}>{x}</div><div style={{fontSize: 32, color: C.mute, marginTop: 4}}>{d}</div></Card>;
  return <>
    <Title t={at(8)}>Bahan kedua: model, ditulis dengan TLA+</Title>
    <Abs x={110} y={270} w={900}><In t={at(8, 'Saya memakai')}><Code name="TarikSaldo.tla (100 mewakili Rp100.000)" lines={TLA} size={36} marks={[{line: 4, t: cek, color: C.mark}, {line: 6, t: kur, color: C.mark}]} /></In></Abs>
    <Abs x={1080} y={300} w={730}><In t={at(8, 'Setiap label')}>{box('Cek', 'langkah pertama')}</In></Abs>
    <Abs x={1080} y={478} w={730}><In t={sela}><div style={{border: `3px dashed ${C.atm}`, background: C.atmBg, borderRadius: 16, padding: '24px 32px', fontSize: 36, fontWeight: 700, color: C.atm, boxSizing: 'border-box'}}>Di celah ini, proses lain boleh menyela</div></In></Abs>
    <Abs x={1080} y={624} w={730}><In t={at(8, 'Setiap label') + 0.3}>{box('Kurangi', 'langkah kedua')}</In></Abs>
  </>;
};

/* 9: graf keadaan */
type N = {x: number; y: number; hp: 0 | 1 | 2; atm: 0 | 1 | 2; s: number; d: number};
const NODES: Record<string, N> = {
  a: {x: 241, y: 620, hp: 0, atm: 0, s: 100, d: 0},
  b: {x: 600, y: 480, hp: 1, atm: 0, s: 100, d: 1}, c: {x: 600, y: 770, hp: 0, atm: 1, s: 100, d: 1},
  d: {x: 960, y: 385, hp: 1, atm: 1, s: 100, d: 2}, e: {x: 960, y: 640, hp: 2, atm: 0, s: 0, d: 2}, f: {x: 960, y: 880, hp: 0, atm: 2, s: 0, d: 2},
  g: {x: 1320, y: 325, hp: 2, atm: 1, s: 0, d: 3}, h: {x: 1320, y: 500, hp: 1, atm: 2, s: 0, d: 3}, i: {x: 1320, y: 760, hp: 2, atm: 2, s: 0, d: 3},
  j: {x: 1679, y: 412, hp: 2, atm: 2, s: -100, d: 4},
};
const EDGES: [string, string, 'HP' | 'ATM'][] = [['a', 'b', 'HP'], ['a', 'c', 'ATM'], ['b', 'd', 'ATM'], ['b', 'e', 'HP'], ['c', 'd', 'HP'], ['c', 'f', 'ATM'], ['d', 'g', 'HP'], ['d', 'h', 'ATM'], ['e', 'i', 'ATM'], ['f', 'i', 'HP'], ['g', 'j', 'ATM'], ['h', 'j', 'HP']];
const NW = 262, NH = 146;
const LBL = ['belum', 'sudah cek', 'selesai'];
const Node: React.FC<{n: N; t: number; red?: number}> = ({n, t, red}) => {
  const now = useNow(); const r = red !== undefined && now > red;
  return <Abs x={n.x - NW / 2} y={n.y - NH / 2} w={NW}><In t={t} y={0}><div style={{height: NH, boxSizing: 'border-box', background: r ? C.badBg : '#fff', border: `${r ? 5 : 2}px solid ${r ? C.bad : C.line}`, borderRadius: 14, padding: r ? '9px 15px' : '12px 18px', fontSize: 25, lineHeight: 1.35}}>
    <div style={{fontSize: 34, fontWeight: 800, color: r ? C.bad : C.ink}}>saldo {n.s}</div>
    <div><b style={{color: C.hp}}>HP</b> {LBL[n.hp]}</div><div><b style={{color: C.atm}}>ATM</b> {LBL[n.atm]}</div></div></In></Abs>;
};
const Graf: React.FC = () => {
  const at = useAt(); const now = useNow();
  const t1 = at(9, 'Dari sini ada');
  const T = [at(9, 'Dia mulai'), t1, at(9, 'Dari tiap'), at(9, 'dia telusuri') + 0.5, at(9, 'semua langkah') + 0.5];
  const red = at(9, 'Dan satu di');
  return <>
    <Title t={at(9)} out={at(9, 'Untuk contoh')}>Bahan ketiga: pemeriksa, menelusuri semua keadaan</Title>
    <Title t={at(9, 'Untuk contoh') + 0.2}>Totalnya 10 keadaan{now > red ? ', satu melanggar aturan' : ''}</Title>
    <svg style={svg}>{EDGES.map(([p, q, who]) => { const A = NODES[p], B = NODES[q]; const x1 = A.x + NW / 2, x2 = B.x - NW / 2, m = (x1 + x2) / 2;
      return <Arrow key={p + q} t={(q === 'b' ? at(9, 'HP duluan') : q === 'c' ? at(9, 'ATM duluan') : T[B.d]) } color={who === 'HP' ? C.hp : C.atm} w={5} d={`M${x1} ${A.y}C${m} ${A.y} ${m} ${B.y} ${x2} ${B.y}`} />; })}</svg>
    {Object.entries(NODES).map(([k, n]) => <Node key={k} n={n} t={k === 'b' ? at(9, 'HP duluan') + 0.2 : k === 'c' ? at(9, 'ATM duluan') + 0.2 : T[n.d] + (n.d ? 0.25 : 0)} red={k === 'j' ? red : undefined} />)}
    <Abs x={1370} y={890} w={440}><In t={t1} style={{fontSize: 28, lineHeight: 1.6}}><div><b style={{color: C.hp}}>Garis biru</b>: HP melangkah</div><div><b style={{color: C.atm}}>Garis cokelat</b>: ATM melangkah</div></In></Abs>
  </>;
};

/* 10: counterexample */
const TLC = ['Error: Invariant SaldoAman is violated.', 'State 1: saldo = 100   HP: Cek      ATM: Cek', 'State 2: saldo = 100   HP: Kurangi  ATM: Cek', 'State 3: saldo = 100   HP: Kurangi  ATM: Kurangi', 'State 4: saldo = 0     HP: Done     ATM: Kurangi', 'State 5: saldo = -100  HP: Done     ATM: Done', '13 states generated, 10 distinct states found'];
const Hasil: React.FC = () => {
  const at = useAt();
  const u = at(10, 'Yang paling'), cek = at(10, 'Dua-duanya mengecek'), kur = at(10, 'baru dua-duanya'), ce = at(10, 'Urutan seperti');
  const steps: [string, string, number][] = [['HP', 'cek', cek], ['ATM', 'cek', cek + 0.5], ['HP', 'kurangi', kur], ['ATM', 'kurangi', kur + 0.5]];
  return <>
    <Title t={at(10)} out={ce}>Alatnya menunjukkan urutan yang salah</Title>
    <Title t={ce + 0.2}>Counterexample: contoh kasus yang mematahkan aturan</Title>
    <Abs x={110} y={270} w={1700}><In t={at(10)}><Code plain name="Keluaran TLC, pemeriksa untuk TLA+ (diringkas)" lines={TLC} size={36} colors={{0: '#FF9C9C', 5: '#FF9C9C', 6: '#9AA6BA'}}
      reveal={(k) => (k === 0 ? at(10, 'Aturan Saldo') : k === 6 ? u + 1.6 : u + (k - 1) * 0.3)} marks={[{line: 1, t: cek, out: kur}, {line: 2, t: cek, out: kur}, {line: 3, t: kur, out: ce}, {line: 4, t: kur, out: ce}]} /></In></Abs>
    <Abs x={110} y={830} w={1700} style={{display: 'flex', gap: 28}}>{steps.map(([w, a, t], k) => <In key={k} t={t} style={{flex: 1}}><div style={{background: w === 'HP' ? C.hpBg : C.atmBg, borderRadius: 16, padding: '26px 30px', fontSize: 40, fontWeight: 700}}><span style={{color: w === 'HP' ? C.hp : C.atm, fontWeight: 800}}>{k + 1}. {w}</span> {a}</div></In>)}</Abs>
  </>;
};

/* 11-12: perbaikan */
const Fix: React.FC = () => {
  const at = useAt(); const z = at(12); const del = at(11, 'label Kurangi');
  const S: N[] = [{x: 300, y: 610, hp: 0, atm: 0, s: 100, d: 0}, {x: 800, y: 450, hp: 2, atm: 0, s: 0, d: 1}, {x: 800, y: 770, hp: 0, atm: 2, s: 0, d: 1}, {x: 1300, y: 610, hp: 2, atm: 2, s: 0, d: 2}];
  const e = at(12, 'Keadaannya tinggal');
  const E: [number, number, string][] = [[0, 1, C.hp], [0, 2, C.atm], [1, 3, C.atm], [2, 3, C.hp]];
  return <>
    <Title t={at(11)} out={z}>Perbaikannya: cek dan kurangi jadi satu langkah</Title>
    <Title t={z + 0.2}>Dijalankan lagi: 4 keadaan, tidak ada yang melanggar</Title>
    <Abs x={110} y={270} w={900}><In t={at(11)} out={z}><Code name="TarikSaldoAman.tla" lines={TLA} size={36} strike={{line: 6, t: del}} marks={[{line: 6, t: at(11, 'Di model'), color: '#FF7B7B'}]} /></In></Abs>
    <Abs x={1080} y={300} w={730}><In t={at(11, 'harus jadi')} out={z}><Card><div style={{fontSize: 40, fontWeight: 800}}>Di model</div><div style={{fontSize: 34, color: C.mute, lineHeight: 1.4, marginTop: 6}}>Satu label, jadi tidak ada celah untuk disela</div></Card></In></Abs>
    <Abs x={1080} y={560} w={730}><In t={at(11, 'Di aplikasi')} out={z}><Card><div style={{fontSize: 40, fontWeight: 800}}>Di aplikasi</div><div style={{fontSize: 34, color: C.mute, lineHeight: 1.4, marginTop: 6}}>Kunci baris saldo selama transaksi, misalnya:</div><div style={{fontFamily: MONO, fontVariantLigatures: 'none', fontSize: 32, marginTop: 14}}>SELECT ... FOR UPDATE</div></Card></In></Abs>
    <svg style={svg}>{E.map(([p, q, c], k) => { const A = S[p], B = S[q]; const x1 = A.x + NW / 2, x2 = B.x - NW / 2, m = (x1 + x2) / 2; return <Arrow key={k} t={e + 0.4 + S[q].d * 0.4} color={c} w={5} d={`M${x1} ${A.y}C${m} ${A.y} ${m} ${B.y} ${x2} ${B.y}`} />; })}</svg>
    {S.map((n, k) => <Node key={k} n={n} t={e + 0.3 + n.d * 0.4} />)}
    <Abs x={1490} y={520} w={330}><In t={at(12, 'tidak ada')} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}><Tick s={96} /><div style={{fontSize: 34, fontWeight: 700, textAlign: 'center'}}>saldo selalu ≥ 0</div></In></Abs>
    <Abs x={110} y={900} w={1700}><In t={at(12, 'Semuanya diperiksa')}><div style={{background: C.code, color: '#9BE0B0', borderRadius: 16, fontFamily: MONO, fontSize: 34, padding: '26px 36px'}}>Model checking completed. No error has been found.</div></In></Abs>
  </>;
};

/* 13: ledakan keadaan */
const Ledak: React.FC = () => {
  const at = useAt(); const now = useNow();
  const a = at(13, 'Dua penarikan'), b = at(13, 'Sepuluh penarikan');
  const T = at(13, 'Kelemahannya');
  const col = (x: number, n: number, dots: number, cols: number, size: number, t: number, dur: number) => {
    const shown = Math.floor(dots * prog(now, t, dur));
    return <Abs x={x} y={270} w={820}><In t={t}><Card style={{height: 690, padding: '28px 36px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><b style={{fontSize: 40}}>{n} penarikan</b><span style={{fontSize: 40, fontWeight: 800}}>{dots.toLocaleString('id-ID')} keadaan</span></div>
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 4.5, marginTop: 26, justifyContent: 'start'}}>{Array.from({length: dots}, (_, k) => <div key={k} style={{height: size, borderRadius: 4, background: k < shown ? '#4B5A73' : 'transparent'}} />)}</div></Card></In></Abs>;
  };
  return <>
    <Title t={at(13)} out={T}>Cara pertama: model checking</Title>
    <Title t={T + 0.2} out={at(13, 'Dan hasilnya')}>Jumlah keadaan cepat membengkak</Title>
    <Title t={at(13, 'Dan hasilnya') + 0.2}>Hasilnya berlaku untuk ukuran yang diperiksa</Title>
    <Abs x={110} y={420} w={1700}><In t={at(13, 'Semua keadaan')} out={a - 0.2}><div style={{fontSize: 60, fontWeight: 700, textAlign: 'center', lineHeight: 1.35}}>Telusuri semua keadaan satu per satu,<br />cek aturannya di setiap keadaan</div></In></Abs>
    {col(110, 2, 4, 2, 13, a, 0.6)}
    {col(990, 10, 1024, 32, 13, b, 1.6)}
  </>;
};

/* 14: theorem proving */
const Bukti: React.FC = () => {
  const at = useAt();
  const A = at(14, 'Kalau jumlahnya'), A2 = at(14, 'sisanya pasti'), B = at(14, 'Kalau melebihi'), B2 = at(14, 'dan saldonya'), Z = at(14, 'Dua-duanya aman'), root = at(14, 'Penarikan hanya');
  const box = (t: number, x: number, y: number, h: string, s: string, ok?: boolean) => <Abs x={x} y={y} w={700}><In t={t}><Card style={{padding: '24px 32px', height: 150, background: ok ? C.okBg : '#fff', borderColor: ok ? C.ok : C.line}}><div style={{fontSize: 36, fontWeight: 800}}>{h}</div><div style={{fontSize: 32, color: ok ? C.ink : C.mute, marginTop: 6}}>{s}</div></Card></In></Abs>;
  return <>
    <Title t={at(14)}>Cara kedua: theorem proving, menyusun bukti</Title>
    <Abs x={110} y={420} w={1700}><In t={at(14) + 0.4} out={root - 0.1} style={{fontSize: 60, fontWeight: 700, textAlign: 'center', lineHeight: 1.35}}>Bagi semua kemungkinan jadi beberapa kasus,<br />lalu buktikan tiap kasusnya</In></Abs>
    <Abs x={560} y={262} w={800}><In t={root}><div style={{background: C.code, color: C.codeInk, borderRadius: 16, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 700}}>Saldo awal ≥ 0, lalu ada penarikan</div></In></Abs>
    <svg style={svg}>
      <Arrow t={A} d="M760 372L760 412L460 412L460 450" /><Arrow t={B} d="M1160 372L1160 412L1460 412L1460 450" />
      <Arrow t={A2} d="M460 600L460 660" /><Arrow t={B2} d="M1460 600L1460 660" />
      <Arrow t={Z} color={C.ok} d="M460 812L460 850L960 850L960 878" /><Arrow t={Z} color={C.ok} d="M1460 812L1460 850L960 850L960 878" />
    </svg>
    {box(A, 110, 450, 'jumlah ≤ saldo', 'Penarikan berhasil')}{box(A2, 110, 660, 'saldo - jumlah ≥ 0', 'Sisanya nol atau lebih', true)}
    {box(B, 1110, 450, 'jumlah > saldo', 'Penarikan ditolak')}{box(B2, 1110, 660, 'saldo tetap ≥ 0', 'Tidak ada yang berubah', true)}
    <Abs x={560} y={880} w={800}><In t={Z}><div style={{background: C.ok, color: '#fff', borderRadius: 16, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 800}}>Saldo akhir pasti ≥ 0</div></In></Abs>
  </>;
};

/* 15: Lean */
const Lean: React.FC = () => {
  const at = useAt(); const ok = at(15, 'dan buktinya'), one = at(15, 'Untuk satu');
  const note = (t: number, y: number, h: string, s: string) => <Abs x={1330} y={y} w={480}><In t={t}><div style={{fontSize: 36, fontWeight: 800}}>{h}</div><div style={{fontSize: 30, color: C.mute, lineHeight: 1.4, marginTop: 4}}>{s}</div></In></Abs>;
  return <>
    <Title t={at(15)}>Bukti yang sama, ditulis dengan Lean</Title>
    <Abs x={110} y={270} w={1160}><In t={at(15)}><Code name="Tarik.lean" size={34} lines={['def tarik (saldo jumlah : Int) : Int :=', '  if jumlah ≤ saldo then saldo - jumlah else saldo', '', 'theorem saldo_aman (saldo jumlah : Int)', '    (awal : 0 ≤ saldo) : 0 ≤ tarik saldo jumlah := by', '  unfold tarik', '  split <;> omega']}
      marks={[{line: 6, t: at(15, 'Komputer memeriksa'), out: one}, {line: 3, t: one}, {line: 4, t: one}]} /></In></Abs>
    {note(at(15) + 0.8, 330, 'Fungsinya', 'Cek dan pengurangan dalam satu langkah')}
    {note(at(15) + 1.4, 510, 'Aturannya', 'Saldo awal ≥ 0, maka saldo akhir ≥ 0')}
    {note(at(15, 'Komputer memeriksa'), 690, 'Buktinya', 'Pecah jadi dua kasus, lalu selesaikan masing-masing')}
    <Abs x={110} y={790} w={1160}><In t={ok}><div style={{display: 'flex', gap: 24, alignItems: 'center', background: C.okBg, borderRadius: 16, padding: '24px 32px', fontSize: 38, fontWeight: 700}}><Tick />Bukti diterima Lean</div></In></Abs>
    <Abs x={110} y={920} w={1700}><In t={at(15, 'hasilnya berlaku')} style={{fontSize: 36}}>Berlaku untuk <b>semua bilangan bulat</b>, untuk satu penarikan yang tidak disela</In></Abs>
  </>;
};

/* 16-17: batasan */
const Batas: React.FC = () => {
  const at = useAt(); const z = at(17);
  const k = at(16, 'Komputer hanya');
  const row = (t: number, bad: boolean, s: string) => <In t={t} style={{marginBottom: 24}}><Card style={{display: 'flex', alignItems: 'center', gap: 26, padding: '28px 32px', fontSize: 38, fontWeight: 700}}><Tick bad={bad} />{s}</Card></In>;
  const c3: [string, string, number][] = [['Tes', 'kodenya jalan seperti yang diharapkan?', at(17, 'tes')], ['Review', 'modelnya cocok dengan kodenya?', at(17, 'review')], ['Monitoring', 'apa yang terjadi di produksi?', at(17, 'dan monitoring')]];
  return <>
    <Title t={at(16)} out={k}>Jebakan: fungsi yang selalu menolak</Title>
    <Title t={k + 0.2} out={z}>Yang dibuktikan hanya aturan yang kita tulis</Title>
    <Title t={z + 0.2}>Model bisa berbeda dari kode yang jalan</Title>
    <In t={at(16)} out={z}>
      <Abs x={110} y={270} w={860}><Code name="Fungsi tarik versi selalu menolak" lines={['def tarik(jumlah):', '    return "ditolak"']} size={46} /></Abs>
      <Abs x={1020} y={270} w={790}>{row(at(16, 'Saldonya tidak'), false, 'Saldo tidak pernah minus')}{row(at(16, 'jadi buktinya'), false, 'Bukti tetap diterima')}{row(at(16, 'Padahal'), true, 'Uangnya tidak bisa diambil')}</Abs>
      <Abs x={110} y={740} w={1700}><In t={at(16, 'Kalau aturannya')}><Card style={{padding: '30px 36px'}}><div style={{fontSize: 32, color: C.mute}}>Aturan yang belum ditulis</div><div style={{fontSize: 42, fontWeight: 700, marginTop: 6}}>Kalau saldo cukup, penarikan harus berhasil</div></Card></In></Abs>
    </In>
    <Abs x={110} y={270} w={1700}><In t={z + 0.2} style={{display: 'flex', alignItems: 'center', gap: 40}}><Card style={{flex: 1, fontSize: 46, fontWeight: 800, textAlign: 'center'}}>Model</Card><div style={{fontSize: 36, color: C.bad, fontWeight: 700}}>bisa berbeda</div><Card style={{flex: 1, fontSize: 46, fontWeight: 800, textAlign: 'center'}}>Kode yang jalan</Card></In></Abs>
    {c3.map(([a, b, t], n) => <Abs key={a} x={110 + n * 580} y={480} w={540}><In t={t}><Card style={{height: 280, padding: 36}}><div style={{fontSize: 50, fontWeight: 800}}>{a}</div><div style={{fontSize: 36, color: C.mute, lineHeight: 1.4, marginTop: 12}}>{b}</div></Card></In></Abs>)}
    <Abs x={110} y={830} w={1700}><In t={at(17, 'tetap dibutuhkan')} style={{fontSize: 44, fontWeight: 700, textAlign: 'center'}}>Ketiganya tetap dibutuhkan</In></Abs>
  </>;
};

const Shot: React.FC<{src: string; w: number; ratio: number; marks?: [number, number, number, number][]; t?: number; label: string}> = ({src, w, ratio, marks = [], t = 0, label}) => {
  const p = prog(useNow(), t, 0.6);
  return <div><div style={{position: 'relative', width: w, height: w / ratio, border: `2px solid ${C.line}`, borderRadius: 12, overflow: 'hidden', background: '#fff'}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%'}} />
    {marks.map(([x, y, a, h], k) => <div key={k} style={{position: 'absolute', left: `${x}%`, top: `${y}%`, width: `${a * p}%`, height: `${h}%`, background: C.mark, mixBlendMode: 'multiply'}} />)}
  </div><div style={{fontSize: 26, color: C.mute, marginTop: 12}}>{label}</div></div>;
};

/* 18-19: dunia nyata */
const Nyata: React.FC = () => {
  const at = useAt(); const z = at(19);
  return <>
    <Title t={at(18)} out={z}>AWS memakai TLA+ sejak 2011</Title>
    <Title t={z + 0.2}>seL4: kernel yang kode C-nya dibuktikan</Title>
    <In t={at(18)} out={z}><Abs x={110} y={260}><Shot src="assets/img/aws-tabel.png" w={1240} ratio={1476 / 669} t={at(18, 'Di DynamoDB')} marks={[[0.6, 49, 98.6, 12.6]]} label="Newcombe dkk., Use of Formal Methods at Amazon Web Services, 2014" /></Abs>
      <Abs x={1400} y={290} w={410}><In t={at(18, 'mereka menemukan')}><div style={{fontSize: 130, fontWeight: 800, lineHeight: 1}}>3</div><div style={{fontSize: 36, color: C.mute}}>bug di DynamoDB</div></In>
        <In t={at(18, 'Sebagian baru')} style={{marginTop: 50}}><div style={{fontSize: 130, fontWeight: 800, lineHeight: 1}}>35</div><div style={{fontSize: 36, color: C.mute, lineHeight: 1.35}}>langkah sampai sebagian bug muncul</div></In></Abs></In>
    <Abs x={110} y={420} w={1700}><In t={z + 0.3} out={at(19, 'Kode C-nya') - 0.1} style={{fontSize: 56, fontWeight: 700, textAlign: 'center', lineHeight: 1.35}}>Kernel: inti sistem operasi yang mengatur<br />memori dan akses ke perangkat keras</In></Abs>
    <Abs x={110} y={300} w={1700} ><In t={at(19, 'Kode C-nya')} style={{display: 'flex', alignItems: 'center', gap: 40}}>
      <Card style={{flex: 1, fontSize: 46, fontWeight: 800, textAlign: 'center'}}>Spesifikasi</Card><div style={{fontSize: 34, color: C.ok, fontWeight: 700}}>dibuktikan sesuai</div><Card style={{flex: 1, fontSize: 46, fontWeight: 800, textAlign: 'center'}}>Kode C kernel</Card></In></Abs>
    <Abs x={210} y={530}><In t={at(19, 'Tim pembuatnya')}><Shot src="assets/img/sel4-hardware.png" w={1500} ratio={1480 / 168} t={at(19, 'misalnya')} marks={[[0.8, 2, 56.5, 28]]} label="sel4.systems, What the Proofs Assume" /></In></Abs>
    <Abs x={210} y={800} w={1500}><In t={at(19, 'misalnya')} style={{fontSize: 40}}>Salah satu asumsinya: <b>perangkat keras bekerja dengan benar</b></In></Abs>
  </>;
};

/* 20: AI */
const Ai: React.FC = () => {
  const at = useAt(); const now = useNow();
  const r = at(20, 'Di sebuah'), z = at(20, 'Menentukan aturannya'), k = at(20, 'Kalau kodenya');
  const bar = (y: number, name: string, v: number, t: number) => { const p = prog(now, t, 0.8); return <Abs x={110} y={y} w={1700}><In t={t}><div style={{display: 'flex', alignItems: 'center', gap: 30}}><div style={{width: 170, fontSize: 40, fontWeight: 700}}>{name}</div><div style={{width: 1240, height: 64, background: '#E2E6ED', borderRadius: 10}}><div style={{width: `${v * p}%`, height: 64, borderRadius: 10, background: '#4B5A73'}} /></div><div style={{fontSize: 56, fontWeight: 800}}>{v}%</div></div></In></Abs>; };
  const flow: [string, string, number][] = [['AI', 'menulis kode', at(20, 'AI bisa')], ['AI', 'menyertakan bukti', k], ['Komputer', 'memeriksa bukti', at(20, 'komputer bisa')]];
  return <>
    <Title t={at(20)} out={r}>Kalau AI yang menulis kode, siapa yang memeriksa?</Title>
    <Title t={r + 0.2} out={z}>AI diminta menulis kode sekaligus buktinya</Title>
    <Title t={z + 0.2}>Menentukan aturannya tetap tugas kita</Title>
    {flow.map(([a, b, t], n) => <Abs key={n} x={110 + n * 580} y={400} w={540}><In t={t} out={r}><Card style={{height: 260, padding: 36, background: n === 2 ? C.okBg : '#fff', borderColor: n === 2 ? C.ok : C.line}}><div style={{fontSize: 34, color: C.mute, fontWeight: 700}}>{a}</div><div style={{fontSize: 50, fontWeight: 800, marginTop: 12, lineHeight: 1.2}}>{b}</div></Card></In></Abs>)}
    <Abs x={110} y={300}><In t={r} out={z}><Shot src="assets/img/arxiv-kutipan.png" w={1700} ratio={1775 / 246} t={at(20, 'Tingkat berhasilnya')} marks={[[1, 50, 46.2, 16.5]]} label="Bursuc dkk., A benchmark for vericoding, arXiv 2509.22908, 2025" /></In></Abs>
    {now < z + 0.3 && <In t={0} out={z}>{bar(660, 'Dafny', 82, at(20, 'delapan puluh'))}{bar(790, 'Lean', 27, at(20, 'baru dua'))}</In>}
    <Abs x={110} y={420} w={1700}><In t={z} style={{display: 'flex', alignItems: 'stretch', gap: 40}}><Card style={{flex: 1, borderColor: C.ink}}><div style={{fontSize: 34, color: C.mute, fontWeight: 700}}>Manusia</div><div style={{fontSize: 48, fontWeight: 800, marginTop: 10}}>Apa yang harus selalu benar?</div></Card><Card style={{flex: 1}}><div style={{fontSize: 34, color: C.mute, fontWeight: 700}}>AI dan pemeriksa</div><div style={{fontSize: 48, fontWeight: 800, marginTop: 10}}>Kode dan buktinya</div></Card></In></Abs>
  </>;
};

/* 21: penutup */
const Tutup: React.FC = () => {
  const at = useAt(); const q = at(21, 'mulai dari');
  const use: [string, number][] = [['Uang', at(21, 'Untuk uang')], ['Izin akses', at(21, 'izin')], ['Data yang diubah bersamaan', at(21, 'atau data')]];
  return <>
    <Title t={at(21)} out={q}>Kapan perlu dipakai?</Title>
    <Title t={q + 0.2}>Mulai dari satu pertanyaan</Title>
    <Abs x={110} y={300} w={820}><In t={at(21, 'Untuk halaman')} out={q}><Card style={{height: 480}}><div style={{fontSize: 34, color: C.mute, fontWeight: 700}}>Tes biasa umumnya cukup</div><div style={{fontSize: 46, fontWeight: 800, marginTop: 28}}>Halaman profil</div></Card></In></Abs>
    <Abs x={990} y={300} w={820}><In t={use[0][1]} out={q}><Card style={{height: 480, borderColor: C.ink}}><div style={{fontSize: 34, color: C.mute, fontWeight: 700}}>Pertimbangkan formal verification</div>{use.map(([s, t]) => <In key={s} t={t}><div style={{fontSize: 46, fontWeight: 800, marginTop: 28}}>{s}</div></In>)}</Card></In></Abs>
    <Abs x={110} y={320} w={1700}><In t={at(21, 'apa yang tidak')}><div style={{background: C.code, color: '#fff', borderRadius: 16, padding: '70px 80px', fontSize: 78, fontWeight: 800, lineHeight: 1.25, letterSpacing: -1.5}}>Apa yang tidak boleh terjadi, dalam urutan apa pun?</div></In></Abs>
    <Abs x={110} y={730} w={1700}><In t={at(21, 'Tulis jawabannya')} style={{fontSize: 44, color: C.mute}}>Tulis jawabannya dalam satu kalimat.</In><In t={at(21, 'Itu aturan')} style={{fontSize: 44, fontWeight: 800, marginTop: 14}}>Itu aturan pertama Anda.</In></Abs>
  </>;
};

const SCENES: [number, React.FC, number][] = [[0, Hook, 0], [2, Kode, 0], [4, Race, 0], [6, Bahan, 1], [8, Model, 1], [9, Graf, 1], [10, Hasil, 1], [11, Fix, 2], [13, Ledak, 3], [14, Bukti, 3], [15, Lean, 3], [16, Batas, 4], [18, Nyata, 5], [20, Ai, 5], [21, Tutup, 5]];
const CH = ['Bug', 'Aturan dan model', 'Perbaikan', 'Dua cara', 'Batasan', 'Dunia nyata'];

const Stage: React.FC<{start: number; end: number; children: React.ReactNode}> = ({start, end, children}) => {
  const now = useNow();
  return now < start || now >= end ? null : <AbsoluteFill style={{opacity: 1 - prog(now, end - 0.22, 0.2)}}>{children}</AbsoluteFill>;
};
const Head: React.FC = () => {
  const at = useAt(); const now = useNow();
  const cur = [...SCENES].reverse().find(([p]) => now >= at(p) - 0.2)?.[2] ?? 0;
  return <Abs x={110} y={52} w={1700} style={{display: 'flex', gap: 44, fontSize: 26}}>{CH.map((c, k) => <span key={c} style={{fontWeight: k === cur ? 800 : 500, color: k === cur ? C.ink : '#7A8496'}}>{c}</span>)}</Abs>;
};
export const Film: React.FC<FilmProps> = (props) => (
  <Ctx.Provider value={props}>
    <AbsoluteFill style={{background: C.bg, color: C.ink, fontFamily: SANS, fontWeight: 500}}>
      {props.paras.length > 0 && <><Head />{SCENES.map(([p, S], k) => <Stage key={p} start={k ? props.paras[p].start - 0.2 : -1} end={k + 1 < SCENES.length ? props.paras[SCENES[k + 1][0]].start - 0.2 : props.total + 1}><S /></Stage>)}
        <Sequence layout="none"><Audio src={staticFile('tts/final.mp3')} /></Sequence></>}
    </AbsoluteFill>
  </Ctx.Provider>
);
