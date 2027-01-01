/*
 * Shared parts of the state holidays' scenes (state.tsx): the drawing layer, the waving flag, mountains, and the
 * light layer behind the page. Every layer has the same 760 x 270 box and stands at the card's right edge, so the
 * layers of one scene line up; the picture's focus is x 300 to 760 (a phone shows x 160 to 760, under the buttons). Positions that look
 * scattered come from `rnd(index)`, so each visit draws the same picture. Styles: styles/season-state.scss.
 */
import type { CSSProperties, ReactNode } from 'react';

export type P = [x: number, y: number];
/** CSS custom properties in a style attribute */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
/** A fixed "random" number from 0 to 1 for an index */
export const rnd = (i: number) => {
  const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};
export const n1 = (n: number) => Math.round(n * 10) / 10;
export const line = (points: P[]) => points.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L');
export const range = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

/**
 * One sheet of the picture. `fade` (an id) softens its left edge, so skies and seas melt into the card's own
 * colour under the text (`soft`: only kept off the buttons, season-state.scss). `move` names the motion of the whole
 * sheet: the browser slides a finished picture and paints nothing again, so things that move alone get a sheet of
 * their own. `live` marks the few sheets whose parts move inside (the flag, the scales).
 */
export function Layer({ children, fade, soft = false, live = false, move = '', style }: { children: ReactNode; fade?: string; soft?: boolean; live?: boolean; move?: string; style?: CSSProperties }) {
  const svg = (
    <svg className={`kd-s-st-layer${live ? ' kd-s-st-layer--live' : ''}${move ? ` ${move}` : ''}`} viewBox="0 0 760 270" focusable="false" style={style}>
      {fade ? (
        <>
          <linearGradient id={`${fade}-fade-g`} gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="360" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#fff" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.42" />
            <stop offset="0.75" stopColor="#fff" stopOpacity="0.82" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id={`${fade}-fade`} maskUnits="userSpaceOnUse" x="0" y="-700" width="800" height="1000">
            <rect x="0" y="-700" width="800" height="1000" fill={`url(#${fade}-fade-g)`} />
          </mask>
          <g mask={`url(#${fade}-fade)`}>{children}</g>
        </>
      ) : (
        children
      )}
    </svg>
  );
  return fade || soft ? <span className="kd-s-st-soft">{svg}</span> : svg;
}

/** A sky (or sea): colours from the top down, drawn on far above the sheet for tall cards */
export function Wash({ id, y = -700, from = 0, to = 270, colors }: { id: string; y?: number; from?: number; to?: number; colors: [number, string][] }) {
  return (
    <>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={from} x2="0" y2={to}>
        {colors.map(([at, c]) => (
          <stop key={at} offset={at} stopColor={c} />
        ))}
      </linearGradient>
      <rect x="-20" y={y} width="820" height={to - y + 1} fill={`url(#${id})`} />
    </>
  );
}

/** A soft round light */
export function Glow({ id, x, y, r, ry = r, color, mid = 0.35, peak = 1 }: { id: string; x: number; y: number; r: number; ry?: number; color: string; mid?: number; peak?: number }) {
  return (
    <>
      <radialGradient id={id}>
        <stop offset="0" stopColor={color} stopOpacity={peak} />
        <stop offset="0.4" stopColor={color} stopOpacity={peak * mid} />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </radialGradient>
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill={`url(#${id})`} />
    </>
  );
}

/** A colour between two #rrggbb colours: 0 gives `a`, 1 gives `b` */
export const mix = (a: string, b: string, t: number) =>
  `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`;

/**
 * A cumulus: rows of round heads from the back to the front in the body's colour, each with light on the side of the
 * sun that melts into the body, so only lit edges are crisp. Heads far from the sun get less light, and a little noise
 * (`rag`) tears all the edges, so no circle is left to see. `sun` is the direction to the light. The base at `y` melts
 * into the haze; with `hang` the cloud is turned over and hangs down from `y`, as at the top of a stormy sky.
 */
