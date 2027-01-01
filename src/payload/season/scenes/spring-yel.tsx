/*
 * Wind Tuesday (Yel çərşənbəsi): a young blossoming tree bends in the spring wind. The wind itself is drawn as
 * long curling ribbons of light; petals ride on it, and the first swallows come with it.
 */
import { along, blade, Bloom, BlossomDefs, Frame, r1, range, rnd, taper, vars, type Pt } from './spring-parts.tsx';

const ID = 'kd-s-yel';
const url = (n: string) => `url(#${ID}-${n})`;

/** A gust: a long wave from `from`, ending in a curl of radius r around `to` (dir -1 curls upwards) */
function gust(from: Pt, to: Pt, r: number, dir: 1 | -1, wave: number, w: number) {
  const pts: Pt[] = range(9).map((i) => {
    const t = i / 8;
    return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - dir * r - from[1]) * t + Math.sin(t * Math.PI * 2) * wave * (1 - t * 0.6)];
  });
  for (let i = 1; i <= 15; i++) {
    const a = (i / 15) * Math.PI * 2.75;
    const q = r * (1 - (i / 15) * 0.72);
    pts.push([to[0] + Math.sin(a) * q * 1.15, to[1] - dir * Math.cos(a) * q]);
  }
  return taper(pts, (t) => 0.3 + Math.sin(Math.min(1, t * 1.02) * Math.PI) * w, 120);
}
const gusts = [
  gust([-180, 96], [250, 70], 25, 1, 15, 4.6),
  gust([-60, 132], [204, 134], 15, -1, -10, 3.2),
  gust([60, 52], [330, 30], 14, 1, 9, 3),
  gust([-240, 180], [252, 184], 18, -1, -14, 3.6),
  gust([300, 232], [566, 214], 15, 1, 8, 3),
];

/** The trunk, pushed over by the wind, and its branches, all streaming the same way */
const trunk: Pt[] = [[352, 292], [354, 250], [366, 210], [392, 172], [430, 142], [474, 126], [524, 122]];
const girth = (t: number) => 21 * Math.pow(1 - t, 1.15) + 2;
/** A line in the bark: it keeps to one part of the trunk's width (u from -0.5 to 0.5), between two of its 40 steps */
function grain(u: number, from: number, to: number) {
  const mid = along(trunk, 40);
  return `M${range(to - from).map((j) => { const i = from + j; const [x, y] = mid[i]; const [nx, ny] = mid[i + 1]; const len = Math.hypot(nx - x, ny - y) || 1; const w = girth(i / 40) * u; return `${r1(x - ((ny - y) / len) * w)} ${r1(y + ((nx - x) / len) * w)}`; }).join('L')}`;
}
const limbs: Pt[][] = [
  [[366, 212], [374, 172], [402, 132], [444, 108], [492, 100]],
  [[374, 196], [376, 152], [396, 106], [436, 74], [482, 64], [520, 68]],
  [[392, 172], [436, 170], [482, 158], [530, 164], [566, 160]],
  [[402, 130], [414, 92], [444, 56], [484, 38], [524, 40]],
  [[430, 142], [474, 146], [520, 142], [572, 134]],
  [[444, 108], [486, 92], [532, 88], [584, 98]],
  [[378, 190], [410, 196], [446, 190], [486, 192]],
  [[436, 74], [470, 52], [504, 54], [548, 52], [578, 60]],
  [[376, 154], [374, 122], [388, 92], [416, 66]],
  [[440, 138], [476, 127], [522, 122], [560, 126], [590, 134]],
];
const blooms = limbs.flatMap((l, k) =>
  along(l, 11).slice(3).map(([x, y], i) => ({
    x: x + (rnd(i + k * 13, 1) - 0.5) * 14,
    y: y + (rnd(i + k * 13, 2) - 0.5) * 18,
    s: 0.6 + rnd(i + k * 13, 3) * 0.45 - (i > 6 ? 0.18 : 0),
    a: 60 + rnd(i + k * 13, 4) * 120,
    kind: (i === 8 ? 'bud' : (i + k) % 4 === 1 ? 'side' : 'open') as 'open' | 'side' | 'bud',
  })),
);
/** Soft masses of blossom behind the drawn flowers */
const clouds = limbs.flatMap((l, k) => along(l, 7).slice(2, 7).map(([x, y], i) => ({ x: x - 2, y: y + (rnd(i, k + 20) - 0.5) * 10, r: 10 + rnd(i, k + 30) * 7 })));

