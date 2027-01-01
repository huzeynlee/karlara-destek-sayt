/*
 * The drawing table of the "world" family of day scenes (world.tsx): the SVG frame every scene is drawn in, and
 * the shapes several scenes share (carnation, candle, star field, snow, small moving dots).
 * The frame is 540 x 262, the right half of the welcome card on a laptop. It keeps its proportions, sits in the
 * card's bottom right corner and lets drawings run out of it, so hills and water reach under the words on a
 * wide card and nothing is stretched on a phone. Skies are CSS (--s-bg in season-world.scss).
 */
import type { CSSProperties, ReactNode } from 'react';

/** An evenly spread number from 0 to 1 that is always the same for the same place: no Math.random, same picture every time */
export function spread(i: number, salt = 0) {
  let n = Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(salt + 7, 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d);
  n = Math.imul(n ^ (n >>> 12), 0x297a2d39);
  return ((n ^ (n >>> 15)) >>> 0) / 4294967296;
}
/** The same, between two values */
export const between = (i: number, salt: number, from: number, to: number) => from + (to - from) * spread(i, salt);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** One decimal is enough for a drawing */
export const r1 = (n: number) => Math.round(n * 10) / 10;
export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** One layer of a scene. Moving parts live in their own layers, so the detailed still ones are painted once. */
export function Pic({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <svg className={`kd-s-w-pic ${className}`} viewBox="0 0 540 262" preserveAspectRatio="xMaxYMax meet" focusable="false">
      {children}
    </svg>
  );
}

/** Colour stops written short: [offset, colour, opacity] */
export const stops = (list: [number, string, number?][]) =>
  list.map(([at, color, opacity = 1]) => <stop key={at} offset={at} stopColor={color} stopOpacity={opacity} />);

/** A soft round light */
export function Glow({ id, x, y, r, ry = r, color, strength = 0.8 }: { id: string; x: number; y: number; r: number; ry?: number; color: string; strength?: number }) {
  return (
    <>
      <radialGradient id={id}>{stops([[0, color, strength], [0.35, color, strength * 0.42], [0.7, color, strength * 0.1], [1, color, 0]])}</radialGradient>
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill={`url(#${id})`} />
    </>
  );
}

/** Stars: small, uneven, denser towards the top right */
export function Stars({ count, salt = 0, x = [-560, 540], y = [0, 170], color = '#fff' }: { count: number; salt?: number; x?: [number, number]; y?: [number, number]; color?: string }) {
  return (
    <g fill={color}>
      {range(count).map((i) => (
        <circle key={i} cx={r1(between(i, salt, x[0], x[1]))} cy={r1(y[0] + (y[1] - y[0]) * spread(i, salt + 1) ** 1.4)} r={r1(0.4 + spread(i, salt + 2) ** 4 * 1.3)} opacity={r1(0.3 + spread(i, salt + 3) * 0.7)} />
      ))}
    </g>
  );
}

/** A few slow snowflakes inside the card (CSS moves them; at rest they hang in the air) */
export function Flakes({ count }: { count: number }) {
  return (
    <span className="kd-s-w-flakes">
      {range(count).map((i) => (
        <i key={i} style={vars({ left: `${r1(between(i, 41, 38, 99))}%`, top: `${r1(between(i, 42, 2, 84))}%`, '--z': `${r1(between(i, 43, 1.6, 4.4))}px`, '--i': i, opacity: r1(between(i, 44, 0.3, 0.9)) })} />
      ))}
    </span>
  );
}

/** One ruffled petal: a fan from the base (0 0) upwards, its edge waved and cut into teeth */
function petal(len: number, half: number, seed: number) {
  const teeth = 7;
  const at = (a: number, r: number) => `${r1(Math.sin(a) * r)} ${r1(-Math.cos(a) * r)}`;
  const wave = (t: number) => len * (0.93 + 0.07 * Math.cos(t * 1.5 + spread(seed, 1) * 6));
  let d = `M0 0C${r1(-half * len * 0.2)} ${r1(-len * 0.3)} ${at(-half * 1.2, len * 0.62)} ${at(-half, wave(0) * 0.9)}`;
  for (let t = 0; t <= teeth; t++) {
    const a = -half + (2 * half * t) / teeth;
    d += `L${at(a, wave(t))}`;
    if (t < teeth) d += `L${at(a + half / teeth, wave(t + 0.5) * (0.87 + 0.06 * spread(t, seed)))}`;
  }
  return `${d}C${at(half * 1.2, len * 0.62)} ${r1(half * len * 0.2)} ${r1(-len * 0.3)} 0 0Z`;
}

