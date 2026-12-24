import React, {createContext, useContext} from 'react';
import {Easing, continueRender, delayRender, interpolate, useCurrentFrame} from 'remotion';
import j500 from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2';
import j700 from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2';
import j800 from '@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2';

export type Word = [string, number, number];
export type Para = {text: string; start: number; end: number};
export type FilmProps = {words: Word[]; paras: Para[]; total: number};

if (typeof document !== 'undefined') {
  const h = delayRender('font');
  Promise.all(([[j500, '500'], [j700, '700'], [j800, '800']] as const).map(async ([src, weight]) => {
    const f = new FontFace('Jakarta', `url(${src})`, {weight});
    await f.load();
    document.fonts.add(f);
  })).then(() => continueRender(h));
}
export const SANS = 'Jakarta, Inter, sans-serif';
export const MONO = '"JetBrains Mono", monospace';
export const C = {
  bg: '#F5F6F8', ink: '#18202E', mute: '#5B6678', line: '#CDD3DD', card: '#FFFFFF',
  hp: '#2563D9', atm: '#B45309', ok: '#14804A', bad: '#CF2B2B', okBg: '#E3F4EA', badBg: '#FCE6E6', hpBg: '#E6EEFC', atmBg: '#FBEEDC',
  code: '#161D2B', codeInk: '#E4E9F2', mark: '#FFE27A',
};

export const Ctx = createContext<FilmProps>({words: [], paras: [], total: 0});
export const useNow = () => useCurrentFrame() / 30;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
/** Detik saat frasa di paragraf p (0-based) mulai diucapkan. Melempar error bila frasanya tidak ada, supaya salah ketik ketahuan. */
export const useAt = () => {
  const {words, paras} = useContext(Ctx);
  return (p: number, phrase?: string, nth = 1) => {
    if (!phrase) return paras[p].start;
    let base = 0;
    for (let i = 0; i < p; i++) base += paras[i].text.split(' ').length;
    const n = paras[p].text.split(' ').length;
    const want = phrase.split(' ').map(norm);
    let hit = 0;
    for (let i = base; i <= base + n - want.length; i++)
      if (want.every((w, k) => norm(words[i + k][0]) === w) && ++hit === nth) return words[i][1];
    throw new Error(`frasa tidak ditemukan di paragraf ${p}: "${phrase}"`);
  };
};

export const prog = (now: number, t0: number, d = 0.4) =>
  interpolate(now, [t0, t0 + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

export const In: React.FC<{t: number; out?: number; y?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({t, out, y = 18, style, children}) => {
  const now = useNow();
  const p = prog(now, t);
  const q = out === undefined ? 0 : prog(now, out, 0.25);
  return <div style={{opacity: p * (1 - q), transform: `translateY(${(1 - p) * y}px)`, ...style}}>{children}</div>;
};

export const Abs: React.FC<{x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>
);

export const Title: React.FC<{t: number; out?: number; children: React.ReactNode}> = ({t, out, children}) => (
  <Abs x={110} y={122} w={1700}>
    <In t={t} out={out} y={12} style={{fontSize: 58, fontWeight: 800, letterSpacing: -1.2, lineHeight: 1.15}}>{children}</In>
  </Abs>
);

const KW = /(\bdef\b|\bif\b|\bthen\b|\belse\b|\breturn\b|\bglobal\b|\bassert\b|\bimport\b|\bbegin\b|\bend\b|\bprocess\b|\bvariables\b|\btheorem\b|\bby\b|\bunfold\b|\bsplit\b|\bomega\b|"[^"]*"|\b\d[\d_]*\b)/;
const tint = (s: string) =>
  s.split(KW).map((x, i) => i % 2 === 0 ? x : <span key={i} style={{color: x[0] === '"' ? '#9BE0B0' : /^\d/.test(x) ? '#FFC48A' : '#8FB8FF'}}>{x}</span>);

export type Mark = {line: number; t: number; out?: number; color?: string};
export const Code: React.FC<{name: string; lines: string[]; size?: number; marks?: Mark[]; strike?: {line: number; t: number}; plain?: boolean; colors?: Record<number, string>; reveal?: (i: number) => number; style?: React.CSSProperties}> = ({name, lines, size = 30, marks = [], strike, plain, colors = {}, reveal, style}) => {
  const now = useNow();
  return (
    <div style={{background: C.code, color: C.codeInk, borderRadius: 16, padding: '20px 0 24px', fontFamily: MONO, fontVariantLigatures: 'none', fontSize: size, lineHeight: 1.6, boxSizing: 'border-box', ...style}}>
      <div style={{fontSize: 22, color: '#9AA6BA', padding: '0 32px 10px'}}>{name}</div>
      {lines.map((l, i) => {
        const on = Math.max(0, ...marks.filter((m) => m.line === i).map((m) => prog(now, m.t, 0.25) * (1 - (m.out ? prog(now, m.out, 0.25) : 0))));
        const col = marks.find((m) => m.line === i && now >= m.t - 0.1 && (!m.out || now < m.out + 0.3))?.color ?? '#8FB8FF';
        const st = strike?.line === i ? prog(now, strike.t, 0.5) : 0;
        return (
          <div key={i} style={{position: 'relative', whiteSpace: 'pre', padding: '0 32px', minHeight: size * 1.6, color: colors[i], opacity: reveal ? prog(now, reveal(i), 0.25) : 1}}>
            <div style={{position: 'absolute', inset: 0, background: col, opacity: on * 0.26}} />
            <span style={{position: 'relative', opacity: 1 - st * 0.45}}>
              {plain ? l : tint(l)}
              {st > 0 && <span style={{position: 'absolute', left: `${l.length - l.trimStart().length}ch`, right: 0, top: '52%', height: 4, background: '#FF7B7B', transform: `scaleX(${st})`, transformOrigin: 'left'}} />}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const Arrow: React.FC<{d: string; t: number; color?: string; w?: number; dur?: number}> = ({d, t, color = '#8893A5', w = 4, dur = 0.4}) => {
  const p = prog(useNow(), t, dur);
  return <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />;
};

export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{background: C.card, border: `2px solid ${C.line}`, borderRadius: 16, padding: 32, boxSizing: 'border-box', ...style}}>{children}</div>
);
