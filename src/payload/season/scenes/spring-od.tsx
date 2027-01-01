/*
 * Fire Tuesday (Od çərşənbəsi): the Novruz bonfire at dusk. A ring of stones, stacked logs with glowing ends,
 * layered flames and sparks going up; behind it a village with its first lights and more fires on the far hills.
 */
import { along, Frame, r1, range, rnd, taper, tuft, vars, wisp, type Pt } from './spring-parts.tsx';

const ID = 'kd-s-od';
const url = (n: string) => `url(#${ID}-${n})`;

/** The fire, from the red outside to the white heart, standing on 0 0 */
const flames = [
  'M-58-4C-76-38-52-60-55-94-38-82-32-68-32-56-34-86-15-106-20-146 4-130 16-106 13-80 22-92 25-106 22-122 44-100 48-74 41-54 50-60 54-70 54-82 71-54 71-24 54-3 32 11-36 11-58-4Z',
  'M-45-2C-58-30-39-46-41-70-28-61-24-49-24-41-22-66-7-80-9-112 8-97 15-76 11-57 21-65 26-76 25-89 41-68 41-45 32-34 41-39 45-46 45-54 56-33 54-13 42-1 25 9-30 9-45-2Z',
  'M-30-1C-39-22-24-35-26-52-15-44-13-35-13-27-9-46 2-56 0-80 13-67 17-50 13-35 21-40 24-48 23-57 36-38 36-14 28-1 15 7-19 7-30-1Z',
  'M-17 0C-22-15-11-24-11-36-3-30 0-21 0-15 4-26 9-32 7-45 20-30 21-11 14 0 6 4-9 4-17 0Z',
];

