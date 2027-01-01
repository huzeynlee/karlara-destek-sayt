/*
 * Novruz: the xonça, the holiday's tray, by warm light. Səməni tied with a red ribbon in the middle, candles on
 * both sides, painted eggs in front, şəkərbura and paxlava, nuts, and a blossoming branch above.
 */
import { along, blade, Bloom, BlossomDefs, Frame, r1, range, rnd, taper, vars, type Pt } from './spring-parts.tsx';

const ID = 'kd-s-novruz';
const url = (n: string) => `url(#${ID}-${n})`;

/** The səməni's blades in layers, from the dark back to the lit front; each layer is one path */
const grass = (layer: number, count: number, w: number, low: number, high: number) =>
  range(count)
    .map((i) => {
      const u = (i + 0.5) / count - 0.5 + (rnd(i, layer) - 0.5) * 0.04;
      const tall = low + (high - low) * (Math.cos(u * 2.6) * 0.75 + rnd(i, layer + 9) * 0.25);
      return blade(u * 96, Math.cos(u * 3) * 5, u * 132 + (rnd(i, layer + 4) - 0.5) * 14, -tall, w);
    })
    .join('');
const layers = [grass(1, 52, 3.4, 78, 116), grass(2, 46, 3.2, 70, 108), grass(3, 40, 3, 60, 98), grass(4, 22, 2.2, 66, 104)];

function Candle({ x, y, h, tone, i }: { x: number; y: number; h: number; tone: string; i: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="1" rx="13" ry="4.4" fill="#7a3a12" />
      <ellipse cy="-0.6" rx="12" ry="3.8" fill={url('copper')} />
      <path d={`M-6-${h}V-1C-5 1.8 5 1.8 6-1V-${h}Z`} fill={url(tone)} />
      {/* a twist pressed into the wax, lighter towards the flame */}
      <path d={range(Math.floor(h / 9)).map((k) => `M-6 ${-4 - k * 9}C-2 ${-4 - k * 9} 3 ${-8 - k * 9} 6 ${-11 - k * 9}`).join('')} stroke="#fff" strokeOpacity="0.28" strokeWidth="1.3" fill="none" />
      <ellipse cy={-h} rx="6" ry="2" fill="#fff1c9" />
      <path d={`M4-${h}C6-${h - 3} 6.6-${h - 9} 5-${h - 12} 3.6-${h - 9} 3-${h - 4} 2-${h}Z`} fill="#fff1c9" fillOpacity="0.85" />
      <path d={`M0-${h - 1}V-${h + 5}`} stroke="#3a1c0a" strokeWidth="1.1" />
      <g transform={`translate(0 ${-h - 3})`}>
        <circle className="kd-s-novruz__halo" style={vars({ '--i': i })} cy="-9" r="44" fill={url('halo')} />
        <g className="kd-s-novruz__flame" style={vars({ '--i': i })}>
          <path d="M0 1C-6.5-3-5.6-11 0-22 5.6-11 6.5-3 0 1Z" fill={url('flame')} />
          <path d="M0 0C-3.2-2-3-7 0-13 3-7 3.2-2 0 0Z" fill="#fffbe6" />
        </g>
      </g>
    </g>
  );
}

const egg = 'M0-21C8.6-21 14-7.4 14 1A14 12.6 0 0 1-14 1C-14-7.4-8.6-21 0-21Z';
function Egg({ x, y, a, base, children }: { x: number; y: number; a: number; base: string; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse cx="2" cy="12.4" rx="14" ry="3.6" fill="#3d0f0b" fillOpacity="0.5" />
      <path d={egg} fill={base} />
      <g clipPath={url('egg')}>{children}</g>
      <path d={egg} fill={url('round')} />
      <ellipse cx="-4.6" cy="-9.6" rx="2.6" ry="5" transform="rotate(18 -4.6 -9.6)" fill="#fff" fillOpacity="0.7" />
    </g>
  );
}