const Swallow = ({ x, y, s, a, i }: { x: number; y: number; s: number; a: number; i: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="kd-s-yel__bird" style={vars({ '--i': i })}>
      <g transform={`rotate(${a}) scale(${s})`}>
        <path d="M-2 1C-10-10-22-18-40-20-28-12-20-4-12 5-20 4-28 6-38 12-28 9-20 9-12 9-4 12 8 9 15 3 18 2 21 3 24 2.4 21 0 18-2 14-2 10-4 6-4 3-3 8-12 16-20 28-25 12-24-2-16-7-6Z" fill="#12304f" />
        <path d="M-10 8C0 11 8 8 15 3 8 4 0 4-10 8Z" fill="#f3e7dc" />
        <path d="M14-1.6C17-1.6 18.6.4 17 2.4 14.6 3.4 12 2 11.6.4Z" fill="#d1583c" />
      </g>
    </g>
  </g>
);

export function Yel() {
  return (
    <Frame day="yel">
      <defs>
        <BlossomDefs id={`${ID}-b`} rim="#ffe3ec" heart="#f58bab" />
        <radialGradient id={`${ID}-sun`}><stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffe9a8" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-gust`} gradientUnits="userSpaceOnUse" x1="-240" x2="600"><stop offset="0.1" stopColor="#dffaff" stopOpacity="0" /><stop offset="0.42" stopColor="#dffaff" stopOpacity="0.4" /><stop offset="0.62" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <linearGradient id={`${ID}-cloud`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#d6f2f4" stopOpacity="0.08" /></linearGradient>
        <linearGradient id={`${ID}-h1`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fa9a2" /><stop offset="1" stopColor="#7cc8a6" /></linearGradient>
        <linearGradient id={`${ID}-h2`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c9a6c" /><stop offset="1" stopColor="#1d6b52" /></linearGradient>
        <linearGradient id={`${ID}-h3`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#57b04a" /><stop offset="1" stopColor="#14563c" /></linearGradient>
        <linearGradient id={`${ID}-bark`} gradientUnits="userSpaceOnUse" x1="340" y1="280" x2="540" y2="80"><stop offset="0" stopColor="#4a2a2c" /><stop offset="0.5" stopColor="#7d4a44" /><stop offset="1" stopColor="#a26a5c" /></linearGradient>
        <radialGradient id={`${ID}-mass`}><stop offset="0" stopColor="#ffb6cc" stopOpacity="0.8" /><stop offset="0.6" stopColor="#ff9fbd" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9fbd" stopOpacity="0" /></radialGradient>
      </defs>

      <circle cx="520" cy="46" r="190" fill={url('sun')} />
      {/* clouds drawn out by the wind */}
      <g className="kd-s-yel__clouds" fill={url('cloud')}>
        <path d="M150 118C176 116 184 98 206 100 214 82 246 80 258 96 276 90 292 100 300 110 322 108 350 116 388 120 330 128 210 128 150 118Z" fillOpacity="0.5" />
        <path d="M268 36C288 34 292 22 308 24 318 10 342 12 350 24 364 20 376 28 382 34 410 32 430 38 452 42 400 48 320 46 268 36Z" fillOpacity="0.7" />
        <path d="M60 64C80 62 86 52 100 54 110 44 128 46 134 56 156 54 176 60 196 66 150 70 100 72 60 64Z" fillOpacity="0.4" />
      </g>

      {/* hills */}
      <path d="M-330 236C-180 232-20 228 90 212 180 198 250 192 330 182 420 172 520 182 620 168V290H-330Z" fill={url('h1')} fillOpacity="0.75" />
      <path d="M-330 240C-160 226 0 232 120 220 220 208 300 222 400 212 480 204 560 210 620 200V290H-330Z" fill={url('h2')} />
      <path d="M-330 262C-140 246 20 258 160 250 240 244 300 238 372 244 460 252 540 240 620 236V290H-330Z" fill={url('h3')} />

      {/* wind behind the tree */}
      {gusts.slice(0, 4).map((d, i) => <path key={i} className="kd-s-yel__gust" style={vars({ '--i': i })} d={d} fill={url('gust')} />)}

      {/* the tree */}
      <g transform="translate(-36 0)">
        <g className="kd-s-yel__tree">
          {clouds.map((c, i) => <circle key={i} cx={r1(c.x)} cy={r1(c.y)} r={r1(c.r)} fill={url('mass')} />)}
          <path d={taper(trunk, girth, 40)} fill={url('bark')} />
          {limbs.map((l, i) => <path key={i} d={taper(l, (t) => (i > 5 ? 4.5 : 7) * (1 - t) + 1, 24)} fill={url('bark')} />)}
          {/* the foot spreading into roots, and lines in the bark that follow the trunk */}
          <path d="M343 262C341 274 336 282 326 290H384C374 284 367 274 364 260Z" fill={url('bark')} />
          <path d={grain(-0.3, 1, 26)} stroke="#2f1719" strokeOpacity="0.5" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d={grain(0.02, 3, 22)} stroke="#2f1719" strokeOpacity="0.4" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d={grain(0.34, 1, 28)} stroke="#f0bfa6" strokeOpacity="0.7" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {blooms.map((b, i) => <Bloom key={i} id={`${ID}-b`} {...b} />)}
        </g>
      </g>

      {/* grass bowing the same way, with small flowers */}
      <g className="kd-s-yel__grass">
        <path d={range(150).map((i) => { const x = 70 + i * 3.6; const y = 262 + rnd(i, 51) * 22; const h = 14 + rnd(i, 52) * 18; return blade(x, y, x + 10 + rnd(i, 53) * 14, y - h, 2.4); }).join('')} fill="#1d6e43" />
        <path d={range(120).map((i) => { const x = 84 + i * 4.5; const y = 272 + rnd(i, 54) * 16; const h = 12 + rnd(i, 55) * 18; return blade(x, y, x + 9 + rnd(i, 56) * 14, y - h, 2.2); }).join('')} fill="#8fd65c" />
        {range(13).map((i) => <g key={i} transform={`translate(${r1(150 + i * 35 + rnd(i, 57) * 18)} ${r1(262 + rnd(i, 58) * 12)})`}>{range(5).map((k) => <circle key={k} cx={r1(Math.cos(k * 1.257) * 2.4)} cy={r1(Math.sin(k * 1.257) * 2.4)} r="1.8" fill={i % 3 ? '#fff' : '#ffe26a'} />)}<circle r="1.4" fill="#f5a623" /></g>)}
      </g>

      <path className="kd-s-yel__gust" style={vars({ '--i': 4 })} d={gusts[4]} fill={url('gust')} />
      {/* petals carried off */}
      {range(22).map((i) => (
        <g key={i} transform={`translate(${r1(360 + rnd(i, 61) * 226)} ${r1(36 + rnd(i, 62) * 190)})`}>
          <g className="kd-s-yel__petal" style={vars({ '--i': i, '--t': `${r1(5 + rnd(i, 63) * 4)}s` })}><use href={`#${ID}-b-petal`} transform={`rotate(${r1(rnd(i, 64) * 360)}) scale(${r1(6 + rnd(i, 65) * 4) / 10})`} /></g>
        </g>
      ))}
      <Swallow x={152} y={52} s={0.72} a={-14} i={0} />
      <Swallow x={96} y={88} s={0.5} a={-4} i={1} />
      <Swallow x={270} y={116} s={0.56} a={-20} i={2} />
    </Frame>
  );
}