/** Petals of a carnation in loose rings from the back of the flower to its heart */
const bloom = [
  { n: 14, len: 26, half: 0.46, y: -10, shade: 0 },
  { n: 10, len: 22.5, half: 0.52, y: -11, shade: 1 },
  { n: 9, len: 18, half: 0.55, y: -13, shade: 1 },
  { n: 8, len: 13, half: 0.62, y: -15, shade: 2 },
  { n: 6, len: 8.5, half: 0.75, y: -16.5, shade: 3 },
].flatMap((ring, k) =>
  range(ring.n).map((i) => {
    // Uneven lengths, angles and centres: a carnation is a crumpled flower, not a rosette
    const len = ring.len * (0.9 + spread(i, 90 + k) * 0.14);
    const shift = [r1((spread(i, 97 + k) - 0.5) * 5), r1(ring.y + (spread(i, 99 + k) - 0.5) * 4)];
    return { shade: ring.shade, shift, angle: r1((360 / ring.n) * (i + (k % 2) * 0.5) + (spread(i, 95 + k) - 0.5) * (k ? 24 : 12)), d: petal(len, ring.half * (0.85 + spread(i, 93 + k) * 0.4), i * 3 + k * 50 + 11) };
  }),
);

const lie = (p: (typeof bloom)[number]) => `translate(${p.shift[0]} ${p.shift[1]}) scale(1 .88) rotate(${p.angle})`;

