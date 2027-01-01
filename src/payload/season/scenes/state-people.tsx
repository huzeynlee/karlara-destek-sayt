/*
 * Constitution Day (the book of laws and the scales in a columned hall, before a şəbəkə screen) and National Revival Day
 * (a crowd of small lights under a dawn in the three colours). Drawn in code, no image files.
 */
import { FLAG, Glow, Layer, line, n1, type P, range, rnd, vars, Wash } from './state-kit';

/** Specks of light that rise and go out, in four groups, a sheet each */
function Motes({ n, x, y, color }: { n: number; x: P; y: P; color: string }) {
  return (
    <>
      {range(4, (g) => (
        <Layer key={g} move="kd-s-st-mote" style={vars({ '--i': g, fill: color })}>
          {range(n, (i) => (i % 4 === g ? <circle key={i} cx={n1(x[0] + rnd(i + 5) * (x[1] - x[0]))} cy={n1(y[1] - rnd(i + 31) * (y[1] - y[0]))} r={n1(0.9 + rnd(i) * 1.3)} /> : null))}
        </Layer>
      ))}
    </>
  );
}

/* ---------- Constitution Day ---------- */

const MID = 545;
/** A point on the open page: u from the spine (0) to the outer edge (1), v from the far edge (0) to the near one (1) */
const page = (side: 1 | -1, u: number, v: number, drop = 0): P => {
  const rise = Math.sin(Math.PI * Math.pow(u, 0.62));
  return [MID + side * u * (150 + 27 * v), 207 + 41 * v - (17 + 4 * v) * rise + 4 * u + drop];
};
const along = (side: 1 | -1, v: number, from = 0, to = 1, drop = 0) => range(15, (i) => page(side, from + ((to - from) * i) / 14, v, drop));
const sheet = (side: 1 | -1) => `M${line(along(side, 0))}L${line(along(side, 1).reverse())}Z`;

/** The octagram of şəbəkə lattice work, radius r */
const octagram = (x: number, y: number, r: number) =>
  `M${line(range(16, (i): P => [x + (i % 2 ? r * 0.7654 : r) * Math.cos((i * Math.PI) / 8), y + (i % 2 ? r * 0.7654 : r) * Math.sin((i * Math.PI) / 8)]))}Z`;
const GLASS = ['#2f8fd0', '#c8324f', '#e0a53a', '#27a87c'];

/** A tall square screen of coloured glass in a carved walnut lattice */
function Screen({ x, w }: { x: number; w: number }) {
  const T = 30;
  const cells = range(11, (r) => range(9, (c) => ({ cx: x + (c - 4) * T, cy: -18 + r * T, k: (r + c) % 2 ? 1 + ((r * 2 + c) % 3) : 0 }))).flat();
  return (
    <g>
      <clipPath id="kd-ks-c">
        <rect x={x - w} y="-20" width={w * 2} height="300" />
      </clipPath>
      <g clipPath="url(#kd-ks-c)">
        <rect x={x - w} y="-20" width={w * 2} height="300" fill="#8a5a24" />
        {GLASS.map((c, k) => (
          <path key={c} d={cells.filter((q) => q.k === k).map((q) => octagram(q.cx, q.cy, T / 2)).join('')} fill={c} opacity="0.8" />
        ))}
        {/* light of the glass: brighter in the middle of each star */}
        <path d={cells.map((q) => octagram(q.cx, q.cy, T * 0.2)).join('')} fill="#fff6d2" opacity="0.5" />
        <path d={cells.map((q) => octagram(q.cx, q.cy, T / 2)).join('')} fill="none" stroke="#2e170b" strokeWidth="2.6" />
        <path d={cells.map((q) => octagram(q.cx, q.cy, T / 2) + octagram(q.cx, q.cy, T * 0.2)).join('')} fill="none" stroke="#e9bd62" strokeWidth="0.9" />
        <rect x={x - w} y="-20" width={w * 2} height="300" fill="url(#kd-ks-veil)" />
      </g>
      <path d={`M${x - w} -20V280M${x + w} -20V280`} stroke="#2a140a" strokeWidth="9" />
      <path d={`M${x - w} -20V280M${x + w} -20V280`} stroke="url(#kd-ks-gold)" strokeWidth="3" />
    </g>
  );
}