/** Şəkərbura: a pale half moon with a plaited rim and the small nipped pattern of the maqqaş */
function Sekerbura({ x, y, a = 0 }: { x: number; y: number; a?: number }) {
  const rim = range(15).map((i) => {
    const t = Math.PI * (1 - i / 14);
    return [Math.cos(t) * 29, 5 - Math.sin(t) * 19, 90 - (t * 180) / Math.PI] as const;
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse cy="9" rx="31" ry="5.6" fill="#3d0f0b" fillOpacity="0.5" />
      <path d="M-29 5C-27-20 27-20 29 5 20 12-20 12-29 5Z" fill={url('dough')} />
      <path
        d={[-18, -9, 0, 9, 18].map((u) => range(4).map((k) => { const top = 3.4 - k * 4.1; const sx = u * (1 - k * 0.1); return Math.abs(u) > 15 && k > 1 ? '' : `M${r1(sx - 3)} ${r1(top)}L${r1(sx)} ${r1(top - 2.6)}L${r1(sx + 3)} ${r1(top)}`; }).join('')).join('')}
        stroke="#b9792c" strokeOpacity="0.75" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" fill="none"
      />
      {rim.map(([px, py, turn], i) => (
        <ellipse key={i} cx={r1(px)} cy={r1(py)} rx="3.9" ry="2.5" transform={`rotate(${r1(turn + 38)} ${r1(px)} ${r1(py)})`} fill={url('dough')} stroke="#b9792c" strokeOpacity="0.55" strokeWidth="0.6" />
      ))}
    </g>
  );
}

/** Paxlava: one glazed diamond with its thin layers on the cut sides and a nut in the middle */
function Paxlava({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-28 2 0 17 28 2V13L0 29-28 13Z" fill="#3d0f0b" fillOpacity="0.45" transform="translate(2 2)" />
      <path d="M-27 0 0 13V26L-27 12Z" fill="#a85414" />
      <path d="M27 0 0 13V26L27 12Z" fill="#7d3a0d" />
      <path d="M-27 3.4 0 16.4 27 3.4M-27 6.4 0 19.6 27 6.4M-27 9.4 0 22.8 27 9.4" stroke="#f2c069" strokeOpacity="0.75" strokeWidth="1" fill="none" />
      <path d="M0-14 27 0 0 13-27 0Z" fill={url('glaze')} />
      <path d="M0-9.4 18 0 0 8.6-18 0Z" fill="none" stroke="#8a420f" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M-20-2.4-3-11.4" stroke="#fff3c4" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cy="-1.4" rx="6" ry="4" fill="#7a3b12" />
      <ellipse cy="-2.6" rx="5.6" ry="3.6" fill="#c98343" />
      <path d="M-4-3.4C-1.6-1.6 1.8-4.4 4-2.6" stroke="#8a4a1a" strokeWidth="0.8" fill="none" />
    </g>
  );
}

const Nut = ({ x, y, a = 0 }: { x: number; y: number; a?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <ellipse cx="1" cy="5.4" rx="8" ry="2.4" fill="#3d0f0b" fillOpacity="0.45" />
    <path d="M0-7C6-7 8-2 7.4 1 6.6 5 3 6.4 0 6.4S-6.6 5-7.4 1C-8-2-6-7 0-7Z" fill={url('nut')} />
    <path d="M0-7C1.4-3 1.4 2 0 6.4M-4.6-4C-3-1.6-4.4 1-3.4 4M4.4-4.4C3-1.6 5 .6 3.6 3.6" stroke="#6d3d16" strokeWidth="0.8" strokeOpacity="0.8" fill="none" />
  </g>
);

/** The blossoming branch over the tray: the wood first, then flowers where the twigs carry them */
const bough: Pt[] = [[622, 4], [560, 22], [500, 24], [436, 40], [372, 34], [318, 50]];
const twigs: Pt[][] = [
  [[566, 21], [552, 44], [556, 70], [546, 92]],
  [[510, 24], [486, 8], [462, -2]],
  [[470, 31], [452, 54], [430, 66]],
  [[402, 37], [384, 18], [358, 8]],
  [[590, 12], [586, 44], [594, 74], [588, 112]],
  [[362, 35], [342, 60], [322, 72]],
];
const flowers = [
  ...along(bough, 15).slice(1).map(([x, y], i) => ({ x: x + (rnd(i, 2) - 0.5) * 12, y: y + (rnd(i, 3) - 0.5) * 16, s: 0.62 + rnd(i, 4) * 0.42, a: rnd(i, 5) * 360, kind: i % 5 === 3 ? 'side' : 'open' as 'open' | 'side' })),
  ...twigs.flatMap((t, k) => along(t, 6).slice(2).map(([x, y], i) => ({ x: x + (rnd(i + k * 7, 6) - 0.5) * 8, y: y + (rnd(i + k * 7, 7) - 0.5) * 8, s: 0.85 - i * 0.08, a: rnd(i + k * 7, 8) * 360, kind: (i > 3 ? 'bud' : i % 3 === 2 ? 'side' : 'open') as 'open' | 'side' | 'bud' }))),
];

const ring = (count: number, rx: number, ry: number, cy: number) => range(count).map((i) => [402 + Math.cos((i / count) * Math.PI * 2) * rx, cy + Math.sin((i / count) * Math.PI * 2) * ry] as const);

export function Novruz() {
  return (
    <Frame day="novruz">
      <defs>
        <BlossomDefs id={`${ID}-b`} rim="#ffd9e4" heart="#f0769b" />
        <clipPath id={`${ID}-egg`}><path d={egg} /></clipPath>
        <radialGradient id={`${ID}-halo`}><stop offset="0" stopColor="#ffe08a" stopOpacity="0.75" /><stop offset="0.35" stopColor="#ffb648" stopOpacity="0.28" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-warm`}><stop offset="0" stopColor="#fff6cf" stopOpacity="0.9" /><stop offset="0.35" stopColor="#ffe694" stopOpacity="0.5" /><stop offset="0.7" stopColor="#9fe0a0" stopOpacity="0.16" /><stop offset="1" stopColor="#8fe0b0" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-bokeh`}><stop offset="0" stopColor="#fff3c0" stopOpacity="0.22" /><stop offset="0.72" stopColor="#fff0b8" stopOpacity="0.34" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-flame`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a1f" /><stop offset="0.5" stopColor="#ffc53d" /><stop offset="1" stopColor="#fff0a8" /></linearGradient>
        <linearGradient id={`${ID}-grass0`} gradientUnits="userSpaceOnUse" x1="0" y1="-116" x2="0" y2="4"><stop offset="0" stopColor="#1f7a32" /><stop offset="1" stopColor="#0f4a25" /></linearGradient>
        <linearGradient id={`${ID}-grass1`} gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="0" y2="4"><stop offset="0" stopColor="#4fb33a" /><stop offset="0.7" stopColor="#2f8a30" /><stop offset="1" stopColor="#8fbf5a" /></linearGradient>
        <linearGradient id={`${ID}-grass2`} gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="4"><stop offset="0" stopColor="#93dd4c" /><stop offset="0.6" stopColor="#52ad38" /><stop offset="1" stopColor="#dcecab" /></linearGradient>
        <linearGradient id={`${ID}-grass3`} gradientUnits="userSpaceOnUse" x1="0" y1="-104" x2="0" y2="4"><stop offset="0" stopColor="#e2fb96" /><stop offset="0.6" stopColor="#8fd650" /><stop offset="1" stopColor="#f3f7d4" /></linearGradient>
        <linearGradient id={`${ID}-ribbon`} x1="0" x2="1"><stop offset="0" stopColor="#8f0f1c" /><stop offset="0.3" stopColor="#ef3340" /><stop offset="0.55" stopColor="#ff6a6a" /><stop offset="0.8" stopColor="#d21c2c" /><stop offset="1" stopColor="#7e0a17" /></linearGradient>
        <linearGradient id={`${ID}-loop`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6767" /><stop offset="0.5" stopColor="#e0202f" /><stop offset="1" stopColor="#96101d" /></linearGradient>
        <linearGradient id={`${ID}-copper`} x1="0" x2="1"><stop offset="0" stopColor="#a4501c" /><stop offset="0.22" stopColor="#f4b56a" /><stop offset="0.42" stopColor="#d9843a" /><stop offset="0.62" stopColor="#ffd798" /><stop offset="0.82" stopColor="#c46c28" /><stop offset="1" stopColor="#7e3a12" /></linearGradient>
        <radialGradient id={`${ID}-tray`} cx="0.5" cy="0.35" r="0.65"><stop offset="0" stopColor="#ffcf86" /><stop offset="0.5" stopColor="#d98a40" /><stop offset="1" stopColor="#99501f" /></radialGradient>
        <linearGradient id={`${ID}-cloth`} gradientUnits="userSpaceOnUse" x1="-160" x2="600"><stop offset="0" stopColor="#1a0a10" stopOpacity="0" /><stop offset="0.3" stopColor="#3a0810" stopOpacity="0.75" /><stop offset="0.55" stopColor="#9c1322" /><stop offset="0.75" stopColor="#cf2434" /><stop offset="1" stopColor="#a31524" /></linearGradient>
        <linearGradient id={`${ID}-fold`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a0410" stopOpacity="0" /><stop offset="1" stopColor="#3a0410" stopOpacity="0.7" /></linearGradient>
        <linearGradient id={`${ID}-edge`} gradientUnits="userSpaceOnUse" x1="-40" x2="260"><stop offset="0" stopColor="#f3bf5c" stopOpacity="0" /><stop offset="1" stopColor="#f3bf5c" stopOpacity="0.65" /></linearGradient>
        <linearGradient id={`${ID}-glazed`} x1="0" x2="1"><stop offset="0" stopColor="#0c5d68" /><stop offset="0.35" stopColor="#3fc2c4" /><stop offset="0.6" stopColor="#1f97a0" /><stop offset="1" stopColor="#07434d" /></linearGradient>
        <radialGradient id={`${ID}-round`} cx="0.36" cy="0.28" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a0512" stopOpacity="0.55" /></radialGradient>
        <linearGradient id={`${ID}-dough`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d2" /><stop offset="0.6" stopColor="#f5d798" /><stop offset="1" stopColor="#d9a154" /></linearGradient>
        <linearGradient id={`${ID}-glaze`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd877" /><stop offset="0.5" stopColor="#e59a2e" /><stop offset="1" stopColor="#b8651a" /></linearGradient>
        <radialGradient id={`${ID}-nut`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#f0c184" /><stop offset="0.6" stopColor="#b9783a" /><stop offset="1" stopColor="#6b3a14" /></radialGradient>
        <linearGradient id={`${ID}-bark`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a48" /><stop offset="1" stopColor="#3f2320" /></linearGradient>
        {[['red', '#8e1420', '#f04a4a'], ['green', '#1c6b3c', '#62c77a'], ['gold', '#a86a10', '#ffd766'], ['cream', '#b89a6a', '#fff6dc']].map(([n, a, b]) => (
          <linearGradient key={n} id={`${ID}-${n}`} x1="0" x2="1"><stop offset="0" stopColor={a} /><stop offset="0.35" stopColor={b} /><stop offset="1" stopColor={a} /></linearGradient>
        ))}
      </defs>

      {/* warm light, and far lights out of focus */}
      <ellipse className="kd-s-novruz__glow" cx="384" cy="120" rx="270" ry="170" fill={url('warm')} />
      {range(16).map((i) => (
        <circle key={i} cx={r1(130 + rnd(i, 11) * 460)} cy={r1(18 + rnd(i, 12) * 150)} r={r1(5 + rnd(i, 13) * 15)} fill={url('bokeh')} fillOpacity={r1(3.5 + rnd(i, 14) * 4) / 10} />
      ))}

      {/* the table with a red cloth, a gold border woven along its edge */}
      <path d="M-330 190H620V290H-330Z" fill={url('cloth')} />
      <path d="M-330 190H620V290H-330Z" fill={url('fold')} />
      <g fill="none" stroke={url('edge')}>
        <path d="M-60 190.5H620.1M-60 263H620.1M-60 276H620.1" strokeWidth="1.1" />
        <path d={range(33).map((i) => `M${-40 + i * 20} 269.5L${-30 + i * 20} 265L${-20 + i * 20} 269.5L${-30 + i * 20} 274Z`).join('')} strokeWidth="1" />
      </g>

      {/* everything on the table, drawn a little larger than its own numbers */}
      <g transform="translate(-72 -34) scale(1.12)">
        {/* the copper tray */}
        <ellipse cx="402" cy="232" rx="196" ry="44" fill="#2c0408" fillOpacity="0.55" />
        <path d="M212 212C214 246 300 264 402 264S590 246 592 212Z" fill={url('copper')} />
        <ellipse cx="402" cy="211" rx="190" ry="45" fill={url('copper')} />
        <ellipse cx="402" cy="212" rx="177" ry="39.5" fill="#6d3110" />
        <ellipse cx="402" cy="214" rx="175" ry="38" fill={url('tray')} />
        {ring(64, 183.5, 42.2, 211.4).map(([x, y], i) => (
          <circle key={i} cx={r1(x)} cy={r1(y)} r="1.5" fill="#7a3a12" fillOpacity="0.75" />
        ))}
        <ellipse cx="402" cy="215" rx="160" ry="33" fill="none" stroke="#8a441a" strokeOpacity="0.5" strokeWidth="1" />

        <Candle x={262} y={196} h={44} tone="red" i={0} />
        <Candle x={304} y={188} h={66} tone="cream" i={1} />
        <Candle x={506} y={188} h={60} tone="green" i={2} />
        <Candle x={546} y={197} h={40} tone="gold" i={3} />

        {/* səməni in a glazed dish */}
        <g transform="translate(402 196)">
          <ellipse cx="2" cy="28" rx="58" ry="9" fill="#3d0f0b" fillOpacity="0.5" />
          <path d="M-60 2C-58 22-40 31 0 31S58 22 60 2Z" fill={url('glazed')} />
          <path d={range(13).map((i) => { const u = (i - 6) / 6.5; return `M${r1(u * 52 - 3)} ${r1(20 - u * u * 8)}L${r1(u * 52)} ${r1(14 - u * u * 7)}L${r1(u * 52 + 3)} ${r1(20 - u * u * 8)}Z`; }).join('')} fill="#e9fbf4" fillOpacity="0.85" />
          <ellipse cy="2" rx="60" ry="11" fill="#0b4f58" />
          <ellipse cy="2" rx="60" ry="11" fill="none" stroke="#a9efe8" strokeWidth="1.6" />
          <ellipse cy="3" rx="54" ry="8.4" fill="#2c4a1a" />
          {layers.map((d, i) => (
            <g key={i} className="kd-s-novruz__grass" style={vars({ '--i': i })}><path d={d} fill={url(`grass${i}`)} /></g>
          ))}
          {/* the red ribbon and its bow */}
          <path d="M-58-41C-30-30 30-30 58-41L55-26C30-15-30-15-55-26Z" fill={url('ribbon')} />
          <path d="M-57-37.5C-30-27 30-27 57-37.5" stroke="#ffd0c8" strokeOpacity="0.55" strokeWidth="0.9" fill="none" />
          <path d="M-3-26C-12-10-22 2-34 10L-20 11-16 20C-6 8 0-8 3-24Z" fill={url('loop')} />
          <path d="M3-26C10-10 20 4 34 9L21 12 19 21C7 10 1-6-2-24Z" fill="#c41a29" />
          <path d="M0-27C-10-46-40-52-42-36-43-20-14-18 0-27Z" fill={url('loop')} />
          <path d="M0-27C10-46 40-52 42-36 43-20 14-18 0-27Z" fill={url('loop')} />
          <path d="M-6-29C-16-38-32-42-35-35-35-28-18-25-6-29ZM6-29C16-38 32-42 35-35 35-28 18-25 6-29Z" fill="#8b0d1a" fillOpacity="0.8" />
          <path d="M-7-33C-3-36 3-36 7-33 8-28 8-25 6-21 2-19-2-19-6-21-8-25-8-28-7-33Z" fill="#f0414a" />
          <path d="M-3-33C-2-29-2-25-3-21M3-33C2-29 2-25 3-21" stroke="#9c1220" strokeOpacity="0.7" strokeWidth="0.9" fill="none" />
        </g>

        {/* sweets and nuts */}
        <Sekerbura x={292} y={208} a={-4} />
        <Sekerbura x={252} y={217} a={3} />
        <Paxlava x={508} y={204} s={0.92} />
        <Paxlava x={550} y={211} s={0.92} />
        <Paxlava x={528} y={222} s={1} />
        <Paxlava x={482} y={220} s={1} />
        <Sekerbura x={292} y={230} a={2} />
        <Nut x={566} y={238} a={20} />
        <Nut x={240} y={234} a={-14} />

        {/* painted eggs */}
        <Egg x={334} y={234} a={-9} base="#e5322d">
          <path d="M-16-6H16M-16 5H16" stroke="#ffe3a1" strokeWidth="1.6" />
          <path d="M-16-.5-12-4-8-.5-4-4 0-.5 4-4 8-.5 12-4 16-.5" stroke="#fff" strokeWidth="1.8" fill="none" />
          {[-9, -3, 3, 9].map((c) => <circle key={c} cx={c} cy="9" r="1.5" fill="#ffe3a1" />)}
          {[-4, 4].map((c) => <circle key={c} cx={c} cy="-11" r="1.5" fill="#ffe3a1" />)}
        </Egg>
        <Egg x={366} y={241} a={5} base="#1f7ed0">
          <path d="M-16-4C-8-10-8 2 0-4S8 2 16-4" stroke="#fff" strokeWidth="2" fill="none" />
          <path d="M-16 3C-8-3-8 9 0 3S8 9 16 3" stroke="#ffd34d" strokeWidth="2" fill="none" />
          {[-6, 0, 6].map((c) => <circle key={c} cx={c} cy="-12" r="1.3" fill="#fff" />)}
        </Egg>
        <Egg x={401} y={244} a={-2} base="#ffc22e">
          {range(6).map((i) => <ellipse key={i} cy="-8" rx="2.5" ry="5" transform={`translate(0 -2) rotate(${i * 60})`} fill="#e23b2e" />)}
          <circle cy="-2" r="3" fill="#fff" />
          <path d="M-16 9H16" stroke="#1d8f4e" strokeWidth="2.4" />
          <path d="M-16-15H16" stroke="#1d8f4e" strokeWidth="2" />
        </Egg>
        <Egg x={436} y={241} a={-6} base="#2f9e4f">
          <path d="M-16-8-10-2-4-8 2-2 8-8 14-2 20-8M-16 0-10 6-4 0 2 6 8 0 14 6 20 0" stroke="#eaffc8" strokeWidth="1.8" fill="none" />
          {[-7, 0, 7].map((c) => <circle key={c} cx={c} cy="-12.5" r="1.4" fill="#ffd34d" />)}
        </Egg>
        <Egg x={468} y={235} a={10} base="#d8367f">
          <path d="M-16-3H16" stroke="#fff" strokeWidth="5" />
          {[-10, -5, 0, 5, 10].map((c) => <circle key={c} cx={c} cy="-3" r="1.6" fill="#7b2bb0" />)}
          <path d="M-16 6H16M-16-11H16" stroke="#ffd34d" strokeWidth="1.5" />
        </Egg>
        <Nut x={318} y={250} a={8} />
        <Nut x={486} y={247} a={-10} />
      </g>

      {/* blossom above, and petals on their way down */}
      <g className="kd-s-novruz__bough">
        <path d={taper(bough, (t) => 8 - t * 6)} fill={url('bark')} />
        {twigs.map((t, i) => <path key={i} d={taper(t, (u) => 3 - u * 2.2, 12)} fill={url('bark')} />)}
        {flowers.map((f, i) => <Bloom key={i} id={`${ID}-b`} {...f} />)}
      </g>
      {range(7).map((i) => (
        <g key={i} transform={`translate(${190 + i * 57} ${70 + ((i * 41) % 60)})`}>
          <g className="kd-s-novruz__petal" style={vars({ '--i': i })}><use href={`#${ID}-b-petal`} transform={`rotate(${i * 50}) scale(0.72)`} /></g>
        </g>
      ))}
    </Frame>
  );
}