/** The reds every carnation uses; one definition for each scene, by prefix */
export function CarnationInk({ id, reds = ['#4d0410', '#8f0a1c', '#c8162b', '#ea3346', '#ff7d82'], shade = 0.42 }: { id: string; reds?: string[]; shade?: number }) {
  return (
    <>
      {[27, 21, 14, 9].map((r, s) => (
        <radialGradient key={s} id={`${id}-p${s}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r}>
          {stops([[0, reds[0]], [0.4, reds[0]], [0.66, reds[1]], [0.86, reds[2]], [0.97, reds[3]], [1, reds[4]]])}
        </radialGradient>
      ))}
      <radialGradient id={`${id}-form`} gradientUnits="userSpaceOnUse" cx="-4" cy="-20" r="34">{stops([[0, reds[4], 0.34], [0.4, reds[4], 0], [0.5, '#1a0006', 0], [1, '#1a0006', shade]])}</radialGradient>
      <clipPath id={`${id}-petals`}>{bloom.filter((p) => p.shade === 0).map((p, i) => <path key={i} d={p.d} transform={lie(p)} />)}</clipPath>
      <linearGradient id={`${id}-cup`}>{stops([[0, '#1d3a24'], [0.45, '#5d8a55'], [1, '#16301d']])}</linearGradient>
    </>
  );
}

/** A cut carnation, its flower at 0 0 opening upwards and its stem going down; turn and place it with `at`.
    In a bunch the stems go first and the flowers after them (`part`), so that no leaf lies across a flower */
export function Carnation({ id, at, stem = 110, bend = 8, part }: { id: string; at: string; stem?: number; bend?: number; part?: 'stem' | 'flower' }) {
  const s = stem;
  const green = part !== 'flower' && (
    <>
      <path d={`M0 14C${bend} ${s * 0.35} ${-bend} ${s * 0.7} 0 ${s}`} fill="none" stroke="#1b3a22" strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M-0.8 14C${bend - 0.8} ${s * 0.35} ${-bend - 0.8} ${s * 0.7} -0.8 ${s}`} fill="none" stroke="#6f9c64" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
      {/* narrow leaves in pairs at the joints, as carnations have */}
      <path d={`M${bend * 0.35} ${s * 0.42}C-9 ${s * 0.36} -15 ${s * 0.22} -14 ${s * 0.12} -8 ${s * 0.24} 1 ${s * 0.3} ${bend * 0.35} ${s * 0.42}Z`} fill="#2f5a35" />
      <path d={`M${bend * 0.35} ${s * 0.42}C12 ${s * 0.38} 18 ${s * 0.27} 19 ${s * 0.18} 11 ${s * 0.27} 4 ${s * 0.32} ${bend * 0.35} ${s * 0.42}Z`} fill="#40703f" />
      <path d={`M${-bend * 0.4} ${s * 0.72}C-13 ${s * 0.68} -19 ${s * 0.58} -20 ${s * 0.48} -12 ${s * 0.58} -4 ${s * 0.62} ${-bend * 0.4} ${s * 0.72}Z`} fill="#40703f" />
      <path d={`M${bend * 0.35} ${s * 0.42}C-8 ${s * 0.35} -13 ${s * 0.22} -14 ${s * 0.12}M${bend * 0.35} ${s * 0.42}C11 ${s * 0.37} 17 ${s * 0.27} 19 ${s * 0.18}M${-bend * 0.4} ${s * 0.72}C-12 ${s * 0.67} -18 ${s * 0.58} -20 ${s * 0.48}`} fill="none" stroke="#8fb97f" strokeWidth="0.7" opacity="0.7" />
    </>
  );
  if (part === 'stem') return <g transform={at} strokeLinejoin="round">{green}</g>;
  return (
    <g transform={at} strokeLinejoin="round">
      {green}
      {/* the green cup, then the petals over its rim */}
      <path d="M-5.6 0C-6.6 8 -4.6 17 0 19.5 4.6 17 6.6 8 5.6 0Z" fill={`url(#${id}-cup)`} />
      {bloom.map((p, i) => (
        <path key={i} d={p.d} transform={lie(p)} fill={`url(#${id}-p${p.shade})`} stroke="#3d020c" strokeWidth="0.45" strokeOpacity="0.5" />
      ))}
      <circle cx="0" cy="-11" r="32" fill={`url(#${id}-form)`} clipPath={`url(#${id}-petals)`} />
    </g>
  );
}

/** One fallen petal lying flat, in the same ink; 0 0 is its foot */
export function FallenPetal({ id, x, y, turn, s = 1, n = 0 }: { id: string; x: number; y: number; turn: number; s?: number; n?: number }) {
  const d = petal(26, 0.74, n * 7 + 3);
  const at = `scale(${s} ${r1(s * 0.66 * 100) / 100}) rotate(${turn})`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={d} transform={`translate(2 3) ${at}`} fill="#02040a" opacity="0.5" />
      <path d={d} transform={at} fill={`url(#${id}-p0)`} stroke="#3d020c" strokeWidth="0.5" />
      <path d="M0 -3C-4 -9 -6 -15 -7 -21M0 -3C0 -10 0 -16 1 -22M0 -3C4 -9 7 -14 8 -20" transform={at} fill="none" stroke="#ff9aa0" strokeWidth="0.7" strokeLinecap="round" opacity="0.2" />
    </g>
  );
}

/** The colours of wax and flame; one definition for each scene, by prefix */
export function CandleInk({ id, wax = ['#b98a5a', '#fff3d8', '#e3b981', '#7d5638'] }: { id: string; wax?: string[] }) {
  return (
    <>
      <linearGradient id={`${id}-wax`}>{stops([[0, wax[0]], [0.32, wax[1]], [0.62, wax[2]], [1, wax[3]]])}</linearGradient>
      <linearGradient id={`${id}-melt`} x1="0" y1="0" x2="0" y2="1">{stops([[0, '#ffe9b0', 0.95], [0.5, '#ffb65c', 0.3], [1, '#000', 0.34]])}</linearGradient>
      <radialGradient id={`${id}-flame`} cx="0.5" cy="0.72" r="0.72">{stops([[0, '#fffdf0'], [0.3, '#fff0ae'], [0.62, '#ffc24d'], [1, '#f47a1f']])}</radialGradient>
      <linearGradient id={`${id}-foot`} x1="0" y1="1" x2="0" y2="0">{stops([[0, '#3f6fe0', 0.85], [0.14, '#6b93ee', 0.45], [0.32, '#9db6f2', 0]])}</linearGradient>
      <radialGradient id={`${id}-halo`}>{stops([[0, '#ffdf9a', 0.75], [0.22, '#ffb85a', 0.36], [0.55, '#ff9a3d', 0.11], [1, '#ff8a2b', 0]])}</radialGradient>
    </>
  );
}

/** A candle standing on 0 0, `h` tall and `w` wide; the flame breathes (kd-s-w-flame) */
export function Candle({ id, x, y, h, w = 16, halo = 70, n = 0 }: { id: string; x: number; y: number; h: number; w?: number; halo?: number; n?: number }) {
  const c = w / 2;
  const top = -h;
  const drip = 6 + spread(n, 61) * h * 0.3;
  const drip2 = 4 + spread(n, 62) * h * 0.2;
  const side = spread(n, 63) > 0.5 ? 1 : -1;
  /** A run of wax from the rim: thin where it leaves, a full drop where it stopped */
  const run = (x: number, l: number, k: number) => `M${r1(x - k * 2)} ${r1(top + 1)}C${r1(x - k * 0.7)} ${r1(top + 1.6)} ${r1(x - k * 0.6)} ${r1(top + l * 0.35)} ${r1(x - k * 0.7)} ${r1(top + l * 0.7)}C${r1(x - k * 1.3)} ${r1(top + l + k)} ${r1(x - k * 0.6)} ${r1(top + l + k * 2)} ${r1(x)} ${r1(top + l + k * 2)}S${r1(x + k * 1.3)} ${r1(top + l + k)} ${r1(x + k * 0.7)} ${r1(top + l * 0.7)}C${r1(x + k * 0.6)} ${r1(top + l * 0.35)} ${r1(x + k * 0.7)} ${r1(top + 1.6)} ${r1(x + k * 2)} ${r1(top + 1)}Z`;
  const flame = `M0 ${top - w * 0.1}C${-w * 0.34} ${top - w * 0.24} ${-w * 0.36} ${top - w * 0.72} ${-w * 0.12} ${top - w * 1.14}C${-w * 0.03} ${top - w * 1.3} ${w * 0.02} ${top - w * 1.5} ${w * 0.04} ${top - w * 1.72}C${w * 0.12} ${top - w * 1.34} ${w * 0.34} ${top - w * 0.88} ${w * 0.3} ${top - w * 0.5}C${w * 0.27} ${top - w * 0.24} ${w * 0.14} ${top - w * 0.12} 0 ${top - w * 0.1}Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy={top - w * 0.9} rx={halo} ry={halo} fill={`url(#${id}-halo)`} />
      {/* the body, a little uneven at the rim, with two runs of wax */}
      <path id={`${id}-b${n}`} d={`M${-c} 0V${top + 2}C${-c} ${top - 1.5} ${-c * 0.5} ${top - 0.5} 0 ${top + 0.6}C${c * 0.5} ${top - 0.5} ${c} ${top - 2} ${c} ${top + 2}V0C${c * 0.6} ${w * 0.16} ${-c * 0.6} ${w * 0.16} ${-c} 0Z`} fill={`url(#${id}-wax)`} />
      <path d={`M${-c} 0V${top + 2}H${c}V0C${c * 0.6} ${w * 0.16} ${-c * 0.6} ${w * 0.16} ${-c} 0Z`} fill={`url(#${id}-melt)`} />
      <g transform={`scale(${side} 1)`}>
        <path d={run(c * 0.38, drip, w * 0.1)} transform={`translate(${w * 0.05} ${w * 0.05})`} fill="#6b3d1c" opacity="0.28" />
        <path d={run(c * 0.38, drip, w * 0.1)} fill="#ffefcf" opacity="0.92" />
        <path d={run(-c * 0.82, drip2, w * 0.085)} fill="#fff3da" opacity="0.8" />
        <path d={run(-c * 0.2, drip2 * 0.5, w * 0.07)} fill="#fff6e2" opacity="0.7" />
      </g>
      <ellipse cx="0" cy={top + 0.8} rx={c * 0.86} ry={w * 0.13} fill="#ffe3a0" />
      <path d={`M0 ${top + 0.8}C0.4 ${top - 2} -0.3 ${top - 3} 0.3 ${top - w * 0.34}`} fill="none" stroke="#3a2417" strokeWidth={Math.max(0.9, w * 0.08)} strokeLinecap="round" />
      <g className="kd-s-w-flame" style={vars({ transformOrigin: `0px ${top - 2}px`, '--i': n })}>
        <path d={flame} fill={`url(#${id}-flame)`} />
        <path d={flame} fill={`url(#${id}-foot)`} />
        <path d={`M0 ${top - w * 0.34}C${-w * 0.17} ${top - w * 0.46} ${-w * 0.15} ${top - w * 0.8} 0 ${top - w * 1.12}C${w * 0.15} ${top - w * 0.84} ${w * 0.17} ${top - w * 0.48} 0 ${top - w * 0.34}Z`} fill="#fffef4" opacity="0.85" />
      </g>
    </g>
  );
}

/** The elements of a light layer behind the page. Place, size, speed and number come from the index; each has its own
    resting place (--x, --y), so the layer is a quiet scatter when motion is off */
export function Drift({ count, kind, children }: { count: number; kind: string; children?: (i: number) => ReactNode }) {
  return (
    <span className={`kd-s-w-drift kd-s-w-drift--${kind}`}>
      {range(count).map((i) => (
        <i key={i} style={vars({ '--i': i, '--x': `${(i * 37 + 9) % 100}%`, '--y': `${(i * 61 + 13) % 100}vh`, '--k': r1(between(i, 71, 0.6, 1.5)), '--d': `${Math.round(between(i, 72, 26, 46))}s` })}>{children?.(i)}</i>
      ))}
    </span>
  );
}

/** A soft skyline of hills from the card's far left to its right edge, filled down past the bottom */
export function hills(seed: number, base: number, rise: number, step = 90) {
  const pts: [number, number][] = [];
  for (let x = -620, i = 0; x <= 540 + step * 2; x += step, i++) pts.push([x + (spread(i, seed) - 0.5) * step * 0.5, base - spread(i, seed + 1) * rise]);
  let d = `M-640 620L${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) d += `Q${r1(pts[i][0])} ${r1(pts[i][1])} ${r1((pts[i][0] + pts[i + 1][0]) / 2)} ${r1((pts[i][1] + pts[i + 1][1]) / 2)}`;
  return `${d}V620Z`;
}

/** A bare tree or branch as strokes, thick ones first: index 0 is the trunk. Angles in degrees, 0 = straight up */
export function branches(x: number, y: number, angle: number, len: number, depth: number, seed: number, open = 30) {
  const levels: string[] = range(depth + 1).map(() => '');
  const tips: [number, number, number][] = [];
  const grow = (px: number, py: number, a: number, l: number, level: number, n: number) => {
    const rad = (a * Math.PI) / 180;
    const ex = px + Math.sin(rad) * l;
    const ey = py - Math.cos(rad) * l;
    const sway = (spread(n, seed) - 0.5) * l * 0.34;
    levels[level] += `M${r1(px)} ${r1(py)}Q${r1((px + ex) / 2 + Math.cos(rad) * sway)} ${r1((py + ey) / 2 + Math.sin(rad) * sway)} ${r1(ex)} ${r1(ey)}`;
    if (level === depth) {
      tips.push([ex, ey, a]);
      return;
    }
    const arms = spread(n, seed + 2) > 0.55 ? 3 : 2;
    for (let k = 0; k < arms; k++) {
      const t = arms === 2 ? (k ? 1 : -1) : k - 1;
      grow(ex, ey, a + t * open * (0.65 + spread(n * 3 + k, seed + 3) * 0.7) + (spread(n * 3 + k, seed + 5) - 0.5) * 12, l * (0.64 + spread(n * 3 + k, seed + 4) * 0.2), level + 1, n * 3 + k + 1);
    }
  };
  grow(x, y, angle, len, 0, 1);
  return { levels, tips };
}

/** A limb that thins towards its end, filled: a smooth line through the points, `from` wide at the first and `to` at the last */
export function taper(pts: [number, number][], from: number, to: number, seed = 0) {
  const p = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  const line: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    for (let k = 0; k < 8; k++) {
      const t = k / 8;
      line.push([0, 1].map((c) => {
        const [a, b, e, f] = [p(i - 1)[c], p(i)[c], p(i + 1)[c], p(i + 2)[c]];
        return 0.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - f) * t * t + (3 * b - a - 3 * e + f) * t ** 3);
      }) as [number, number]);
    }
  }
  line.push(pts[pts.length - 1]);
  const side = (k: 1 | -1) =>
    line.map(([x, y], i) => {
      const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const half = ((from + (to - from) * (i / (line.length - 1)) ** 0.8) / 2) * (0.86 + spread(i, seed + k + 5) * 0.28);
      return `${r1(x - ((b[1] - a[1]) / len) * half * k)} ${r1(y + ((b[0] - a[0]) / len) * half * k)}`;
    });
  return `M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`;
}
