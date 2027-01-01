/*
 * Qurban: dawn over the mountains. A ram stands quietly on a hilltop in front of the rising sun, a small flock
 * grazes further down; snow on the peaks takes the first light, mist lies in the valleys.
 */
import { along, blade, Frame, r1, range, rnd, taper, tuft, wisp, type Pt } from './spring-parts.tsx';

const ID = 'kd-s-qurban';
const url = (n: string) => `url(#${ID}-${n})`;
const SUN: Pt = [420, 126];

/** A mountain: its outline, the face turned to the sun, gullies running down it, and snow on the top. Broken edges, never a plain triangle */
function peak(x: number, y: number, w: number, base: number, k: number) {
  const side = x < SUN[0] ? 1 : -1;
  const edge = (d: 1 | -1, n = 9): Pt[] => range(n + 1).map((i) => { const t = i / n; return [x + d * w * Math.pow(t, 1.12) * (0.92 + rnd(i, k) * 0.16), y + (base - y) * Math.pow(t, 0.84) + (i && i < n ? (rnd(i, k + 3) - 0.5) * 9 : 0)]; });
  const p = (a: Pt[]) => a.map(([px, py]) => `${r1(px)} ${r1(py)}`).join('L');
  const [l, r] = [edge(-1), edge(1)];
  const lit = side > 0 ? r : l;
  const shade = side > 0 ? l : r;
  /* the ridge that runs down the middle towards us */
  const ridge: Pt[] = range(10).map((i) => [x - side * w * 0.2 * (i / 9) + (rnd(i, k + 5) - 0.5) * w * 0.13 * (i ? 1 : 0), y + (base - y) * (i / 9)]);
  /* a point between the ridge (u 0) and an edge (u 1), at row i */
  const on = (e: Pt[], i: number, u: number): Pt => [ridge[i][0] + (e[i][0] - ridge[i][0]) * u, ridge[i][1] + (e[i][1] - ridge[i][1]) * u];
  /* snow: full at the top, then tongues of different length down the gullies */
  const snow = (e: Pt[], s: number) => { const low = range(7).map((i): Pt => { const [px, py] = on(e, 3, 1 - i / 6); return [px, py + (i % 2 ? 13 + rnd(i, k + s) * 15 : -5 - rnd(i, k + s) * 7)]; }); return `M${p(e.slice(0, 4))}L${p(low.slice(1, 6))}L${p(ridge.slice(0, 4).reverse())}Z`; };
  const gullies = (e: Pt[], s: number) => [0.3, 0.58, 0.82].map((u, j) => { const top = 2 + j; const a = on(e, top, u); const b = on(e, Math.min(9, top + 4), u + 0.03); const c = on(e, 9, Math.min(1, u + 0.05 + rnd(j, k + s) * 0.1)); return `M${p([a, b, c, [c[0] - side * w * 0.09, c[1]], [b[0] - side * w * 0.055, b[1] + 4]])}Z`; }).join('');
  return { body: `M${p([...l].reverse())}L${p(r.slice(1))}Z`, lit: `M${p(lit)}L${p([...ridge].reverse())}Z`, folds: gullies(lit, 21), deep: gullies(shade, 31), snowLit: snow(lit, 11), snowShade: snow(shade, 15) };
}
/* none of them ends behind the ram's head or back: the silhouette stands free against the sun */
const far = [peak(104, 112, 74, 196, 2), peak(282, 104, 78, 196, 4), peak(190, 58, 104, 196, 9), peak(612, 46, 100, 196, 12), peak(534, 84, 78, 196, 6)];
/** A lower range behind them closes the gaps, pale with distance */
const back = (() => {
  const top: Pt[] = [[-330, 199], [-230, 190], [-140, 186], [-60, 174], [20, 150], [70, 158], [140, 128], [236, 120], [300, 136], [338, 150], [372, 166], [420, 172], [470, 164], [500, 140], [560, 116], [620, 104]];
  return `M${top.flatMap(([x, y], i) => (i < top.length - 1 ? range(5).map((j) => `${r1(x + ((top[i + 1][0] - x) * j) / 5)} ${r1(y + ((top[i + 1][1] - y) * j) / 5 + (j ? (rnd(j, i + 61) - 0.5) * 9 : 0))}`) : [`${x} ${y}`])).join('L')}V200H-330Z`;
})();