/** A fluted marble column under a beam; the light of the hall comes from `side` */
function Column({ x, w, side }: { x: number; w: number; side: 1 | -1 }) {
  return (
    <g>
      <rect x={x - w} y="34" width={w * 2} height="240" fill={`url(#kd-ks-marble${side})`} />
      {range(5, (i) => {
        // flutes: narrower towards the edges, as on a round shaft
        const cx = x + Math.sin(((i - 2) * Math.PI) / 6.4) * w * 0.92;
        const half = w * 0.13 * Math.cos(((i - 2) * Math.PI) / 6.4);
        return (
          <g key={i}>
            <path d={`M${n1(cx - half)} 250V48A${n1(half)} ${n1(half)} 0 0 1 ${n1(cx + half)} 48V250Z`} fill="#3a1b14" opacity="0.42" />
            <path d={`M${n1(cx + side * half)} 48V250`} stroke="#fff3d6" strokeOpacity="0.5" strokeWidth="0.8" />
          </g>
        );
      })}
      {/* capital: two scrolls between a slab and a ring */}
      <rect x={x - w * 1.5} y="10" width={w * 3} height="7" rx="1" fill="#f0d9ae" />
      <path d={`M${x - w * 1.35} 17H${x + w * 1.35}V24C${x + w * 0.6} 30 ${x - w * 0.6} 30 ${x - w * 1.35} 24Z`} fill="#cfa877" />
      {([-1, 1] as const).map((m) => (
        <g key={m} fill="none" stroke="#7a4a2a">
          <circle cx={x + m * w * 1.12} cy="26" r="7" fill="#ecd2a4" strokeWidth="1" />
          <path d={`M${x + m * w * 1.12 - 4} 26a4 4 0 1 1 4 4 2.6 2.6 0 1 1 1.4-4.6`} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
      <rect x={x - w * 1.06} y="33" width={w * 2.12} height="4" rx="2" fill="url(#kd-ks-gold)" />
      <rect x={x - w * 1.2} y="252" width={w * 2.4} height="26" fill="#b98d60" />
      <rect x={x - w * 1.2} y="250" width={w * 2.4} height="4" rx="2" fill="#f3dcb0" />
    </g>
  );
}

/** One pan of the scales on three chains, hung from 0 0 */
function Pan() {
  return (
    <g>
      <path d="M0 0-25 62M0 0 25 62M0 0 3 65" fill="none" stroke="#5a3a10" strokeWidth="2.4" />
      <path d="M0 0-25 62M0 0 25 62M0 0 3 65" fill="none" stroke="#ffe39a" strokeWidth="1.2" strokeDasharray="2.6 1.4" />
      <ellipse cx="0" cy="62" rx="29" ry="5.4" fill="#7c5113" />
      <path d="M-29 62C-26 80-10 85 0 85 10 85 26 80 29 62 20 69-20 69-29 62Z" fill="url(#kd-ks-gold)" />
      <path d="M-29 62A29 5.4 0 0 0 29 62" fill="none" stroke="#fff3c6" strokeWidth="1.2" />
      <path d="M-20 73C-14 79-6 81 0 81" fill="none" stroke="#fff3c6" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
      <circle cx="0" cy="87" r="2.2" fill="#e9b949" />
      <circle cx="0" cy="0" r="3" fill="#ffe39a" stroke="#7c5113" strokeWidth="0.8" />
    </g>
  );
}

/** Constitution Day, 12 November: an open book of laws sends up light, the scales find their balance over it */
export function Konstitusiya() {
  return (
    <>
      <Layer fade="kd-ks">
        <defs>
          <linearGradient id="kd-ks-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff2bd" />
            <stop offset="0.4" stopColor="#edbd50" />
            <stop offset="0.75" stopColor="#b47a20" />
            <stop offset="1" stopColor="#f6d47c" />
          </linearGradient>
          <radialGradient id="kd-ks-veil" gradientUnits="userSpaceOnUse" cx={MID} cy="215" r="240">
            <stop offset="0" stopColor="#ffe7a6" stopOpacity="0.6" />
            <stop offset="0.34" stopColor="#7a3a18" stopOpacity="0.14" />
            <stop offset="1" stopColor="#240a08" stopOpacity="0.66" />
          </radialGradient>
        </defs>
        <Wash id="kd-ks-wall" colors={[[0, '#4a1c14'], [0.6, '#6d2f1c'], [1, '#3a140e']]} />
        {([-1, 1] as const).map((side) => (
          <linearGradient key={side} id={`kd-ks-marble${side}`} x1={side === 1 ? 0 : 1} y1="0" x2={side === 1 ? 1 : 0} y2="0">
            <stop offset="0" stopColor="#4f2a20" />
            <stop offset="0.45" stopColor="#b88a62" />
            <stop offset="0.82" stopColor="#fbe7c0" />
            <stop offset="1" stopColor="#c99c6e" />
          </linearGradient>
        ))}
        {/* panelling of the wall */}
        {range(6, (i) => (
          <path key={i} d={`M${108 + i * 44} 40h32v86h-32ZM${108 + i * 44} 140h32v140h-32Z`} fill="#2a0e09" fillOpacity="0.3" stroke="#c98a4a" strokeOpacity="0.35" strokeWidth="1" />
        ))}
        <rect x="660" y="-20" width="120" height="300" fill="#4a1c14" />
        <Screen x={MID} w={118} />
        <rect x="90" y="-700" width="700" height="708" fill="#3a150d" />
        <rect x="90" y="6" width="700" height="3.4" fill="url(#kd-ks-gold)" />
        <Column x={398} w={19} side={1} />
        <Column x={700} w={19} side={-1} />
        <Glow id="kd-ks-light" x={MID} y={216} r={260} ry={150} color="#ffe9a8" peak={0.85} mid={0.35} />
      </Layer>
      {range(3, (g) => (
        <Layer key={g} move="kd-s-st-ray" style={vars({ '--i': g })}>
          <linearGradient id={`kd-ks-beam${g}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#fff3c0" stopOpacity="0.6" />
            <stop offset="1" stopColor="#fff3c0" stopOpacity="0" />
          </linearGradient>
          <filter id={`kd-ks-soft${g}`} filterUnits="userSpaceOnUse" x="280" y="-20" width="520" height="250">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <g filter={`url(#kd-ks-soft${g})`}>
            {[[-150, -215], [-70, -84], [8, 20], [84, 104], [160, 222]].map(([a, b], i) =>
              i % 3 === g ? <path key={a} d={`M${MID + a * 0.55} 212L${MID + b * 1.05 - 26} -10H${MID + b * 1.05 + 30}L${MID + a * 0.55 + 46} 212Z`} fill={`url(#kd-ks-beam${g})`} /> : null,
            )}
          </g>
        </Layer>
      ))}
      <Layer live>
        {/* pillar */}
        <path d={`M${MID - 5} 60H${MID + 5}L${MID + 7} 214H${MID - 7}Z`} fill="#4a2f0d" />
        <path d={`M${MID - 3.6} 60H${MID + 3.6}L${MID + 5.4} 214H${MID - 5.4}Z`} fill="url(#kd-ks-gold)" />
        {[96, 150].map((y) => (
          <g key={y}>
            <ellipse cx={MID} cy={y} rx="9" ry="4.4" fill="#4a2f0d" />
            <ellipse cx={MID} cy={y - 0.6} rx="7.6" ry="3.4" fill="url(#kd-ks-gold)" />
          </g>
        ))}
        <g className="kd-s-st-beam">
          <path d={`M${MID - 92} 48C${MID - 84} 38 ${MID - 64} 50 ${MID - 40} 50 ${MID - 20} 50 ${MID - 14} 38 ${MID} 38 ${MID + 14} 38 ${MID + 20} 50 ${MID + 40} 50 ${MID + 64} 50 ${MID + 84} 38 ${MID + 92} 48 ${MID + 82} 58 ${MID + 62} 60 ${MID + 40} 59 ${MID + 20} 58 ${MID + 12} 62 ${MID} 62 ${MID - 12} 62 ${MID - 20} 58 ${MID - 40} 59 ${MID - 62} 60 ${MID - 82} 58 ${MID - 92} 48Z`} fill="url(#kd-ks-gold)" stroke="#5a3a10" strokeWidth="1.2" />
          <path d={`M${MID - 84} 47C${MID - 66} 53 ${MID - 50} 53 ${MID - 34} 52M${MID + 34} 52C${MID + 50} 53 ${MID + 66} 53 ${MID + 84} 47`} fill="none" stroke="#fff6d4" strokeWidth="1.4" strokeLinecap="round" />
          {[-92, 92].map((d) => (
            <g key={d} transform={`translate(${MID + d} 50)`}>
              <g className="kd-s-st-pan">
                <Pan />
              </g>
            </g>
          ))}
        </g>
        <circle cx={MID} cy="50" r="9" fill="url(#kd-ks-gold)" stroke="#5a3a10" strokeWidth="1.2" />
        <circle cx={MID} cy="50" r="3.4" fill="#fff6d4" />
        <path d={`M${MID - 5} 38C${MID - 7} 30 ${MID - 3} 27 ${MID} 18 ${MID + 3} 27 ${MID + 7} 30 ${MID + 5} 38Z`} fill="url(#kd-ks-gold)" stroke="#5a3a10" strokeWidth="1" />
      </Layer>
      <Layer>
        <defs>
          {([-1, 1] as const).map((side) => (
            <linearGradient key={side} id={`kd-ks-page${side}`} gradientUnits="userSpaceOnUse" x1={MID} y1="0" x2={MID + side * 176} y2="0">
              <stop offset="0" stopColor="#c89a55" />
              <stop offset="0.1" stopColor="#fff3cf" />
              <stop offset="0.5" stopColor="#fffdf3" />
              <stop offset="1" stopColor="#ecd6a4" />
            </linearGradient>
          ))}
        </defs>
        {/* the desk the book lies on */}
        <linearGradient id="kd-ks-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a4a24" />
          <stop offset="1" stopColor="#3a170d" />
        </linearGradient>
        <path d="M322 246H770V280H306Z" fill="url(#kd-ks-desk)" />
        <path d="M322 246H770" stroke="#f0c076" strokeWidth="1.2" />
        <ellipse cx={MID} cy="264" rx="206" ry="13" fill="#1d0705" opacity="0.55" />
        {([-1, 1] as const).map((side) => (
          <g key={side}>
            {/* cover, then the block of pages under the open one */}
            <path d={`M${line([...along(side, 1, 0, 1, 16), [MID + side * 190, 268], [MID + side * 168, 208]])}L${line(along(side, 0).reverse())}Z`} fill="#123a78" stroke="#edbd50" strokeWidth="1.3" />
            <path d={`M${line(along(side, 1))}L${line(along(side, 1, 0, 1, 12).reverse())}Z`} fill="#d9bd84" />
            {range(5, (i) => (
              <path key={i} d={`M${line(along(side, 1, 0, 1, 2 + i * 2.2))}`} fill="none" stroke="#8d6a34" strokeOpacity="0.55" strokeWidth="0.6" />
            ))}
            <path d={sheet(side)} fill={`url(#kd-ks-page${side})`} />
            {/* lines of print; the left page carries the title */}
            {range(8, (r) => {
              const v = 0.17 + r * 0.095;
              if (side === -1 && r < 3) return null;
              return (
                <path key={r} d={`M${line(along(side, v, r === 0 ? 0.34 : 0.17, r === 0 ? 0.68 : r % 4 === 3 ? 0.56 : 0.87))}`} fill="none" stroke={r === 0 ? '#9c6a1c' : '#7b6442'} strokeOpacity={r === 0 ? 0.95 : 0.55} strokeWidth={r === 0 ? 2 : 1.1} strokeLinecap="round" />
              );
            })}
            <path d={`M${line(along(side, 1))}`} fill="none" stroke="#fffdf0" strokeWidth="1.1" />
          </g>
        ))}
        <path id="kd-ks-title" d={`M${line(along(-1, 0.4, 0.95, 0.06))}`} fill="none" />
        <text fontSize="13.5" fontWeight="800" letterSpacing="0.6" fill="#8f5a12" textAnchor="middle">
          <textPath href="#kd-ks-title" startOffset="50%">
            KONSTİTUSİYA
          </textPath>
        </text>
        {/* ribbon bookmark */}
        <path d={`M${MID - 3} 207C${MID - 5} 226 ${MID + 2} 240 ${MID - 2} 252L${MID - 4} 275H${MID + 7}L${MID + 5} 252C${MID + 8} 238 ${MID + 2} 224 ${MID + 3} 207Z`} fill="#b3173c" />
        <path d={`M${MID - 1} 210C${MID - 2} 228 ${MID + 4} 240 ${MID + 1} 254`} fill="none" stroke="#ff8a9c" strokeWidth="1" opacity="0.8" />
      </Layer>
      <Motes n={16} x={[MID - 130, MID + 130]} y={[84, 204]} color="#fff6cf" />
    </>
  );
}

/* ---------- National Revival Day ---------- */

/**
 * A curtain of light across the sky: it stands on a waving lower edge, brightest there, and fades upward; a mask of
 * uneven light across it makes the rays.
 */
function Curtain({ id, color, edge, y, a, len, shift, h, seed }: { id: string; color: string; edge: string; y: number; a: number; len: number; shift: number; h: number; seed: number }) {
  const low = `M${line(range(70, (i): P => [100 + i * 10, y + a * Math.sin((100 + i * 10) / len + shift) + a * 0.5 * Math.sin((100 + i * 10) / (len * 0.47) + shift * 2)]))}`;
  const ray = (x: number) => 0.74 + 0.2 * Math.sin(x / 41 + seed) + 0.12 * Math.sin(x / 17 + seed * 2.1) + 0.1 * Math.sin(x / 7.3 + seed * 3.7);
  return (
    <g>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y + a} x2="0" y2={y - h * 1.15}>
        <stop offset="0" stopColor={color} stopOpacity="0.95" />
        <stop offset="0.5" stopColor={color} stopOpacity="0.55" />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-r`} gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="790" y2="0">
        {range(111, (i) => (
          <stop key={i} offset={(i / 110).toFixed(3)} stopColor="#fff" stopOpacity={Math.min(1, ray(100 + i * 6.27)).toFixed(2)} />
        ))}
      </linearGradient>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="100" y="-120" width="690" height="400">
        <rect x="100" y="-120" width="690" height="400" fill={`url(#${id}-r)`} />
      </mask>
      <clipPath id={`${id}-c`}>
        <path d={`${low}V-120H100Z`} />
      </clipPath>
      <filter id={`${id}-b`} filterUnits="userSpaceOnUse" x="80" y={y - 80} width="730" height="160">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <g mask={`url(#${id}-m)`}>
        <g clipPath={`url(#${id}-c)`}>
          <rect x="100" y="-120" width="690" height="400" fill={`url(#${id})`} />
          <path d={low} fill="none" stroke={edge} strokeWidth="11" opacity="0.7" filter={`url(#${id}-b)`} />
        </g>
        <path d={low} fill="none" stroke={edge} strokeWidth="1.5" opacity="0.9" />
      </g>
    </g>
  );
}

const ROWS = 7;
/** Row r of the crowd, 0 far to 6 near: where it stands, its size, its people (one in eight is a child) */
const row = (r: number) => {
  const t = r / (ROWS - 1);
  const s = 0.24 + 0.86 * Math.pow(t, 1.35);
  const gap = 23 * s;
  const n = Math.ceil(680 / gap);
  return { y: 198 + 62 * Math.pow(t, 1.3), s, people: range(n, (i) => ({ x: 110 + (i + (r % 2) * 0.5 + (rnd(r * 90 + i) - 0.5) * 0.5) * gap, k: rnd(r * 61 + i * 5) > 0.88 ? 0.74 : 0.9 + 0.2 * rnd(r * 50 + i * 3), kind: [0, 2, 0, 1, 3, 0][Math.floor(rnd(r * 31 + i * 7) * 6)] })) };
};
/** Head and shoulders from behind, about 30 wide, the neck's foot at 0 0: short hair, long hair, a knot, a shawl */
const BACKS = [
  'M-16 40L-16 13C-16 5-9 2-3.6 0L-3.4-3C-7.4-6-7.6-17.5 0-17.8 7.6-17.5 7.4-6 3.4-3L3.6 0C9 2 16 5 16 13L16 40Z',
  'M-13.5 40L-13.5 13C-13.5 7-11 4.5-7.4 3-7-1-8.6-5-8.2-10-7.8-16-4.5-18.6 0-18.6 4.5-18.6 7.8-16 8.2-10 8.6-5 7-1 7.4 3 11 4.5 13.5 7 13.5 13L13.5 40Z',
  'M-13.5 40L-13.5 13C-13.5 5-8.5 2-3 0L-3-3C-7.2-6-7.4-15.5-3.2-17.2-4.6-22.5 4.6-22.5 3.2-17.2 7.4-15.5 7.2-6 3-3L3 0C8.5 2 13.5 5 13.5 13L13.5 40Z',
  'M-15 40L-15 13C-15 6-10 3.5-5.5 1-9.4-4-8.4-18.6 0-18.8 8.4-18.6 9.4-4 5.5 1 10 3.5 15 6 15 13L15 40Z',
];
/** One of them, moved to x, y and scaled by s */
const person = (kind: number, x: number, y: number, s: number) => BACKS[kind].replace(/(-?[\d.]+) ?(-?[\d.]+)/g, (_, a, b) => `${n1(x + +a * s)} ${n1(y + +b * s)} `);
const TONES = ['#6a5590', '#574781', '#463a72', '#352e62', '#262450', '#191a3f', '#0e102c'];

/** National Revival Day, 17 November: many small lights under a dawn of blue, red and green */
export function Dircelis() {
  return (
    <>
      <Layer fade="kd-dr">
        <Wash id="kd-dr-sky" to={200} colors={[[0, '#0a1238'], [0.46, '#1f2a68'], [0.7, '#6a4c92'], [0.86, '#e0808a'], [1, '#ffd79c']]} />
        {range(40, (i) => (
          <circle key={i} cx={n1(230 + rnd(i + 60) * 520)} cy={n1(3 + rnd(i + 90) * 90)} r={n1(0.5 + rnd(i) * 0.9)} fill="#fff" opacity={n1(0.3 + 0.6 * rnd(i + 7))} />
        ))}
      </Layer>
      <Layer fade="kd-dr-b" move="kd-s-st-aurora">
        <Curtain id="kd-dr-blue" color={FLAG.blue} edge="#8fe6ff" y={82} a={11} len={88} shift={0.4} h={92} seed={2} />
      </Layer>
      <Layer fade="kd-dr-r" move="kd-s-st-aurora kd-s-st-aurora--2">
        <Curtain id="kd-dr-red" color="#f0203f" edge="#ffb3a8" y={126} a={10} len={96} shift={2.1} h={62} seed={11} />
      </Layer>
      <Layer fade="kd-dr-g" move="kd-s-st-aurora kd-s-st-aurora--3">
        <Curtain id="kd-dr-green" color="#3cbf4a" edge="#d8ffcc" y={166} a={8} len={92} shift={4} h={54} seed={23} />
      </Layer>
      {/* the sun comes up behind everyone; its rays reach through the curtains */}
      <Layer move="kd-s-st-ray" style={vars({ '--i': 0 })}>
        <radialGradient id="kd-dr-rays" gradientUnits="userSpaceOnUse" cx="552" cy="200" r="190">
          <stop offset="0.1" stopColor="#ffeec0" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#ffdc9a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffdc9a" stopOpacity="0" />
        </radialGradient>
        <filter id="kd-dr-soft" filterUnits="userSpaceOnUse" x="330" y="-10" width="440" height="230">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <path
          d={range(11, (i) => {
            const a = Math.PI * (0.06 + 0.088 * i + 0.02 * rnd(i + 3));
            const half = 0.016 + 0.016 * rnd(i + 12);
            return `M552 200L${line([[552 - 200 * Math.cos(a - half), 200 - 200 * Math.sin(a - half)], [552 - 200 * Math.cos(a + half), 200 - 200 * Math.sin(a + half)]])}Z`;
          }).join('')}
          fill="url(#kd-dr-rays)"
          filter="url(#kd-dr-soft)"
        />
      </Layer>
      <Layer fade="kd-dr-c">
        <Glow id="kd-dr-dawn" x={552} y={200} r={330} ry={82} color="#ffe2a4" peak={0.95} mid={0.5} />
        <Glow id="kd-dr-halo" x={552} y={200} r={92} color="#fff3cc" peak={1} mid={0.5} />
        <circle cx="552" cy="200" r="25" fill="#fffdf0" />
        {range(ROWS, (r) => {
          const { y, s, people } = row(r);
          const figures = people.map((p) => person(p.kind, p.x, y + (p.k < 0.8 ? 3 * s : 0), s * p.k)).join('');
          return (
            <g key={r}>
              {/* the rim of light first, the figures over it, so no outline shows through a neighbour */}
              <linearGradient id={`kd-dr-rim${r}`} gradientUnits="userSpaceOnUse" x1="0" y1={y - 15 * s} x2="0" y2={y + 9 * s}>
                <stop offset="0" stopColor="#ffd9a6" stopOpacity={0.95 - r * 0.05} />
                <stop offset="1" stopColor="#ffb87a" stopOpacity="0" />
              </linearGradient>
              <path d={figures} fill="none" stroke={`url(#kd-dr-rim${r})`} strokeWidth={n1(0.9 + s)} />
              <path d={figures} fill={TONES[r]} />
              <rect x="90" y={n1(y + 22 * s)} width="700" height="80" fill={TONES[r]} />
            </g>
          );
        })}
      </Layer>
      {/* everyone's light, above the shoulder; four groups breathe in turn */}
      {range(4, (g) => (
        <Layer key={g} soft move="kd-s-st-glint" style={vars({ '--i': g })}>
          <radialGradient id={`kd-dr-halo${g}`}>
            <stop offset="0" stopColor="#fff6d6" />
            <stop offset="0.22" stopColor="#ffd98a" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffb35a" stopOpacity="0" />
          </radialGradient>
          {range(ROWS, (r) => {
            const { y, s, people } = row(r);
            return people
              .filter((p, i) => i % 4 === g && p.x > 240 && (r < 4 || rnd(i + r * 7) > 0.2))
              .map((p) => (
                <g key={`${r}-${p.x}`} opacity={n1(Math.min(1, (p.x - 230) / 120))}>
                  <circle cx={n1(p.x + 11 * s)} cy={n1(y - 12 * s)} r={n1(4 + 9.5 * s)} fill={`url(#kd-dr-halo${g})`} />
                  <circle cx={n1(p.x + 11 * s)} cy={n1(y - 12 * s)} r={n1(0.7 + 1.5 * s)} fill="#fffdf0" />
                </g>
              ));
          })}
        </Layer>
      ))}
      {/* some of them rise into the dawn */}
      <Motes n={20} x={[350, 740]} y={[86, 196]} color="#ffecb8" />
    </>
  );
}