/** One log from a to b: rough bark with dark furrows, embers glowing through it towards the fire, a sawn end */
const Log = ({ a, b, w, k }: { a: [number, number]; b: [number, number]; w: number; k: number }) => {
  const turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const edge = (up: number): Pt[] => range(8).map((i) => [(len * i) / 7, up * (w / 2 + (i && i < 7 ? (rnd(i, k + up) - 0.5) * 2 : 0))]);
  const p = (e: Pt[]) => along(e, 21).map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
  const streak = (i: number, seed: number, from: number, to: number): Pt[] => { const x = len * (from + rnd(i, k + seed) * (to - from)); const y = (rnd(i, k + seed + 1) - 0.5) * w * 0.66; return [[x, y], [x + 8, y + 0.8], [x + 15 + rnd(i, k + seed + 2) * 12, y - 0.4]]; };
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${r1(turn)})`}>
      <ellipse cx={r1(len)} rx={w * 0.26} ry={w / 2} fill="#c9461a" /><ellipse cx={r1(len + 1)} rx={w * 0.14} ry={w * 0.3} fill="#ffb648" />
      <path d={`M${p(edge(-1))}L${p(edge(1).reverse())}Z`} fill={url('log')} />
      <path d={`M${p(edge(-1))}`} stroke="#ffb76a" strokeOpacity="0.7" strokeWidth="1" fill="none" />
      <path d={range(9).map((i) => taper(streak(i, 5, 0.03, 0.75), (t) => Math.sin(t * Math.PI) * 1.5 + 0.2, 8)).join('')} fill="#1b070b" fillOpacity="0.75" />
      <path d={range(7).map((i) => taper(streak(i, 9, 0.35, 0.78), (t) => Math.sin(t * Math.PI) * 1.7 + 0.2, 8)).join('')} fill="#ff8a2c" />
      <ellipse rx={w * 0.28} ry={w / 2} fill="#e0995a" />
      <ellipse rx={w * 0.19} ry={w * 0.34} fill="none" stroke="#8a4a22" strokeWidth="0.8" /><ellipse rx={w * 0.1} ry={w * 0.19} fill="none" stroke="#8a4a22" strokeWidth="0.7" />
    </g>
  );
};

/** Flat-roofed houses of the village, the back row first: x, width, height, lit windows */
const houses: [number, number, number, number][] = [[206, 30, 42, 2], [268, 26, 35, 1], [176, 36, 22, 1], [230, 42, 21, 2], [290, 32, 17, 1]];
const stones: [number, number, number][] = [[-78, 9, 13], [-58, 19, 14], [-32, 25, 15], [-4, 27, 15], [25, 25, 15], [52, 18, 14], [75, 8, 13]];

/** Long thin clouds of the evening, lit from below: x, y, width, height, seed */
const clouds: [number, number, number, number, number][] = [[64, 92, 290, 15, 2], [170, 118, 170, 8, 9], [232, 46, 150, 8, 5], [452, 62, 260, 15, 7], [500, 98, 200, 8, 12], [20, 34, 130, 6, 14]];

/** A house of the village: plastered walls a little lighter on the fire's side, roof beams, lit windows, a door */
const House = ({ x, w, h, n, door }: { x: number; w: number; h: number; n: number; door?: boolean }) => (
  <g transform={`translate(${x} 205)`}>
    <path d={`M0 0V-${h + 9}H${w}V0Z`} fill={url('plaster')} />
    <path d={`M-2.4-${h + 9}H${w + 2.4}V-${h + 12.4}H-2.4Z`} fill="#3a1026" /><path d={`M-2.4-${h + 12.4}H${w + 2.4}`} stroke="#ff9a62" strokeOpacity="0.75" strokeWidth="0.9" />
    <path d={range(Math.floor(w / 5)).map((i) => `M${r1(2.2 + i * 5)}-${h + 8}h1.7v1.8h-1.7Z`).join('')} fill="#120410" />
    {range(n).map((i) => {
      const wx = r1((w * (i + 1)) / (n + 1));
      return <g key={i} transform={`translate(${wx} ${-h + 3.4})`}><circle r="11" fill={url('lamp')} /><path d="M-2.7 4.4V-1.4C-2.7-5.4 2.7-5.4 2.7-1.4V4.4Z" fill="#ffd477" /><path d="M0-4.2V4.4M-2.7 0.4H2.7" stroke="#8a4020" strokeWidth="0.7" /><path d="M-3.6 5H3.6" stroke="#ff9a62" strokeOpacity="0.5" strokeWidth="0.8" /></g>;
    })}
    {door && <path d={`M${r1(w * 0.72)} 0V-9.4C${r1(w * 0.72)}-12.6 ${r1(w * 0.72 + 6.4)}-12.6 ${r1(w * 0.72 + 6.4)}-9.4V0Z`} fill="#170613" stroke="#a04a3c" strokeOpacity="0.6" strokeWidth="0.7" />}
  </g>
);

/** A poplar beside the houses, one edge lit by the fire */
const Poplar = ({ x, h, w }: { x: number; h: number; w: number }) => {
  const mid: Pt[] = [[x, 207], [x - 0.6, 207 - h * 0.45], [x + 0.4, 207 - h]];
  const body = (t: number) => Math.sin(Math.pow(t, 0.55) * Math.PI) * w + 1;
  const right = along(mid, 18).slice(2, 18).map(([px, py], i) => `${r1(px + body((i + 2) / 18) / 2 - 0.6)} ${r1(py)}`);
  return <><path d={taper(mid, body, 18)} fill="#240a1e" /><path d={`M${right.join('L')}`} stroke="#e8694a" strokeOpacity="0.55" strokeWidth="1" fill="none" /></>;
};

/** Grass by the fire: tufts that grow larger towards us and lean away from the heat */
const tufts = range(64).map((i) => { const t = Math.pow((i + rnd(i, 42)) / 64, 0.8); const x = 60 + rnd(i, 41) * 550; return { x, y: 214 + t * 70, h: 5 + t * 17, n: 4 + Math.floor(rnd(i, 44) * 5), lean: (x < 452 ? -1 : 1) * (0.12 + rnd(i, 43) * 0.3), w: 1 + t * 1.1, k: i }; }).filter((g) => Math.abs(g.x - 452) > 96 || g.y > 268);

const Far = ({ x, y, s, i }: { x: number; y: number; s: number; i: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-5" r="26" fill={url('glow')} />
    <g className="kd-s-od__flame" style={vars({ '--i': i })}><path d="M-5 0C-8-7-3-10-2-18 4-13 8-6 5 0Z" fill="#ffb03a" /><path d="M-2 0C-4-4-1-6 0-10 3-6 4-3 2 0Z" fill="#fff1b0" /></g>
  </g>
);

export function Od() {
  return (
    <Frame day="od">
      <defs>
        <radialGradient id={`${ID}-dusk`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(380 186) scale(380 128)"><stop offset="0" stopColor="#ffb25a" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ff7a4a" stopOpacity="0.55" /><stop offset="0.7" stopColor="#e0405e" stopOpacity="0.2" /><stop offset="1" stopColor="#c02a60" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-glow`}><stop offset="0" stopColor="#ffd060" stopOpacity="0.85" /><stop offset="0.3" stopColor="#ff8c2e" stopOpacity="0.42" /><stop offset="0.65" stopColor="#ff5a24" stopOpacity="0.14" /><stop offset="1" stopColor="#ff4a20" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-f0`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff6a1c" /><stop offset="0.5" stopColor="#f23a1a" /><stop offset="1" stopColor="#c81e2c" stopOpacity="0.75" /></linearGradient>
        <linearGradient id={`${ID}-f1`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffa028" /><stop offset="0.6" stopColor="#ff7420" /><stop offset="1" stopColor="#ff5a24" /></linearGradient>
        <linearGradient id={`${ID}-f2`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffdf6a" /><stop offset="0.7" stopColor="#ffbe32" /><stop offset="1" stopColor="#ff9a26" /></linearGradient>
        <linearGradient id={`${ID}-f3`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fffdf0" /><stop offset="1" stopColor="#ffe98a" /></linearGradient>
        <linearGradient id={`${ID}-log`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0632c" /><stop offset="0.4" stopColor="#74331b" /><stop offset="1" stopColor="#2c0f10" /></linearGradient>
        <linearGradient id={`${ID}-cloud`} x1="0" x2="1"><stop offset="0" stopColor="#ffb08a" stopOpacity="0" /><stop offset="0.35" stopColor="#ffa585" stopOpacity="0.6" /><stop offset="0.65" stopColor="#ff9a80" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9a80" stopOpacity="0" /></linearGradient>
        <radialGradient id={`${ID}-grass`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(452 240) scale(300 90)"><stop offset="0.25" stopColor="#ffae50" /><stop offset="0.55" stopColor="#b4502f" /><stop offset="1" stopColor="#4d1a32" /></radialGradient>
        <linearGradient id={`${ID}-hill1`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a23a52" /><stop offset="1" stopColor="#d2604e" /></linearGradient>
        <linearGradient id={`${ID}-hill2`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#64213f" /><stop offset="1" stopColor="#8c3144" /></linearGradient>
        <linearGradient id={`${ID}-ground`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c1228" /><stop offset="1" stopColor="#160713" /></linearGradient>
        <linearGradient id={`${ID}-lick`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffb13a" /><stop offset="0.6" stopColor="#ff6a22" /><stop offset="1" stopColor="#e0302a" stopOpacity="0.7" /></linearGradient>
        <linearGradient id={`${ID}-plaster`} x1="0" x2="1"><stop offset="0" stopColor="#2a0b21" /><stop offset="0.6" stopColor="#3b122a" /><stop offset="1" stopColor="#6e2a38" /></linearGradient>
        <radialGradient id={`${ID}-lamp`}><stop offset="0" stopColor="#ffc860" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9a40" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-stone`} cx="0.5" cy="0.1" r="0.9"><stop offset="0" stopColor="#ffb06a" /><stop offset="0.4" stopColor="#8a4a48" /><stop offset="1" stopColor="#2a1120" /></radialGradient>
      </defs>

      {/* dusk: the last light, first stars, clouds lit from below */}
      <rect x="-20" y="0" width="660" height="280" fill={url('dusk')} />
      {range(20).map((i) => <circle key={i} className={i % 2 ? 'kd-s-od__star' : undefined} style={vars({ '--i': i })} cx={r1(90 + rnd(i, 1) * 500)} cy={r1(5 + rnd(i, 2) * 52)} r={r1(0.6 + rnd(i, 3) * 0.9)} fill="#ffe9d8" fillOpacity={r1(0.4 + rnd(i, 4) * 0.5)} />)}
      <g fill={url('cloud')}>
        {clouds.map(([x, y, w, h, k]) => <path key={k} d={wisp(x, y, w, h, k)} />)}
      </g>

      {/* hills, and other villages' fires on them */}
      <path d="M-330 190C-220 186-60 160 20 162 60 162 90 158 120 150 180 136 230 158 300 148 380 136 440 120 500 128 552 134 584 120 620 122V230H-330Z" fill={url('hill1')} />
      <Far x={112} y={154} s={0.42} i={5} />
      <Far x={522} y={131} s={0.5} i={7} />
      <Far x={584} y={125} s={0.36} i={9} />
      <path d="M-330 206C-200 196 20 198 130 182 230 170 300 190 380 184 470 176 540 160 620 168V250H-330Z" fill={url('hill2')} />

      {/* the village */}
      <Poplar x={168} h={66} w={13} /><Poplar x={157} h={50} w={11} /><Poplar x={332} h={48} w={11} />
      {houses.map(([x, w, h, n], i) => <House key={i} x={x} w={w} h={h} n={n} door={i > 1} />)}
      <path d="M-330 214C-160 196 0 206 160 200 280 196 360 204 460 200 530 197 580 202 620 200V290H-330Z" fill={url('ground')} />
      <ellipse className="kd-s-od__light" cx="452" cy="244" rx="230" ry="42" fill={url('glow')} />
      {/* grass, lit on the fire's side */}
      <path
        d={tufts.map((g) => tuft(g.x, g.y, g.h, g.n, g.lean, g.w, g.k)).join('')}
        fill={url('grass')}
      />

      {/* the bonfire */}
      <g transform="translate(452 232)">
        <circle className="kd-s-od__halo" cy="-58" r="176" fill={url('glow')} />
        {stones.slice(0, 1).concat(stones.slice(6)).map(([x, y, r], i) => <ellipse key={i} cx={x * 0.86} cy={y - 16} rx={r * 0.8} ry={r * 0.5} fill={url('stone')} />)}
        <Log a={[-66, 10]} b={[22, -36]} w={15} k={1} />
        <Log a={[66, 10]} b={[-22, -38]} w={15} k={2} />
        {flames.slice(0, 2).map((d, i) => <g key={i} className="kd-s-od__flame" style={vars({ '--i': i })}><path d={d} fill={url(`f${i}`)} fillOpacity={i ? 1 : 0.9} /></g>)}
        <Log a={[-78, 12]} b={[34, -14]} w={16} k={3} />
        {flames.slice(2).map((d, i) => <g key={i} className="kd-s-od__flame" style={vars({ '--i': i + 2 })}><path d={d} fill={url(`f${i + 2}`)} /></g>)}
        <Log a={[76, 14]} b={[-30, -4]} w={16} k={4} />
        <path d="M-40 12C-20 4 20 4 40 11 24 19-22 20-40 12Z" fill="#ffcf5e" fillOpacity="0.85" />
        {range(16).map((i) => <circle key={i} cx={r1(-38 + i * 5 + rnd(i, 50) * 3)} cy={r1(13 + rnd(i, 51) * 6)} r={r1(1.4 + rnd(i, 52) * 2)} fill={['#ff5a1e', '#ffd15e', '#a8281a'][i % 3]} />)}
        {stones.map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y + 5}C${x - r} ${r1(y - r * 0.6)} ${r1(x - r * 0.3)} ${r1(y - r * 0.8)} ${x + 2} ${r1(y - r * 0.75)} ${r1(x + r * 0.8)} ${r1(y - r * 0.6)} ${x + r} ${y - 1} ${x + r} ${y + 5} ${r1(x + r * 0.6)} ${y + 11} ${r1(x - r * 0.6)} ${y + 11} ${x - r} ${y + 5}Z`} fill={url('stone')} />)}
        {/* tongues breaking off the tips of the fire */}
        {([[-55, -97, 0.62, -6], [-19, -149, 0.95, 0], [26, -109, 0.72, 8], [54, -85, 0.5, 4]] as const).map(([x, y, k, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}><path className="kd-s-od__lick" style={vars({ '--i': i })} d="M0 0C-6-5-5-11-2-15 .6-19 .4-23-1-28 7-22 9-14 6-7 4.6-3.4 2.4-1 0 0Z" fill={url('lick')} /></g>
        ))}
      </g>
      {range(26).map((i) => (
        <g key={i} transform={`translate(${r1(452 + (rnd(i, 61) - 0.5) * (70 + rnd(i, 62) * 170))} ${r1(34 + rnd(i, 62) * 140)})`}>
          <circle className="kd-s-od__spark" style={vars({ '--i': i, '--dx': `${r1((rnd(i, 63) - 0.5) * 44)}px`, '--t': `${r1(3 + rnd(i, 64) * 3)}s` })} r={r1(0.9 + rnd(i, 65) * 1.5)} fill={['#ffe08a', '#ffb347', '#ff8a3c'][i % 3]} />
        </g>
      ))}
    </Frame>
  );
}