/** The ram, facing left, hooves on y = 0. Fleece is a body with close curls along its edge; legs and face are smooth */
const fleece: Pt[] = [[-31, -101], [-25, -93], [-12, -88], [6, -84], [24, -84], [40, -83], [51, -75], [55, -61], [51, -46], [39, -38], [20, -36], [2, -35], [-14, -37], [-29, -41], [-39, -49], [-44, -61], [-45, -74], [-45, -86]];
const curls = along([...fleece, fleece[0]], 104);
/* each leg: a strong upper part, knee or hock, a thin cannon, the pastern and a hoof */
const foreLeg = 'M-35-50C-32-40-30.4-32-30-26-30-22-28.6-18-28.2-14L-27.8-7.4C-28.8-6-29.4-4.6-30-3.6L-31 0H-20.8L-21-3.6C-21.2-5-21.6-6.2-21.9-7.4L-21.4-14C-21-18-20-22-19.8-26-19.2-34-14-42-10-50Z';
const hindLeg = 'M24-50C28-40 36-34 40.6-29 42.6-26 43.2-20 42.8-15L42-7.4C41-6 40.4-4.6 39.8-3.6L38.8 0H49L48.8-3.6C48.6-5 48.4-6.2 48.1-7.4L49.4-15C50.2-20 52.4-24 54-28 56.4-35 59-44 57-58Z';
const head = 'M-32-110C-38-117-48-118-54-112-61-106-67-98-72.6-91.4-76-87-74.4-82.4-69.6-81.6-67-81.4-66-80-63-80-57-80-52-82-46-84-37-87-30-97-32-110Z';
const horn: Pt[] = [[-42, -112], [-36, -125], [-20, -128], [-6, -117], [-4, -100], [-15, -86], [-31, -84], [-42, -93], [-40, -104], [-31, -106]];
const hornWidth = (t: number) => 15 * Math.pow(1 - t, 0.72) + 1.4;
const hornMid = along(horn, 34);
/** Growth rings: short curved cuts across the horn */
const hornRings = hornMid.slice(1, 30).map(([x, y], i) => {
  const [nx, ny] = hornMid[i + 2];
  const len = Math.hypot(nx - x, ny - y) || 1;
  const [ux, uy] = [(nx - x) / len, (ny - y) / len];
  const w = hornWidth((i + 1) / 34) / 2.2;
  return `M${r1(x - uy * w)} ${r1(y + ux * w)}Q${r1(x + ux * 2.4)} ${r1(y + uy * 2.4)} ${r1(x + uy * w)} ${r1(y - ux * w)}`;
});
/** Locks of wool that catch the light: rows of small curls under the line of the back, fainter further down */
const back3 = along([[-30, -99], [-24, -91], [-12, -86], [6, -82], [24, -82], [39, -81], [49, -73], [53, -61], [50, -48]], 24);
const locks = (row: number) => back3.slice(row, back3.length - row).map(([x, y], i) => { const px = x - 1 + (rnd(i, row + 70) - 0.5) * 2; const py = y + 5 + row * 6.4 + (rnd(i, row + 75) - 0.5) * 2.4; return x > 46 && row ? '' : `M${r1(px - 2.6)} ${r1(py + 1.6)}C${r1(px - 2.4)} ${r1(py - 2.2)} ${r1(px + 2.4)} ${r1(py - 2.2)} ${r1(px + 2.4)} ${r1(py + 0.6)}`; }).join('');

