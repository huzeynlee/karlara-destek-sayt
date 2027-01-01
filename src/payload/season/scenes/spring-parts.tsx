/*
 * Drawing tools shared by the spring scenes (spring-*.tsx): the picture's frame, a steady "random" number made
 * from an index (the same picture on every visit), smooth tapering strokes for branches, horns and wind, thin
 * clouds, tufts of grass, and the blossom of the early fruit trees, which several of these days share.
 */
import type { CSSProperties, ReactNode } from 'react';

export type Pt = [number, number];

/** 0 to 1, always the same for the same pair of numbers */
export const rnd = (i: number, k = 1) => {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** One decimal is enough for a path */
export const r1 = (v: number) => Math.round(v * 10) / 10;
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** CSS variables in a style attribute */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * The frame of every scene: 600 x 280 units stand on the card's right edge at the card's full height, and the
 * ground may run on to the left (x down to -600), where the stylesheet fades it out behind the words.
 */
export function Frame({ day, children }: { day: string; children: ReactNode }) {
  return (
    <svg className={`kd-s-spring kd-s-spring--${day}`} viewBox="-600 0 1200 280" focusable="false">
      {children}
    </svg>
  );
}

/** Points on a smooth curve through the given ones (Catmull-Rom) */
export function along(pts: Pt[], steps = 24): Pt[] {
  const out: Pt[] = [];
  for (let s = 0; s <= steps; s++) {
    const u = (s / steps) * (pts.length - 1);
    const i = Math.min(Math.floor(u), pts.length - 2);
    const t = u - i;
    const [a, b, c, d] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    const at = (k: 0 | 1) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
    out.push([at(0), at(1)]);
  }
  return out;
}

/** An open line through the points */
export const line = (pts: Pt[], steps = 24) => `M${along(pts, steps).map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}`;

/** A filled stroke whose width follows `width(t)`, t from 0 at the root to 1 at the tip */
export function taper(pts: Pt[], width: (t: number) => number, steps = 24) {
  const mid = along(pts, steps);
  const left: string[] = [];
  const right: string[] = [];
  mid.forEach(([x, y], i) => {
    const [ax, ay] = mid[Math.max(0, i - 1)];
    const [bx, by] = mid[Math.min(mid.length - 1, i + 1)];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const w = width(i / steps) / 2;
    const nx = (-(by - ay) / len) * w;
    const ny = ((bx - ax) / len) * w;
    left.push(`${r1(x + nx)} ${r1(y + ny)}`);
    right.unshift(`${r1(x - nx)} ${r1(y - ny)}`);
  });
  return `M${left.join('L')}L${right.join('L')}Z`;
}

/** A closed blade of grass from (x, y), leaning to (tx, ty) */
export const blade = (x: number, y: number, tx: number, ty: number, w: number) => {
  const mx = x + (tx - x) * 0.25;
  const my = y + (ty - y) * 0.6;
  return `M${r1(x - w / 2)} ${r1(y)}Q${r1(mx - w / 2)} ${r1(my)} ${r1(tx)} ${r1(ty)}Q${r1(mx + w / 2)} ${r1(my)} ${r1(x + w / 2)} ${r1(y)}Z`;
};

/** A long thin cloud of morning or evening: an uneven back, an almost flat belly, both ends running out to nothing */
export function wisp(x: number, y: number, w: number, h: number, k = 1, n = 9) {
  const edge = (up: number, seed: number): Pt[] => range(n + 1).map((i) => { const t = i / n; return [x + w * t, y + up * h * Math.pow(Math.sin(t * Math.PI), 0.8) * (0.45 + rnd(i, k + seed) * 0.75)]; });
  const p = (a: Pt[]) => along(a, 40).map(([px, py]) => `${r1(px)} ${r1(py)}`).join('L');
  return `M${p(edge(-1, 0))}L${p(edge(0.24, 50).reverse())}Z`;
}

/** A tuft of grass: `n` blades of different height fanning out of one root, leaning by `lean` */
export const tuft = (x: number, y: number, h: number, n: number, lean: number, w: number, k = 1) =>
  range(n).map((i) => { const u = n > 1 ? i / (n - 1) - 0.5 : 0; const tall = h * (1 - Math.abs(u) * 0.7) * (0.7 + rnd(i, k) * 0.5); return blade(x + u * h * 0.3, y, x + u * h * 0.78 + (rnd(i, k + 3) - 0.5) * h * 0.25 + lean * h, y - tall, w); }).join('');

/**
 * Early blossom (almond, apricot, cherry plum) as <defs> to reuse: `${id}-open` from the front, `${id}-side` half
 * open, `${id}-bud`, and `${id}-petal`, one loose petal. All sit at 0 0, about 26 units across.
 */
export function BlossomDefs({ id, rim, heart, eye = '#b3264f' }: { id: string; rim: string; heart: string; eye?: string }) {
  const petal = 'M0 1C-4-1-8.5-5-7.6-10-7-13-3.4-14-1.5-12.6L0-11.2 1.5-12.6C3.4-14 7-13 7.6-10 8.5-5 4-1 0 1Z';
  return (
    <>
      <radialGradient id={`${id}-fill`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="14">
        <stop offset="0" stopColor={heart} />
        <stop offset="0.45" stopColor={rim} />
        <stop offset="1" stopColor="#fff" />
      </radialGradient>
      <g id={`${id}-open`}>
        {range(5).map((i) => (
          <path key={i} d={petal} transform={`rotate(${i * 72 + 6})`} fill={`url(#${id}-fill)`} stroke={heart} strokeOpacity="0.35" strokeWidth="0.5" />
        ))}
        <path d={range(9).map((i) => `M0 0L${r1(Math.cos(i * 0.7) * (4 + rnd(i) * 2))} ${r1(Math.sin(i * 0.7) * (4 + rnd(i) * 2))}`).join('')} stroke={eye} strokeWidth="0.5" strokeOpacity="0.8" fill="none" />
        {range(9).map((i) => (
          <circle key={i} cx={r1(Math.cos(i * 0.7) * (4.4 + rnd(i) * 2))} cy={r1(Math.sin(i * 0.7) * (4.4 + rnd(i) * 2))} r="0.75" fill="#ffd45e" />
        ))}
        <circle r="1.6" fill={eye} />
      </g>
      <g id={`${id}-side`}>
        {[-58, 58, -24, 24, 0].map((a) => (
          <path key={a} d={petal} transform={`rotate(${a}) scale(0.9 1)`} fill={`url(#${id}-fill)`} stroke={heart} strokeOpacity="0.35" strokeWidth="0.5" />
        ))}
        <path d="M-4 0C-3-4 3-4 4 0 3 3.5-3 3.5-4 0Z" fill="#8c2f45" />
      </g>
      <g id={`${id}-bud`}>
        <path d="M0 1C-5-1-5-9 0-11 5-9 5-1 0 1Z" fill={`url(#${id}-fill)`} />
        <path d="M0-11C-2-7-1-3 0 1" stroke={heart} strokeOpacity="0.6" strokeWidth="0.6" fill="none" />
        <path d="M-3.4-1C-2-4 2-4 3.4-1 3 2.5-3 2.5-3.4-1Z" fill="#8c2f45" />
      </g>
      <path id={`${id}-petal`} d="M0 5C-5 3-6-3-3-6-1.5-7.4 0-6 0-5 0-6 1.5-7.4 3-6 6-3 5 3 0 5Z" fill={`url(#${id}-fill)`} />
    </>
  );
}

/** One flower or bud of BlossomDefs, placed */
export function Bloom({ id, kind = 'open', x, y, s = 1, a = 0 }: { id: string; kind?: 'open' | 'side' | 'bud' | 'petal'; x: number; y: number; s?: number; a?: number }) {
  return <use href={`#${id}-${kind}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(a)}) scale(${r1(s * 10) / 10})`} />;
}

/** A light layer behind the page: small shapes whose place, size and pace come from their number (at most 26) */
export function Drift({ day, count }: { day: string; count: number }) {
  return (
    <span className={`kd-s-drift kd-s-drift--${day}`}>
      {range(count).map((i) => (
        <i key={i} style={vars({ '--i': i, '--x': `${(i * 37 + 9) % 100}%`, '--y': `${(i * 53 + 7) % 100}%`, '--s': `${8 + ((i * 7) % 8)}px`, '--d': `${15 + ((i * 5) % 11)}s` })} />
      ))}
    </span>
  );
}
