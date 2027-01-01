/*
 * 8 March: a generous spring bouquet, mimosa, tulips and daffodils in paper tied with a satin ribbon, beside a
 * golden 8; petals fall around it.
 */
import { along, blade, Frame, r1, range, rnd, taper, vars, type Pt } from './spring-parts.tsx';

const ID = 'kd-s-qadinlar';
const url = (n: string) => `url(#${ID}-${n})`;
/** Where all stems meet, at the ribbon */
const TIE: Pt = [440, 232];
const lean = (x: number) => (x - TIE[0]) * 0.24;

const eight = 'M236 126C200 108 196 52 236 48 276 52 272 108 236 126 182 148 178 232 236 236 294 232 290 148 236 126Z';

/** A tulip from the side: back petals, two sides, the front one with its veins; `c` names the colour */
const Tulip = ({ x, y, s, c }: { x: number; y: number; s: number; c: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r1(lean(x))}) scale(${s})`}>
    <path d="M-12-30C-12-44-7-50-3-53 0-48 2-44 2-38ZM12-30C12-44 7-50 3-53 0-48-2-44-2-38Z" fill={url(`${c}Dark`)} />
    <path d="M0 2C-20 2-24-20-18-46-8-40-2-26 2-4Z" fill={url(`${c}Side`)} />
    <path d="M0 2C20 2 24-20 18-46 8-40 2-26-2-4Z" fill={url(`${c}Side`)} />
    <path d="M0 3C-15-2-15-28 0-45 15-28 15-2 0 3Z" fill={url(c)} />
    <path d="M0-40V-6M-4-32C-7-22-7-14-4-6M4-32C7-22 7-14 4-6" stroke="#fff" strokeOpacity="0.28" strokeWidth="1" fill="none" strokeLinecap="round" />
    <path d="M-16-40C-20-22-16-8-8-2" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.3" fill="none" strokeLinecap="round" />
  </g>
);

/** A daffodil seen almost from the front */
const Daffodil = ({ x, y, s, a }: { x: number; y: number; s: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    {[30, 90, 150, 210, 270, 330].map((r) => <path key={r} d="M0 0C-9-5-11-17-5-25-3-28-1-29 0-31 1-29 3-28 5-25 11-17 9-5 0 0Z" transform={`rotate(${r})`} fill={url('petalB')} stroke="#e0a51c" strokeOpacity="0.4" strokeWidth="0.6" />)}
    {[0, 60, 120, 180, 240, 300].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0 0C-10-5-12-17-5-26-3-29-1-30 0-32 1-30 3-29 5-26 12-17 10-5 0 0Z" fill={url('petal')} stroke="#e0a51c" strokeOpacity="0.45" strokeWidth="0.6" /><path d="M0-8V-25" stroke="#e9b62e" strokeOpacity="0.6" strokeWidth="0.8" /></g>)}
    <path d={`M${range(24).map((i) => { const q = i % 2 ? 10.4 : 12.6; const t = (i / 24) * Math.PI * 2; return `${r1(Math.cos(t) * q)} ${r1(Math.sin(t) * q)}`; }).join('L')}Z`} fill={url('trumpet')} strokeLinejoin="round" stroke="#ff9a1f" strokeWidth="1.4" />
    <circle r="7" fill="#c85a08" fillOpacity="0.75" />
    <circle cy="1" r="4.6" fill="#8e3a06" fillOpacity="0.6" />
    {range(5).map((i) => <circle key={i} cx={r1(Math.cos(i * 1.26) * 2.6)} cy={r1(Math.sin(i * 1.26) * 2.6)} r="1.3" fill="#ffe26a" />)}
  </g>
);

/** Mimosa: a spray of yellow balls on a thin stem with side twigs and feathery leaves */
const sprays: { to: Pt; via: Pt }[] = [
  { to: [318, 52], via: [372, 140] }, { to: [352, 20], via: [392, 118] }, { to: [548, 30], via: [494, 124] }, { to: [586, 70], via: [516, 146] },
  { to: [448, 12], via: [442, 110] }, { to: [300, 104], via: [366, 166] }, { to: [596, 124], via: [520, 176] }, { to: [404, 22], via: [420, 120] }, { to: [502, 18], via: [470, 110] },
];
const balls = sprays.flatMap(({ to, via }, k) =>
  along([TIE, via, to], 22).slice(11).flatMap(([x, y], i) =>
    range(3).map((j) => { const n = k * 40 + i * 3 + j; const out = 5 + (11 - i) * 1.5; return { x: x + (rnd(n, 1) - 0.5) * 2 * out, y: y + (rnd(n, 2) - 0.5) * 2 * out * 0.8, r: 2.9 + rnd(n, 3) * 2.6, t: n % 3 }; }),
  ),
);
const ferns = sprays.slice(0, 7).flatMap(({ to, via }, k) =>
  range(2).map((m) => {
    const [x, y] = along([TIE, via, to], 10)[5 + m * 2];
    const d = m ? 1 : -1;
    const tip: Pt = [x + d * (34 + rnd(k, m + 6) * 14), y - 20 - rnd(k, m + 8) * 16];
    return along([[x, y], [x + d * 16, y - 16], tip], 13).slice(1).map(([px, py], i) => { const l = 9 * Math.sin(((i + 2) / 15) * Math.PI); return `${blade(px, py, px + d * l * 0.5, py - l, 1.6)}${blade(px, py, px + d * l, py + l * 0.5, 1.6)}`; }).join('');
  }),
);

const tulips: [number, number, number, string][] = [[356, 102, 0.92, 'rose'], [414, 78, 0.95, 'red'], [474, 76, 0.98, 'plum'], [530, 106, 0.94, 'red']];
const front: [number, number, number, string][] = [[392, 152, 1, 'plum'], [452, 142, 1.06, 'rose'], [508, 158, 0.98, 'coral'], [340, 156, 0.82, 'coral']];
const daffodils: [number, number, number, number][] = [[384, 92, 0.86, -14], [444, 84, 0.8, 6], [502, 104, 0.9, 20], [420, 126, 0.94, 10], [482, 138, 0.84, -8], [362, 134, 0.8, 24], [548, 142, 0.76, 12]];
/** Gypsophila: a fine white cloud between the big flowers, on threads of stems */
const breath: Pt[] = [[330, 84], [372, 60], [432, 50], [500, 58], [556, 80], [318, 130], [574, 122], [404, 104], [466, 104], [528, 128], [344, 118]];
const breathDots = breath.flatMap(([x, y], k) => range(15).map((i) => { const a = rnd(i, k + 90) * Math.PI * 2; const q = Math.sqrt(rnd(i, k + 110)) * 17; return { x: x + Math.cos(a) * q * 1.15, y: y + Math.sin(a) * q * 0.85, r: 1.1 + rnd(i, k + 130) * 1.1 }; }));
const stem = (x: number, y: number) => taper([TIE, [(TIE[0] + x) / 2 + (x - TIE[0]) * 0.1, (TIE[1] + y) / 2 + 6], [x, y]], () => 3.6, 10);
const leaves: [Pt, Pt, number][] = [[[366, 168], [300, 128], 17], [[402, 130], [372, 46], 16], [[478, 130], [512, 44], 16], [[516, 170], [584, 142], 17], [[440, 120], [432, 34], 15], [[388, 150], [326, 74], 15], [[498, 150], [566, 92], 15]];

const colours: [string, string, string, string][] = [['red', '#ff6a5e', '#d8152f', '#8f0a24'], ['rose', '#ffc1d6', '#f4679b', '#b92e6c'], ['coral', '#ffc08a', '#ff7a4e', '#cf3d35'], ['plum', '#e9b0ff', '#a548d8', '#6a1f9a']];

export function Qadinlar() {
  return (
    <Frame day="qadinlar">
      <defs>
        {colours.map(([n, a, b, c]) => (
          <g key={n}>
            <linearGradient id={`${ID}-${n}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
            <linearGradient id={`${ID}-${n}Side`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
            <linearGradient id={`${ID}-${n}Dark`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
          </g>
        ))}
        <radialGradient id={`${ID}-light`}><stop offset="0" stopColor="#ffe9d6" stopOpacity="0.85" /><stop offset="0.45" stopColor="#ffb7c4" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9ab8" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-bokeh`}><stop offset="0" stopColor="#fff" stopOpacity="0.18" /><stop offset="0.72" stopColor="#ffe6ee" stopOpacity="0.32" /><stop offset="1" stopColor="#ffd9e6" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-petal`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="32"><stop offset="0.2" stopColor="#ffd23c" /><stop offset="0.6" stopColor="#ffe873" /><stop offset="1" stopColor="#fff8c4" /></radialGradient>
        <radialGradient id={`${ID}-petalB`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="32"><stop offset="0.3" stopColor="#f0b01e" /><stop offset="1" stopColor="#ffe07a" /></radialGradient>
        <radialGradient id={`${ID}-trumpet`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="13"><stop offset="0.3" stopColor="#f07d10" /><stop offset="1" stopColor="#ffb82e" /></radialGradient>
        <radialGradient id={`${ID}-ball`} cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#fffbc0" /><stop offset="0.45" stopColor="#ffdc3a" /><stop offset="1" stopColor="#e39a0c" /></radialGradient>
        <linearGradient id={`${ID}-leaf`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1f6b45" /><stop offset="0.6" stopColor="#3fa560" /><stop offset="1" stopColor="#9ada86" /></linearGradient>
        <linearGradient id={`${ID}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c0" /><stop offset="0.25" stopColor="#f6c65a" /><stop offset="0.5" stopColor="#c98a2a" /><stop offset="0.7" stopColor="#ffe39a" /><stop offset="1" stopColor="#d99a34" /></linearGradient>
        <linearGradient id={`${ID}-paper`} x1="0" x2="1"><stop offset="0" stopColor="#f3c9cf" /><stop offset="0.25" stopColor="#fff4ee" /><stop offset="0.5" stopColor="#f9dcd9" /><stop offset="0.72" stopColor="#fffaf5" /><stop offset="1" stopColor="#e9b0bd" /></linearGradient>
        <linearGradient id={`${ID}-inner`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6f2" /><stop offset="0.5" stopColor="#f6cfd4" /><stop offset="1" stopColor="#b9607f" /></linearGradient>
        <linearGradient id={`${ID}-satin`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8fb8" /><stop offset="0.5" stopColor="#e03a80" /><stop offset="1" stopColor="#97124f" /></linearGradient>
        <linearGradient id={`${ID}-fall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9e6" /><stop offset="1" stopColor="#ff8fb4" /></linearGradient>
      </defs>

      <ellipse className="kd-s-qadinlar__light" cx="440" cy="116" rx="270" ry="180" fill={url('light')} />
      {range(13).map((i) => <circle key={i} cx={r1(120 + rnd(i, 51) * 480)} cy={r1(14 + rnd(i, 52) * 240)} r={r1(5 + rnd(i, 53) * 17)} fill={url('bokeh')} fillOpacity={r1(3.5 + rnd(i, 54) * 4) / 10} />)}

      <g transform="translate(-4 2) scale(0.955)">
        {/* a golden 8 */}
        <g fill="none" strokeLinejoin="round">
          <path d={eight} stroke="#5e0c3c" strokeOpacity="0.45" strokeWidth="17" transform="translate(4 5)" />
          <path d={eight} stroke="#a8691c" strokeWidth="17" />
          <path d={eight} stroke={url('gold')} strokeWidth="14" />
          <path d={eight} stroke="#fffbe6" strokeOpacity="0.75" strokeWidth="2" transform="translate(-2.4 -2.4)" />
        </g>

        {/* the sheet of paper behind the flowers */}
        <path d="M440 244C396 222 330 196 306 150 318 138 326 128 336 108 372 118 408 92 440 96 474 90 512 116 546 104 556 124 570 136 582 146 556 196 484 222 440 244Z" fill={url('inner')} />

        <g className="kd-s-qadinlar__back">
          {ferns.map((d, i) => <path key={i} d={d} fill={i % 2 ? '#7cc487' : '#4f9f6b'} />)}
          {sprays.map(({ to, via }, i) => <path key={i} d={taper([TIE, via, to], (t) => 2.6 - t * 1.6, 20)} fill="#5d9a4e" />)}
          {balls.map((b, i) => <circle key={i} cx={r1(b.x)} cy={r1(b.y)} r={r1(b.r)} fill={url('ball')} />)}
        </g>
        {leaves.map(([mid, tip, w], i) => (
          <g key={i}><path d={taper([TIE, mid, tip], (t) => Math.sin(Math.pow(t, 0.8) * Math.PI) * w + 0.6, 24)} fill={url('leaf')} /><path d={`M${along([TIE, mid, tip], 12).slice(4).map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}`} stroke="#d2f5b8" strokeOpacity="0.5" strokeWidth="1" fill="none" /></g>
        ))}
        <path d={breathDots.map((b, i) => { const [x, y] = breath[Math.floor(i / 15)]; return `M${r1((x * 5 + TIE[0]) / 6)} ${r1((y * 5 + TIE[1]) / 6)}L${r1(b.x)} ${r1(b.y)}`; }).join('')} stroke="#a9d6a0" strokeOpacity="0.55" strokeWidth="0.5" />
        {breathDots.map((b, i) => <circle key={i} cx={r1(b.x)} cy={r1(b.y)} r={r1(b.r)} fill={i % 4 ? '#fffdf8' : '#ffdfe8'} />)}
        <path d={[...tulips, ...front].map(([x, y]) => stem(x, y)).join('') + daffodils.map(([x, y]) => stem(x, y)).join('')} fill="#4b9a55" />
        <g className="kd-s-qadinlar__mid">
          {tulips.map(([x, y, s, c], i) => <Tulip key={i} x={x} y={y} s={s} c={c} />)}
          {daffodils.slice(0, 3).map(([x, y, s, a], i) => <Daffodil key={i} x={x} y={y} s={s} a={a} />)}
        </g>
        <g className="kd-s-qadinlar__front">
          {daffodils.slice(3).map(([x, y, s, a], i) => <Daffodil key={i} x={x} y={y} s={s} a={a} />)}
          {front.map(([x, y, s, c], i) => <Tulip key={i} x={x} y={y} s={s} c={c} />)}
        </g>

        {/* the wrap in front, folded over, and the ribbon */}
        <path d="M306 150C334 178 372 170 408 190 420 196 432 198 440 204 450 196 462 194 476 188 510 170 552 176 582 146 566 196 496 214 462 236 470 250 478 264 484 284 456 291 424 291 396 284 402 264 410 250 418 236 384 214 322 196 306 150Z" fill={url('paper')} />
        <path d="M306 150C334 178 372 170 408 190 420 196 432 198 440 204 436 214 430 226 426 234 388 214 330 196 306 150Z" fill="#fff" fillOpacity="0.35" />
        <path d="M440 204C436 216 432 226 428 234M330 172C366 190 398 208 420 232M360 178C386 192 408 208 424 232M556 172C520 190 484 208 460 232M524 178C496 192 472 208 456 232M492 186C476 198 462 212 452 230M427 240C421 254 415 268 411 286M440 242V288M453 240C459 254 465 268 469 286" stroke="#c77f93" strokeOpacity="0.55" strokeWidth="1.1" fill="none" />
        <path d="M306 150C334 178 372 170 408 190 420 196 432 198 440 204 450 196 462 194 476 188 510 170 552 176 582 146" stroke="#fff" strokeOpacity="0.95" strokeWidth="1.8" fill="none" />
        <g transform="translate(440 236)">
          <path d="M-22-7C-8-2 8-2 22-7L21 7C8 12-8 12-21 7Z" fill={url('satin')} />
          <path d="M-3 3C-10 14-18 24-33 33L-19 33-14 44C-6 30 0 18 4 5Z" fill={url('satin')} />
          <path d="M3 3C10 14 18 24 33 32L20 34 16 44C6 30 0 18-3 5Z" fill="#b81f63" />
          <path d="M0 2C-12-20-48-26-50-7-50 11-16 14 0 2Z" fill={url('satin')} /><path d="M0 2C12-20 48-26 50-7 50 11 16 14 0 2Z" fill={url('satin')} />
          <path d="M-7 0C-18-11-38-15-41-6-40 3-20 6-7 0ZM7 0C18-11 38-15 41-6 40 3 20 6 7 0Z" fill="#8a0e48" fillOpacity="0.75" />
          <path d="M-44-12C-34-20-18-16-8-6M44-12C34-20 18-16 8-6" stroke="#ffd0e2" strokeOpacity="0.8" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M-8-6C-4-9 4-9 8-6 9.6 0 9.6 4 7 9 2 12-2 12-7 9-9.6 4-9.6 0-8-6Z" fill="#f2599a" /><path d="M-3-6C-2 0-2 5-3 9M3-6C2 0 2 5 3 9" stroke="#97124f" strokeOpacity="0.6" strokeWidth="1" fill="none" />
        </g>

        {/* mimosa laid at the foot of the 8 */}
        <path d={taper([[168, 262], [214, 250], [264, 252], [306, 236]], (t) => 3 - t * 2, 16)} fill="#5d9a4e" />
        {range(6).map((i) => {
          const d = i % 2 ? 1 : -1;
          const from: Pt = [178 + i * 20, 259 - i * 2.6];
          return <path key={i} d={along([from, [from[0] + 8, from[1] - d * 9], [from[0] + 24, from[1] - d * 17]], 12).slice(1).map(([x, y], j) => { const l = 7.5 * Math.sin(((j + 2) / 14) * Math.PI); return `${blade(x, y, x + l * 0.2, y - l, 1.5)}${blade(x, y, x + l, y + l * 0.35, 1.5)}`; }).join('')} fill={d > 0 ? '#8fd08f' : '#4f9f6b'} />;
        })}
        {range(34).map((i) => <circle key={i} cx={r1(196 + rnd(i, 71) * 112)} cy={r1(248 + (rnd(i, 72) - 0.5) * 28 - (i % 5))} r={r1(3.2 + rnd(i, 73) * 2.8)} fill={url('ball')} />)}
      </g>

      {range(11).map((i) => (
        <g key={i} transform={`translate(${r1(150 + i * 42)} ${r1(50 + ((i * 67) % 150))})`}>
          <g className="kd-s-qadinlar__petal" style={vars({ '--i': i })}><path d="M0 8C-8 5-10-5-5-10-2-12 2-12 5-10 10-5 8 5 0 8Z" transform={`rotate(${i * 47}) scale(${r1(6 + rnd(i, 81) * 4) / 10})`} fill={url('fall')} /></g>
        </g>
      ))}
    </Frame>
  );
}