const Body = ({ fill }: { fill: string }) => (
  <g fill={fill}>
    <path d={foreLeg} /><path d={hindLeg} />
    <path d={`M${along([...fleece, fleece[0]], 60).map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`} />
    {curls.map(([x, y], i) => <circle key={i} cx={r1(x)} cy={r1(y)} r={r1(2.1 + rnd(i, 3) * 1.1)} />)}
    {/* the broad tail of the local breeds */}
    <path d="M50-78C59-79 65-68 64-56 63.4-47 59-41 54-43 51-45 50-52 50-58Z" />
    <path d={head} />
  </g>
);

/** A grazing sheep of the far flock, head down */
const Sheep = ({ x, y, s, flip }: { x: number; y: number; s: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-8-2V-9M-5-2V-9M6-2V-9M9-2V-9" stroke="#2c1a3e" strokeWidth="1.8" />
    <path d="M-11-10C-14-14-10-19-6-18-3-21 3-21 6-18 10-19 14-15 12-10 9-6-8-6-11-10Z" fill="#e9c9c4" />
    <path d="M-11-10C-9-6 9-6 12-10 11-7 8-5 0-5S-9-7-11-10Z" fill="#a5748a" />
    <path d="M-10-14C-15-13-18-8-17-4-15-2-12-4-11-8Z" fill="#3c2547" />
  </g>
);

export function Qurban() {
  return (
    <Frame day="qurban">
      <defs>
        <radialGradient id={`${ID}-dawn`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform={`translate(${SUN[0]} 140) scale(330 190)`}><stop offset="0" stopColor="#ffe9b4" stopOpacity="0.95" /><stop offset="0.28" stopColor="#ffbd85" stopOpacity="0.7" /><stop offset="0.6" stopColor="#f07c86" stopOpacity="0.32" /><stop offset="1" stopColor="#b45a94" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-sun`}><stop offset="0" stopColor="#fffdf0" /><stop offset="0.7" stopColor="#fff0bd" /><stop offset="1" stopColor="#ffd98c" /></radialGradient>
        <radialGradient id={`${ID}-halo`}><stop offset="0.45" stopColor="#fff0bd" stopOpacity="0.6" /><stop offset="0.7" stopColor="#ffdca0" stopOpacity="0.22" /><stop offset="1" stopColor="#ffdca0" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-crest`} gradientUnits="userSpaceOnUse" x1="190" x2="620"><stop offset="0" stopColor="#ffca94" stopOpacity="0" /><stop offset="0.4" stopColor="#ffd9a6" stopOpacity="0.9" /><stop offset="0.7" stopColor="#ffd9a6" stopOpacity="0.9" /><stop offset="1" stopColor="#ffca94" stopOpacity="0.3" /></linearGradient>
        <linearGradient id={`${ID}-far`} gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="196"><stop offset="0" stopColor="#6d4a86" /><stop offset="1" stopColor="#c77f92" /></linearGradient>
        <linearGradient id={`${ID}-face`} gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="196"><stop offset="0" stopColor="#d98a94" /><stop offset="1" stopColor="#f0ab98" /></linearGradient>
        <linearGradient id={`${ID}-mid`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a3f72" /><stop offset="1" stopColor="#a8637c" /></linearGradient>
        <linearGradient id={`${ID}-near`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#47305f" /><stop offset="1" stopColor="#2c1c48" /></linearGradient>
        <linearGradient id={`${ID}-hill`} gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="284"><stop offset="0" stopColor="#4a2a4e" /><stop offset="0.25" stopColor="#2c1a3e" /><stop offset="1" stopColor="#150c28" /></linearGradient>
        <linearGradient id={`${ID}-mist`} x1="0" x2="1"><stop offset="0" stopColor="#ffe6d6" stopOpacity="0" /><stop offset="0.5" stopColor="#ffe6d6" stopOpacity="0.62" /><stop offset="1" stopColor="#ffe6d6" stopOpacity="0" /></linearGradient>
        <linearGradient id={`${ID}-horn`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#ffd9a0" /><stop offset="0.45" stopColor="#c4806a" /><stop offset="1" stopColor="#6a3c56" /></linearGradient>
        <linearGradient id={`${ID}-wool`} gradientUnits="userSpaceOnUse" x1="0" y1="-112" x2="0" y2="0"><stop offset="0" stopColor="#54304f" /><stop offset="0.42" stopColor="#2c1839" /><stop offset="1" stopColor="#160c26" /></linearGradient>
        <linearGradient id={`${ID}-back`} gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="196"><stop offset="0" stopColor="#a9698f" /><stop offset="1" stopColor="#f0a892" /></linearGradient>
        <linearGradient id={`${ID}-foot`} gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="196"><stop offset="0" stopColor="#ffd9c0" stopOpacity="0" /><stop offset="1" stopColor="#ffdcc4" stopOpacity="0.62" /></linearGradient>
      </defs>

      <rect x="40" y="0" width="600" height="280" fill={url('dawn')} />
      <g fill={url('mist')}>
        {([[110, 44, 250, 12, 3, 0.7], [196, 78, 170, 8, 7, 0.55], [452, 36, 240, 11, 11, 0.75], [300, 28, 120, 6, 15, 0.4]] as const).map(([x, y, w, h, k, o]) => <path key={k} d={wisp(x, y, w, h, k)} fillOpacity={o} />)}
      </g>
      <circle className="kd-s-qurban__halo" cx={SUN[0]} cy={SUN[1]} r="150" fill={url('halo')} />
      <circle cx={SUN[0]} cy={SUN[1]} r="74" fill={url('sun')} />

      {/* the far range with snow, its foot lost in the morning haze */}
      <path d={back} fill={url('back')} fillOpacity="0.9" />
      {far.map((m, i) => (
        <g key={i}>
          <path d={m.body} fill={url('far')} />
          <path d={m.deep} fill="#4f3470" fillOpacity="0.3" />
          <path d={m.lit} fill={url('face')} />
          <path d={m.folds} fill="#a85c80" fillOpacity="0.38" />
          <path d={m.snowShade} fill="#c3a6d6" /><path d={m.snowLit} fill="#ffeeda" />
        </g>
      ))}
      <path d="M-330 140H620V200H-330Z" fill={url('foot')} />
      <path d="M-330 206C-200 196-60 180 60 176 100 170 130 180 170 172 220 166 250 184 300 176 350 170 400 184 450 178 510 168 560 180 620 166V240H-330Z" fill={url('mid')} />
      <path className="kd-s-qurban__mist" d="M40 182C160 168 300 178 420 172S580 174 680 180C600 196 460 192 380 194S160 200 40 182Z" fill={url('mist')} />
      <path d="M-330 232C-180 214-20 204 110 200 180 196 240 210 320 216 400 222 470 214 530 204 560 199 590 196 620 194V290H-330Z" fill={url('near')} />
      <path className="kd-s-qurban__mist kd-s-qurban__mist--low" d="M80 214C180 202 260 214 340 210S560 206 660 214C560 230 440 222 340 226S160 232 80 214Z" fill={url('mist')} fillOpacity="0.75" />
      <Sheep x={176} y={206} s={0.82} />
      <Sheep x={204} y={209} s={0.72} flip />
      <Sheep x={236} y={212} s={0.86} />
      <Sheep x={150} y={210} s={0.6} />

      {/* birds, far off */}
      <g className="kd-s-qurban__birds" stroke="#4a2c5c" strokeWidth="1.5" fill="none" strokeLinecap="round"><path d="M270 50Q275 45 279 50 283 45 288 50M296 62Q300 58 303 62 306 58 310 62M252 66Q255 62 258 66 261 62 264 66" /></g>

      {/* the hilltop, its edge lit by the sun */}
      <path d="M-330 276C-120 268 60 262 190 250 280 240 340 216 404 210 440 207 480 212 520 224 560 236 590 240 620 242V290H-330Z" fill={url('hill')} />
      <path d="M190 250C280 240 340 216 404 210 440 207 480 212 520 224 560 236 590 240 620 242" fill="none" stroke={url('crest')} strokeWidth="1.6" />
      {/* a few stones on the slope, all on one side and of different sizes */}
      <path d="M511 235 515 226 524 221 535 222 543 229 546 238 530 242ZM543 243 547 235 555 232 563 237 565 244ZM497 234 501 228 508 228 512 234Z" fill="#2a1738" />
      <path d="M515 226 524 221 535 222 531 228 520 230ZM547 235 555 232 563 237 555 239ZM501 228 508 228 506 231Z" fill="#8f5967" /><path d="M531 228 535 222 543 229 546 238 536 237Z" fill="#4a2b4c" />
      <g className="kd-s-qurban__grass">
        <path d={range(120).map((i) => { const x = 210 + i * 3.35; const y = (x < 404 ? 250 - ((x - 190) / 214) * 40 : x < 520 ? 210 + ((x - 404) / 116) * 13 : 224 + ((x - 520) / 100) * 17) + 2; return blade(x, y, x + 1 + rnd(i, 21) * 7, y - 4 - rnd(i, 22) * 9, 1.5); }).join('')} fill="#4a2a4a" />
        <path d={range(22).map((i) => { const x = 196 + i * 19 + rnd(i, 23) * 14; const t = rnd(i, 24); return tuft(x, 262 + t * 24, 9 + t * 13, 6, 0.16, 1.1 + t * 0.7, i); }).join('')} fill="#573350" fillOpacity="0.8" />
      </g>

      {/* the ram: first a rim of light a hair behind it, then the dark body, then the horn */}
      <g transform="translate(428 212)">
        <ellipse cx="10" cy="0" rx="60" ry="3.4" fill="#0c0618" fillOpacity="0.6" />
        <g fill="#1a0f2b"><path d={foreLeg} transform="translate(13 -1.4)" /><path d={hindLeg} transform="translate(-14 -1.4)" /></g>
        <g transform="translate(0.5 -1.5)"><Body fill="#fff3cf" /></g>
        <Body fill={url('wool')} />
        {/* the back's wool in the light, just visible */}
        {[0, 1, 2, 3].map((r) => <path key={r} d={locks(r)} stroke="#e6a184" strokeOpacity={0.36 - r * 0.09} strokeWidth="0.9" fill="none" strokeLinecap="round" />)}
        {/* the ear under the horn, then the horn with its rings */}
        <path d="M-28-98C-20-98-12-94-10-88-17-86-25-89-30-94Z" fill="#231338" stroke="#c98a86" strokeOpacity="0.6" strokeWidth="0.8" />
        <path d={taper(horn, hornWidth, 60)} fill={url('horn')} stroke="#2a1638" strokeWidth="1.2" strokeLinejoin="round" />
        <path d={hornRings.join('')} stroke="#4a2644" strokeOpacity="0.55" strokeWidth="0.9" fill="none" />
        <path d={`M${hornMid.slice(0, 17).map(([x, y], i) => { const [nx, ny] = hornMid[i + 1]; const len = Math.hypot(nx - x, ny - y) || 1; const w = hornWidth(i / 34) * 0.36; return `${r1(x + ((ny - y) / len) * w)} ${r1(y - ((nx - x) / len) * w)}`; }).join('L')}`} stroke="#fff0cc" strokeOpacity="0.8" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* a calm, half closed eye, the nostril and the line of the mouth */}
        <path d="M-58.6-101.4C-56.6-103.8-53.4-104-51.4-102.2" stroke="#e9b48e" strokeOpacity="0.85" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <path d="M-57.6-100.4C-56-101.6-54-101.6-52.6-100.6" stroke="#0e0719" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M-73-88.4C-71.8-89-70.8-88.6-70.4-87.6M-70.4-83.6C-67.6-84.4-65.4-84.2-63-85" stroke="#b07a80" strokeOpacity="0.75" strokeWidth="0.9" fill="none" strokeLinecap="round" />
      </g>
    </Frame>
  );
}