export function Cloud({ id, x, y, w, h, seed, body, lit, sun = [0, -1], n = 9, hang = false, opacity = 1, rag = 0.2 }: { id: string; x: number; y: number; w: number; h: number; seed: number; body: string; lit: string; sun?: P; n?: number; hang?: boolean; opacity?: number; rag?: number }) {
  const up = hang ? -1 : 1;
  const dome = (t: number) => Math.pow(Math.sin(Math.PI * Math.min(0.995, Math.max(0.005, t))), 0.8) * (0.7 + 0.18 * Math.sin(t * 9 + seed) + 0.12 * Math.sin(t * 19 + seed * 2.7));
  const heads = range(4, (k) =>
    range(n + k * 2, (i) => {
      const t = (i + 0.5 + (rnd(seed + i * 7 + k * 50) - 0.5) * 0.9) / (n + k * 2);
      const d = dome(t);
      const r = h * (0.08 + 0.25 * d) * (0.6 + 0.65 * rnd(seed + i * 3 + k * 71));
      const top = d * h * (1 - 0.23 * k) * (0.9 + 0.14 * rnd(seed + i * 5 + k * 29));
      const [px, py] = [x + (t - 0.5) * w * (1 - 0.03 * k), y - up * (top - r)];
      // 0 on the far side of the cloud, 1 next to the sun
      const near = 0.5 + 0.5 * ((sun[0] * (px - x)) / (w * 0.5) - (sun[1] * up * (top - h * 0.5)) / (h * 0.5));
      return { px, py, r, tone: Math.max(0, Math.min(4, Math.round(near * 4.4 - k * 0.3))) };
    }),
  ).flat();
  const box = { x: x - w * 0.7, y: hang ? y - h * 0.4 : y - h * 1.4, width: w * 1.4, height: h * 1.8 };
  return (
    <g opacity={opacity}>
      <filter id={`${id}-rag`} filterUnits="userSpaceOnUse" {...box}>
        <feTurbulence type="fractalNoise" baseFrequency={n1(38 / h) / 10} numOctaves="4" seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale={n1(h * rag)} xChannelSelector="R" yChannelSelector="G" />
        <feGaussianBlur stdDeviation={Math.max(0.35, h * 0.009).toFixed(2)} />
      </filter>
      <linearGradient id={`${id}-base`} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y - up * h * 0.5}>
        <stop offset="0" stopColor="#fff" stopOpacity={hang ? 1 : 0} />
        <stop offset="1" stopColor="#fff" />
      </linearGradient>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" {...box}>
        <rect {...box} fill={`url(#${id}-base)`} />
      </mask>
      {range(5, (k) => (
        <radialGradient key={k} id={`${id}-${k}`} cx={0.5 + sun[0] * 0.5} cy={0.5 + sun[1] * 0.5} r="0.8">
          <stop offset="0" stopColor={lit} stopOpacity={0.1 + k * 0.2} />
          <stop offset="0.35" stopColor={lit} stopOpacity={0.05 + k * 0.11} />
          <stop offset="1" stopColor={lit} stopOpacity="0" />
        </radialGradient>
      ))}
      <g mask={`url(#${id}-m)`}>
        <g filter={`url(#${id}-rag)`}>
          {heads.map(({ px, py, r, tone }, i) => (
            <g key={i}>
              <circle cx={n1(px)} cy={n1(py)} r={n1(r)} fill={body} fillOpacity="0.72" />
              <circle cx={n1(px)} cy={n1(py)} r={n1(r)} fill={`url(#${id}-${tone})`} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

/** A sliver with two pointed ends: a streak of cloud, a glint on water */
export const sliver = (x: number, y: number, half: number, h: number) => `M${n1(x - half)} ${n1(y)}Q${n1(x - half * 0.1)} ${n1(y - h)} ${n1(x + half)} ${n1(y)}Q${n1(x + half * 0.1)} ${n1(y + h * 0.7)} ${n1(x - half)} ${n1(y)}Z`;

/** Long flat evening clouds: each a few slivers that run into each other, dark above, the low sun on the underside */
export function Streaks({ id, at, top, lit }: { id: string; at: [x: number, y: number, half: number, h: number][]; top: string; lit: string }) {
  return (
    <g>
      {at.map(([x, y, half, h], i) => (
        <g key={i}>
          <linearGradient id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={y - h} x2="0" y2={y + h * 0.7}>
            <stop offset="0" stopColor={top} stopOpacity="0.55" />
            <stop offset="0.55" stopColor={mix(top, lit, 0.45)} stopOpacity="0.85" />
            <stop offset="1" stopColor={lit} />
          </linearGradient>
          <path
            d={range(5, (k) => sliver(x + (k - 2) * half * 0.34 + (rnd(i * 9 + k) - 0.5) * half * 0.3, y + (rnd(i * 5 + k * 3) - 0.5) * h * 0.9, half * (0.42 + 0.34 * rnd(i * 7 + k)), h * (0.5 + 0.5 * rnd(i * 3 + k * 11)))).join('')}
            fill={`url(#${id}-${i})`}
          />
        </g>
      ))}
    </g>
  );
}

/*
 * The flag of Azerbaijan, 300 x 150 (official 1:2): three equal bands, blue above, red, green below, and in the
 * middle of the red one a white crescent and a white eight-pointed star, all in the official measures (on a flag of
 * height 1: crescent from circles of radius 0.15 and 0.125, their centres 1/30 apart, star 1/12 and 1/24, crescent and
 * star together centred) and in the colours of Constitutional Law 1331-VKQ of 2 November 2018 (e-qanun.az/framework/40675):
 * Pantone 306 C, Red 032 C and 362 C. The brighter set seen on old flags (313 C, 185 C, 3405 C) is no longer valid. The drawing itself is never changed: the cloth is 24 upright strips that ride one wave, each
 * shifted and sheared so its edges meet its neighbours', and folds of light and shadow travel over them in step.
 */
export const FLAG = { blue: '#00b5e2', red: '#ef3340', green: '#509e2f' };
const STRIPS = 24;
const STEP = 300 / STRIPS;
const WAVE = 16; // strips to one wave; season-state.scss has the same number of steps in kd-s-st-wave
const lift = (i: number) => 9 * Math.pow(i / STRIPS, 0.75);
const star = range(16, (i) => {
  const r = i % 2 ? 6.25 : 12.5;
  const a = (i * Math.PI) / 8 - Math.PI / 2;
  return `${(167.5 + r * Math.cos(a)).toFixed(2)} ${(75 + r * Math.sin(a)).toFixed(2)}`;
}).join('L');

export function Flag({ id, x, y, w, turn = 0, seconds = 5 }: { id: string; x: number; y: number; w: number; turn?: number; seconds?: number }) {
  const frames = Math.round((seconds * 30) / WAVE); // drawings in one step of the wave
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${w / 300})`}>
      <defs>
        <clipPath id={`${id}-strip`}>
          <rect x="0" y="-4" width={STEP + 1.8} height="160" />
        </clipPath>
        <g id={`${id}-cloth`}>
          <path d="M0 0H300V50.4H0Z" fill={FLAG.blue} />
          <path d="M0 50H300V100.4H0Z" fill={FLAG.red} />
          <path d="M0 100H300V150H0Z" fill={FLAG.green} />
          <use href={`#${id}-emblem`} />
        </g>
        <g id={`${id}-emblem`} fill="#fff">
          <path d="M160.469 61.458A22.5 22.5 0 1 0 160.469 88.542 18.75 18.75 0 1 1 160.469 61.458Z" />
          <path d={`M${star}Z`} />
        </g>
        {/* the folds: one wave of light and shadow, a strong fold and a weak one, leaning with the fall of the cloth */}
        <linearGradient id={`${id}-folds`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="192" y2="-39" spreadMethod="repeat">
          <stop offset="0" stopColor="#001a33" stopOpacity="0.05" />
          <stop offset="0.16" stopColor="#001a33" stopOpacity="0.5" />
          <stop offset="0.3" stopColor="#001a33" stopOpacity="0.14" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.52" stopColor="#fff" stopOpacity="0.34" />
          <stop offset="0.62" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.74" stopColor="#001a33" stopOpacity="0.2" />
          <stop offset="0.86" stopColor="#fff" stopOpacity="0.13" />
          <stop offset="1" stopColor="#001a33" stopOpacity="0.05" />
        </linearGradient>
        {/* still shade: darker by the pole, and a little towards the lower edge */}
        <linearGradient id={`${id}-hoist`}>
          <stop offset="0" stopColor="#00142b" stopOpacity="0.5" />
          <stop offset="0.09" stopColor="#00142b" stopOpacity="0.08" />
          <stop offset="0.2" stopColor="#00142b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-fall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#00142b" stopOpacity="0" />
          <stop offset="1" stopColor="#00142b" stopOpacity="0.26" />
        </linearGradient>
      </defs>
      {range(STRIPS, (i) => {
        const l = lift(i);
        const r = lift(i + 1);
        const at = (k: number) => Math.sin((-2 * Math.PI * k) / WAVE);
        const rest = vars({
          '--l': l.toFixed(3),
          '--r': r.toFixed(3),
          '--y': `${(l * at(i)).toFixed(3)}px`,
          '--k': `${((Math.atan((r * at(i + 1) - l * at(i)) / STEP) * 180) / Math.PI).toFixed(3)}deg`,
          '--t': `${seconds}s`,
          '--f': frames,
          animationDelay: `${((i % WAVE) / WAVE - 1) * seconds}s`,
        });
        return (
          <g key={i} transform={`translate(${i * STEP} 0)`}>
            <g className="kd-s-st-strip" style={rest}>
              <g clipPath={`url(#${id}-strip)`}>
                <use href={`#${id}-cloth`} x={-i * STEP} />
                <g transform={`translate(${-i * STEP} 0)`}>
                  <svg x="0" y="0" width="300" height="150" opacity={0.5 + 0.5 * Math.min(1, i / 9)}>
                    <rect className="kd-s-st-folds" x="-200" width="500" height="150" fill={`url(#${id}-folds)`} style={vars({ '--t': `${seconds}s`, '--f': frames * WAVE })} />
                  </svg>
                  <rect width="300" height="150" fill={`url(#${id}-hoist)`} />
                  <rect width="300" height="150" fill={`url(#${id}-fall)`} />
                  {/* the emblem once more over the shade: it stays white in every fold */}
                  <use href={`#${id}-emblem`} opacity="0.7" />
                </g>
              </g>
            </g>
          </g>
        );
      })}
    </g>
  );
}

/** A flagpole with a gold ball, from the top (x, y) down to `to` */
export function Pole({ id, x, y, to, w = 4 }: { id: string; x: number; y: number; to: number; w?: number }) {
  return (
    <g>
      <linearGradient id={`${id}-pole`}>
        <stop offset="0" stopColor="#6f7f94" />
        <stop offset="0.35" stopColor="#f4f8fc" />
        <stop offset="0.6" stopColor="#b6c2d0" />
        <stop offset="1" stopColor="#4c5a6e" />
      </linearGradient>
      <radialGradient id={`${id}-ball`} cx="0.35" cy="0.3">
        <stop offset="0" stopColor="#fffbe0" />
        <stop offset="0.45" stopColor="#f2c14e" />
        <stop offset="1" stopColor="#8a5a12" />
      </radialGradient>
      <path d={`M${x - w * 0.4} ${y}H${x + w * 0.4}L${x + w * 0.5} ${to}H${x - w * 0.5}Z`} fill={`url(#${id}-pole)`} />
      <rect x={x - w * 0.75} y={y - w * 0.3} width={w * 1.5} height={w * 0.7} rx={w * 0.2} fill="#c9962f" />
      <circle cx={x} cy={y - w * 1.05} r={w * 1.05} fill={`url(#${id}-ball)`} />
    </g>
  );
}

/** A rocky line between given corners, broken into smaller and smaller steps */
export function rough(points: P[], seed: number, amount = 0.16, depth = 4): P[] {
  let out = points;
  for (let d = 0; d < depth; d++) {
    const next: P[] = [];
    out.forEach((p, i) => {
      next.push(p);
      const q = out[i + 1];
      if (!q) return;
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const k = (rnd(seed + d * 97 + i * 13) - 0.5) * len * amount;
      next.push([(p[0] + q[0]) / 2 + k * 0.25, (p[1] + q[1]) / 2 + k]);
    });
    out = next;
  }
  return out;
}

/**
 * A mountain range: a ridge through `corners` (peak, valley, peak…, starting and ending low), lit from the left. From
 * each peak a broken spine runs down; left of it is the lit face, right of it the shaded one. Spurs leave the spine on
 * both sides: a wedge of shade under each spur of the lit face, a sliver of light along each spur of the shaded one.
 * `snow` lies on the peaks down to a torn edge.
 */
export function Range({ id, corners, base, seed, light, shade, foot, lean = 0.3, snow }: { id: string; corners: P[]; base: number; seed: number; light: string; shade: string; foot: string; lean?: number; snow?: string }) {
  const legs = corners.slice(1).map((c, i) => rough([corners[i], c], seed + i * 31, 0.24, 4));
  const ridge = legs.flatMap((l, i) => (i ? l.slice(1) : l));
  const peaks = corners.map((c, i) => ({ c, i })).filter(({ c, i }) => i > 0 && i < corners.length - 1 && c[1] < corners[i - 1][1] && c[1] < corners[i + 1][1]);
  const shape = `M${line(ridge)}L${corners[corners.length - 1][0]} ${base}L${corners[0][0]} ${base}Z`;
  const wedge = (a: P, b: P, c: P, k: number) => `M${line(rough([a, b], seed + k, 0.26, 3))}L${line(rough([c, a], seed + k + 5, 0.26, 3))}Z`;
  return (
    <g>
      <linearGradient id={`${id}-l`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={light} />
        <stop offset="0.35" stopColor={light} />
        <stop offset="1" stopColor={foot} />
      </linearGradient>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={shade} />
        <stop offset="0.55" stopColor={shade} stopOpacity="0.72" />
        <stop offset="1" stopColor={shade} stopOpacity="0" />
      </linearGradient>
      <clipPath id={`${id}-c`}>
        <path d={shape} />
      </clipPath>
      <path d={shape} fill={`url(#${id}-l)`} />
      <g clipPath={`url(#${id}-c)`}>
        {peaks.map(({ c, i }) => {
          const h = base - c[1];
          const v = corners[i + 1];
          const deep = base - v[1];
          const spine = rough([c, [c[0] + h * lean * 0.05, c[1] + h * 0.2], [c[0] + h * lean * 0.5, c[1] + h * 0.42], [c[0] + h * lean * 0.55, c[1] + h * 0.68], [c[0] + h * lean * 1.1, base]], seed + i * 57, 0.3, 2);
          // the next mountain stands a little in front: its foot runs back under this one's shade
          const fold = rough([v, [v[0] - deep * 0.18, v[1] + deep * 0.45], [v[0] - deep * 0.6, base]], seed + i * 63, 0.24, 3);
          const on = (t: number) => spine[Math.round(t * (spine.length - 1))];
          // the torn lower edge of the snow, from the spine out to the ridge, tongues in the gullies
          const edge = (to: P, side: number): P[] => {
            const from = on(0.44);
            return range(9, (k): P => {
              const t = k / 8;
              const tongue = (k % 2 ? 1 : -0.35) * h * (0.06 + 0.05 * rnd(seed + i * 11 + k + side * 40));
              return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + tongue * (1 - t)];
            });
          };
          const [l, r] = [legs[i - 1], legs[i]];
          const [nl, nr] = [Math.round(l.length * 0.46), Math.round(r.length * 0.42)];
          return (
            <g key={i}>
              <path d={`M${line(r)}L${line(fold)}L${line([...spine].reverse())}Z`} fill={`url(#${id}-s)`} />
              {range(5, (k) => {
                const a = on(0.1 + k * 0.17);
                const len = h * (0.3 + 0.22 * rnd(seed + i * 7 + k)) * (1 - k * 0.07);
                const out = 0.5 + 0.35 * rnd(seed + i * 23 + k);
                return (
                  <g key={k}>
                    <path d={wedge(a, [a[0] - len * (out + 0.2), a[1] + len * 0.86], [a[0] - len * 0.16, a[1] + len * (0.8 + 0.3 * rnd(seed + i * 29 + k))], i * 71 + k * 5)} fill={`url(#${id}-s)`} opacity={(0.42 + 0.3 * rnd(seed + i * 5 + k)).toFixed(2)} />
                    <path d={wedge([a[0] + 1, a[1] + len * 0.14], [a[0] + len * out, a[1] + len], [a[0] + len * (out - 0.2), a[1] + len * 1.04], i * 83 + k * 9)} fill={light} opacity={(0.16 + 0.16 * rnd(seed + i * 13 + k)).toFixed(2)} />
                  </g>
                );
              })}
              {range(2, (k) => {
                // gullies that start on the ridge itself, lower down
                const a = l[Math.round(l.length * (0.55 - k * 0.24))];
                const len = (base - a[1]) * (0.4 + 0.2 * rnd(seed + i * 37 + k));
                return <path key={k} d={wedge([a[0], a[1] + 1], [a[0] - len * 0.3, a[1] + len], [a[0] + len * 0.24, a[1] + len * 0.9], i * 91 + k * 7)} fill={`url(#${id}-s)`} opacity="0.4" />;
              })}
              {snow && (
                <>
                  <path d={`M${line(l.slice(nl))}L${line(spine.slice(0, Math.round(0.44 * (spine.length - 1)) + 1))}L${line(edge(l[nl], 0))}Z`} fill={snow} />
                  <path d={`M${line(r.slice(0, nr))}L${line(edge(r[nr - 1], 1).reverse())}L${line(spine.slice(0, Math.round(0.44 * (spine.length - 1)) + 1).reverse())}Z`} fill={mix(snow, shade, 0.48)} />
                  {range(2, (k) => {
                    const a = on(0.1 + k * 0.14);
                    const len = h * (0.13 + 0.03 * k);
                    return <path key={k} d={wedge(a, [a[0] - len * 0.8, a[1] + len * 0.8], [a[0] - len * 0.3, a[1] + len * 0.8], i * 71 + k * 5)} fill={mix(snow, shade, 0.48)} opacity="0.55" />;
                  })}
                </>
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
}

/** The light layer behind the page: `n` small shapes that fall or rise slowly. Colours and shapes: season-state.scss. */
export function Drift({ kind, n = 20 }: { kind: string; n?: number }) {
  return (
    <>
      {range(n, (i) => (
        <i key={i} className={`kd-s-st-drift kd-s-st-drift--${kind}`} style={vars({ '--i': i, '--x': `${(i * 37 + 5) % 100}%`, '--s': `${8 + ((i * 7) % 7)}px`, '--d': `${16 + ((i * 5) % 11)}s`, '--c': `var(--s-drift-${(i % 3) + 1})` })} />
      ))}
    </>
  );
}
