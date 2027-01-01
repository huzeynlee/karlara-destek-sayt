/*
 * Days of mourning and remembrance (the "world" family, world.tsx): 20 January, Khojaly, 31 March and the
 * Remembrance Day of 27 September. Each is a still picture: flowers, candles, snow, stone, a night sky. Only
 * a flame breathes and a little snow drifts, slowly. No people, no weapons, no places of the events.
 */
import { branches, Candle, CandleInk, Carnation, CarnationInk, FallenPetal, Flakes, Glow, hills, Pic, range, r1, spread, Stars, stops, taper } from './world-kit.tsx';

/* ---- 26 February: a single candle and snow over dark hills ---- */
const grove = range(9).map((i) => branches(128 + i * 48 + spread(i, 21) * 22, 190, (spread(i, 23) - 0.5) * 10, 15 + spread(i, 24) * 8, 4, 30 + i, 27));

export function Xocali() {
  return (
    <>
      <Pic>
        <defs>
          <linearGradient id="kdw-xo-far" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">{stops([[0, '#54689a'], [0.25, '#2c3b66'], [1, '#1a2444']])}</linearGradient>
          <linearGradient id="kdw-xo-mid" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#3a4a78'], [0.22, '#1d2849'], [1, '#111a33']])}</linearGradient>
          <linearGradient id="kdw-xo-near" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#253356'], [0.2, '#131c36'], [1, '#0b1224']])}</linearGradient>
          <linearGradient id="kdw-xo-snow" gradientUnits="userSpaceOnUse" x1="0" y1="196" x2="0" y2="300">{stops([[0, '#8c9fcb'], [0.35, '#4f6193'], [1, '#1c2747']])}</linearGradient>
          <linearGradient id="kdw-xo-left" gradientUnits="userSpaceOnUse" x1="-420" y1="0" x2="240" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-xo-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-xo-left)" /></mask>
          <radialGradient id="kdw-xo-bank" cx="0.5" cy="0.1" r="0.75">{stops([[0, '#fff1d6'], [0.5, '#f0c08c'], [1, '#a98b9a', 0]])}</radialGradient>
          <CandleInk id="kdw-xo" />
        </defs>
        <Stars count={46} salt={3} y={[4, 110]} color="#cfdcff" />
        <g mask="url(#kdw-xo-m)">
          <path d={hills(51, 128, 62, 110)} fill="url(#kdw-xo-far)" />
          <path d={hills(64, 160, 50, 84)} fill="url(#kdw-xo-mid)" />
          <g fill="none" stroke="#c9d6f6" strokeWidth="1.1"><path d={hills(51, 128, 62, 110)} opacity="0.3" /><path d={hills(64, 160, 50, 84)} opacity="0.2" /></g>
          <g fill="none" stroke="#0a1021" strokeLinecap="round">
            {grove.map((t, i) => t.levels.map((d, l) => <path key={`${i}-${l}`} d={d} strokeWidth={[2.5, 1.5, 0.9, 0.55, 0.35][l]} />))}
          </g>
          <path d={hills(77, 188, 26, 120)} fill="url(#kdw-xo-near)" />
          <path d={hills(77, 188, 26, 120)} fill="none" stroke="#a9bbe6" strokeWidth="1.2" opacity="0.34" />
          <path d="M-640 236C-380 214 -120 232 90 220 210 213 300 206 400 211 470 214 520 205 620 200V620H-640Z" fill="url(#kdw-xo-snow)" />
          <path d="M-640 236C-380 214 -120 232 90 220 210 213 300 206 400 211 470 214 520 205 620 200" fill="none" stroke="#dbe5ff" strokeWidth="1.3" opacity="0.55" />
          {/* soft drifts on the near snow */}
          <path d="M60 246C140 236 210 238 262 244 210 244 140 246 60 246ZM430 236C480 226 520 226 560 222 540 232 490 238 430 236Z" fill="#c3d0f2" opacity="0.28" />
        </g>
        {/* the candle's light on the snow, then the candle in a small hollow of it */}
        <Glow id="kdw-xo-pool" x={352} y={232} r={190} ry={30} color="#ffc274" strength={0.95} />
        <ellipse cx="352" cy="232" rx="23" ry="4.4" fill="#4a2f2c" opacity="0.6" />
        <Candle id="kdw-xo" x={352} y={232} h={104} w={23} halo={150} />
        <path d="M318 239C323 231.500 331 229.500 338 231.500 345 234.500 358 235 366 231.500 374 229 382 232 387 239 368 244 337 244 318 239Z" fill="url(#kdw-xo-bank)" />
      </Pic>
      <Flakes count={26} />
    </>
  );
}

/* ---- 20 January: red carnations laid on dark stone in falling snow light ---- */
/* An even number of flowers, as is the custom in mourning */
const laid: { at: string; stem: number; bend: number }[] = [
  { at: 'translate(262 112) rotate(-60) scale(1.3)', stem: 190, bend: 10 },
  { at: 'translate(176 146) rotate(-76) scale(1.42)', stem: 196, bend: -9 },
  { at: 'translate(330 140) rotate(-58) scale(1.36)', stem: 150, bend: 9 },
  { at: 'translate(244 168) rotate(-72) scale(1.52)', stem: 180, bend: -8 },
  { at: 'translate(144 206) rotate(-86) scale(1.6)', stem: 200, bend: 7 },
  { at: 'translate(318 206) rotate(-76) scale(1.62)', stem: 150, bend: -7 },
];

/** The top of the snow on the far edge of the stone: low uneven drifts */
const ledge = range(30).map((i) => {
  const x = -220 + i * 30;
  const y = 142 - ((x + 220) / 880) * 12;
  const h = 2.5 + spread(i, 89) * 5.5;
  return `Q${x + 8} ${r1(y - h)} ${x + 30} ${r1(y - 2.5 - spread(i + 1, 89) * 1.5)}`;
}).join('');

export function Yanvar20() {
  return (
    <>
      <Pic>
        <defs>
          <CarnationInk id="kdw-y" />
          <linearGradient id="kdw-y-top" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="560" y2="0">{stops([[0, '#131a29'], [0.35, '#222c43'], [0.72, '#56668c'], [1, '#34415f']])}</linearGradient>
          <linearGradient id="kdw-y-deep" gradientUnits="userSpaceOnUse" x1="0" y1="132" x2="0" y2="236">{stops([[0, '#070b14', 0.75], [0.3, '#070b14', 0.1], [1, '#070b14', 0.25]])}</linearGradient>
          <linearGradient id="kdw-y-snow" gradientUnits="userSpaceOnUse" x1="0" y1="118" x2="0" y2="144">{stops([[0, '#f4f8ff'], [0.55, '#c6d3f0'], [1, '#7d8fb8']])}</linearGradient>
          <linearGradient id="kdw-y-front" gradientUnits="userSpaceOnUse" x1="0" y1="236" x2="0" y2="320">{stops([[0, '#1b243a'], [1, '#05080f']])}</linearGradient>
          <linearGradient id="kdw-y-in" gradientUnits="userSpaceOnUse" x1="-200" y1="0" x2="120" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-y-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-y-in)" /></mask>
          <radialGradient id="kdw-y-orb">{stops([[0, '#e8f0ff', 0.5], [0.7, '#cfdefc', 0.28], [1, '#cfdefc', 0]])}</radialGradient>
          <filter id="kdw-y-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        {/* snow far out of focus, lit from above */}
        {range(26).map((i) => (
          <circle key={i} cx={r1(150 + spread(i, 71) * 390)} cy={r1(-6 + spread(i, 72) * 130)} r={r1(3 + spread(i, 73) ** 2 * 11)} fill="url(#kdw-y-orb)" opacity={r1(0.2 + spread(i, 74) * 0.6)} />
        ))}
        {/* the stone: a polished slab, both its edges catching the light */}
        <g mask="url(#kdw-y-m)">
          <path d="M-220 142 660 130V238H-220Z" fill="url(#kdw-y-top)" />
          <path d="M-220 142 660 130V238H-220Z" fill="url(#kdw-y-deep)" />
          <g fill="#d5e0f8">
            {range(170).map((i) => (
              <circle key={i} cx={r1(-60 + spread(i, 81) * 610)} cy={r1(146 + spread(i, 82) * 88)} r={r1(0.35 + spread(i, 83) * 0.7)} opacity={r1(0.1 + spread(i, 84) * 0.35)} />
            ))}
          </g>
          {/* snow settled along the far edge of the stone and in its corner */}
          <path d={`M-220 143${ledge}L660 133C560 138 480 137 400 139 300 141 200 140 100 143 20 144 -100 144 -220 143Z`} fill="url(#kdw-y-snow)" />
          <path d="M-220 236H660V620H-220Z" fill="url(#kdw-y-front)" />
          <path d="M-220 236H660" stroke="#b4c6ec" strokeOpacity="0.6" strokeWidth="1.5" />
        </g>
        <g filter="url(#kdw-y-soft)" opacity="0.7">
          {laid.map((c, i) => <path key={i} d={`M-26 2C-20 -30 20 -30 26 2L5 20V${c.stem}H-5V20Z`} transform={`translate(5 15) ${c.at}`} fill="#03060c" />)}
        </g>
        {laid.map((c, i) => <Carnation key={i} id="kdw-y" {...c} part="stem" />)}
        <FallenPetal id="kdw-y" x={78} y={236} turn={-70} s={1.15} n={1} />
        <FallenPetal id="kdw-y" x={226} y={246} turn={64} s={1.1} n={2} />
        {laid.map((c, i) => <Carnation key={i} id="kdw-y" {...c} part="flower" />)}
        {/* a little snow already lying on the flowers */}
        <g fill="#f2f6ff">
          {range(54).map((i) => {
            const c = [[250, 105], [164, 141], [318, 134], [229, 161], [126, 203], [300, 200]][i % 6];
            const a = spread(i, 85) * Math.PI * 2;
            const d = 6 + spread(i, 86) * 28;
            return <circle key={i} cx={r1(c[0] + Math.cos(a) * d)} cy={r1(c[1] + Math.sin(a) * d * 0.9 - 4)} r={r1(0.5 + spread(i, 87) ** 2 * 1.3)} opacity={r1(0.45 + spread(i, 88) * 0.5)} />;
          })}
        </g>
      </Pic>
      <Flakes count={24} />
    </>
  );
}

/* ---- 31 March: a row of candles and a bare branch with one bud ---- */
const row = [
  { x: 62, h: 46 }, { x: 106, h: 72 }, { x: 152, h: 54 }, { x: 244, h: 80 }, { x: 294, h: 60 },
  { x: 346, h: 98 }, { x: 398, h: 70 }, { x: 448, h: 86 }, { x: 502, h: 62 },
];

/** The branch is laid out by hand, every limb thinning to its end: [points, width at the start, at the end] */
const limb: [[number, number][], number, number][] = [
  [[[572, 14], [512, 31], [446, 42], [392, 56], [336, 62], [284, 74], [240, 92], [210, 98], [194, 88]], 11, 2.2],
  [[[452, 42], [418, 27], [386, 12], [352, 4], [328, -12]], 5, 1.2],
  [[[498, 34], [474, 52], [452, 64], [440, 86], [424, 98]], 4.6, 0.9],
  [[[344, 62], [322, 50], [304, 34], [284, 26], [264, 8]], 4, 0.8],
  [[[398, 55], [380, 72], [358, 80], [344, 94]], 3.2, 0.7],
  [[[304, 35], [290, 38], [272, 46]], 1.8, 0.6],
  [[[380, 11], [366, 18], [348, 24]], 1.8, 0.6],
  [[[448, 70], [452, 84], [458, 98], [454, 108]], 1.9, 0.6],
  [[[300, 70], [288, 84], [282, 98]], 2, 0.6],
  [[[418, 27], [414, 14], [404, 2]], 2, 0.7],
  [[[256, 85], [246, 104], [232, 112]], 1.8, 0.6],
];
const wood = limb.map(([pts, a, b], i) => taper(pts, a, b, i * 9));

export function Soyqirim() {
  return (
    <Pic>
      <defs>
        <CandleInk id="kdw-s" wax={['#9c6a46', '#ffeccb', '#dba873', '#5f3a29']} />
        <linearGradient id="kdw-s-shelf" gradientUnits="userSpaceOnUse" x1="0" y1="222" x2="0" y2="270">{stops([[0, '#8a5138'], [0.08, '#54302a'], [1, '#1b0e14']])}</linearGradient>
        <linearGradient id="kdw-s-bark" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="120">{stops([[0, '#1a0e12'], [1, '#4b2b26']])}</linearGradient>
        <linearGradient id="kdw-s-in" gradientUnits="userSpaceOnUse" x1="-160" y1="0" x2="90" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
        <linearGradient id="kdw-s-bud" x1="0" y1="1" x2="0.5" y2="0">{stops([[0, '#d9707f'], [0.5, '#f3a9b0'], [1, '#fff1ea']])}</linearGradient>
        <linearGradient id="kdw-s-sepal" x1="0" y1="0" x2="1" y2="1">{stops([[0, '#a9c774'], [1, '#55752f']])}</linearGradient>
        <linearGradient id="kdw-s-mirror">{stops([[0, '#f2c48c', 0], [0.25, '#f2c48c', 0.7], [0.5, '#ffe2b4', 0.9], [0.75, '#f2c48c', 0.6], [1, '#f2c48c', 0]])}</linearGradient>
        <linearGradient id="kdw-s-fade" gradientUnits="userSpaceOnUse" x1="0" y1="228" x2="0" y2="262">{stops([[0, '#fff', 0.42], [1, '#fff', 0]])}</linearGradient>
        <mask id="kdw-s-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-s-in)" /></mask>
        <mask id="kdw-s-r" maskUnits="userSpaceOnUse" x="0" y="220" width="600" height="60"><rect x="0" y="220" width="600" height="60" fill="url(#kdw-s-fade)" /></mask>
      </defs>
      <rect x="-640" y="226" width="1300" height="400" fill="url(#kdw-s-shelf)" mask="url(#kdw-s-m)" />
      {/* the row in the polish of the shelf */}
      <g mask="url(#kdw-s-r)">
        {row.map((c) => (
          <g key={c.x}>
            <ellipse cx={c.x} cy="234" rx="46" ry="13" fill="url(#kdw-s-halo)" />
            <path d={`M${c.x - 9} 229H${c.x + 9}L${c.x + 11} 262H${c.x - 11}Z`} fill="url(#kdw-s-mirror)" />
            <path d={`M${c.x - 9} 229C${c.x - 5} 231.500 ${c.x + 5} 231.500 ${c.x + 9} 229V231.500C${c.x + 5} 234 ${c.x - 5} 234 ${c.x - 9} 231.500Z`} fill="#1b0e14" opacity="0.6" />
          </g>
        ))}
      </g>
      {row.map((c, i) => <Candle key={c.x} id="kdw-s" x={c.x} y={228} h={c.h} w={17} halo={56} n={i} />)}
      {/* the branch: dark bark, its underside lit by the candles */}
      <g transform="translate(-.4 1.2)" fill="#e39a62" opacity="0.62">{wood.map((d) => <path key={d} d={d} />)}</g>
      <g fill="url(#kdw-s-bark)">{wood.map((d) => <path key={d} d={d} />)}</g>
      <g fill="#2b171a">{[[418, 27], [344, 61], [398, 55], [498, 34], [452, 42], [304, 35], [300, 70], [256, 85]].map(([x, y]) => <ellipse key={`${x}`} cx={x} cy={y} rx="3.2" ry="2.3" />)}</g>
      {/* the one bud, turned up to the light */}
      <Glow id="kdw-s-live" x={190} y={72} r={40} color="#ffd9c9" strength={0.42} />
      <g transform="translate(193 90) rotate(-14) scale(.96)">
        <path d="M0 -2C-9 -6 -11 -17 -6.500 -26 -4.500 -30 -2 -33 1 -36 4 -32 7 -28 8 -23 10.500 -14 8 -6 0 -2Z" fill="url(#kdw-s-bud)" />
        <path d="M1 -36C-4 -28 -6 -18 -1 -4 -8 -7 -11 -16 -6.500 -26 -4.500 -30 -2 -33 1 -36Z" fill="#c8606f" opacity="0.5" />
        <path d="M1 -36C6 -27 6 -14 0 -3M-4 -28C-7 -20 -6 -11 -2 -5" fill="none" stroke="#a84a5a" strokeWidth="0.8" opacity="0.65" />
        <path d="M5 -25C7 -20 7 -14 5 -9" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        <path d="M0 2C-7 0 -10 -7 -9 -15 -5 -12 -3 -9 -2 -5 -1 -9 0 -12 2 -15 4 -11 4 -8 3.500 -5 5 -8 7 -11 10 -13 10.500 -6 7 0 0 2Z" fill="url(#kdw-s-sepal)" />
      </g>
    </Pic>
  );
}

/* ---- 27 September: carnations and a low eternal light under a night sky ---- */
/** An eight-pointed star seen lying flat: two squares turned over each other */
const star8 = (r: number, flat: number, k = 0.72) =>
  `M${range(16).map((i) => { const a = (Math.PI / 8) * (i + 1); const q = i % 2 ? r * k : r; return `${r1(Math.sin(a) * q)} ${r1(-Math.cos(a) * q * flat)}`; }).join('L')}Z`;

/** A mountain chain: broken ridges, the slopes that catch the night's light, and snow on the high tops */
function mountains(seed: number, base: number, rise: number, step: number) {
  let n = 0;
  type P = [number, number];
  const rough = (from: P, to: P, parts: number, jag: number) =>
    range(parts).map((i) => {
      const t = (i + 1) / parts;
      const j = i < parts - 1 ? (spread(n++, seed + 9) - 0.5) * jag : 0;
      return [from[0] + (to[0] - from[0]) * t + j * 0.5, from[1] + (to[1] - from[1]) * t + j] as P;
    });
  const line = (pts: P[]) => pts.map(([x, y]) => `L${r1(x)} ${r1(y)}`).join('');
  let d = 'M-700 620';
  let lit = '';
  let snow = '';
  let low: P = [-700, base];
  for (let x = -700 + step, i = 0; x < 600 + step; x += step, i++) {
    const high = 0.42 + spread(i, seed + 1) * 0.58;
    const top: P = [x - step * (0.5 + (spread(i, seed) - 0.5) * 0.4), base - rise * high];
    const next: P = [x + (spread(i, seed + 4) - 0.5) * step * 0.3, base - spread(i, seed + 2) * rise * 0.3];
    const up = rough(low, top, 9, rise * 0.13);
    const down = rough(top, next, 9, rise * 0.13);
    d += `L${r1(low[0])} ${r1(low[1])}${line(up)}${line(down)}`;
    // the spine runs from the top down to the foot; the light falls on the slope to its right (and fades downwards)
    const foot: P = [top[0] - step * 0.08, base + 10];
    lit += `M${r1(top[0])} ${r1(top[1])}${line(down)}L${r1(next[0])} ${r1(base + 10)}L${foot.map(r1).join(' ')}${line(rough(foot, top, 9, rise * 0.17))}`;
    lit += 'Z';
    low = next;
    if (high < 0.7) continue; // the lower tops carry no snow
    // snow down both ridges, ending in tongues
    const [l, r] = [up[up.length - 4], down[3]];
    snow += `M${r1(l[0])} ${r1(l[1])}${line(up.slice(-3))}${line(down.slice(0, 4))}`;
    range(5).forEach((k) => {
      const t = (k + 1) / 6;
      snow += `L${r1(r[0] + (l[0] - r[0]) * t)} ${r1(r[1] + (l[1] - r[1]) * t + (k % 2 ? -rise * 0.1 : rise * (0.06 + spread(k + i * 7, seed + 7) * 0.13)))}`;
    });
    snow += 'Z';
  }
  return { d: `${d}V620Z`, lit, snow };
}
const farRange = mountains(224, 178, 108, 124);
const nearRange = mountains(33, 194, 40, 96);

/* An even number again, laid towards the light from both sides */
const wreath = [
  'translate(206 214) rotate(74) scale(1.06)', 'translate(168 236) rotate(82) scale(1.16)', 'translate(224 246) rotate(72) scale(1.2)',
  'translate(494 212) rotate(-74) scale(1.04)', 'translate(522 238) rotate(-80) scale(1.12)', 'translate(472 246) rotate(-72) scale(1.18)',
];
/** The Milky Way: soft clouds strung along a line, with a few dark ones in its middle */
const river = range(26).map((i) => ({ x: r1(-330 + i * 27), y: r1((spread(i, 61) - 0.5) * 30), rx: r1(46 + spread(i, 62) * 50), ry: r1(12 + spread(i, 63) * 15), o: r1(0.4 + spread(i, 64) * 0.6) }));

export function Anim() {
  return (
    <Pic>
      <defs>
        <CarnationInk id="kdw-a" />
        <linearGradient id="kdw-a-far" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#3c4a86'], [0.3, '#232c5c'], [1, '#141a3c']])}</linearGradient>
        <linearGradient id="kdw-a-lit" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#aab6f2', 0.4], [0.45, '#8f9ce0', 0.2], [0.85, '#8f9ce0', 0]])}</linearGradient>
        <linearGradient id="kdw-a-near" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#1c2350'], [0.3, '#10153a'], [1, '#090c22']])}</linearGradient>
        <linearGradient id="kdw-a-in" gradientUnits="userSpaceOnUse" x1="-380" y1="0" x2="160" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
        <mask id="kdw-a-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-a-in)" /></mask>
        <linearGradient id="kdw-a-ground" gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="280">{stops([[0, '#181d42'], [1, '#05060f']])}</linearGradient>
        <radialGradient id="kdw-a-stone" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="120">{stops([[0, '#ffcf86'], [0.3, '#a9744c'], [0.65, '#4b3b4f'], [1, '#272a4c']])}</radialGradient>
        <linearGradient id="kdw-a-side" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#3a3454'], [1, '#0c0d1f']])}</linearGradient>
        <linearGradient id="kdw-a-bowl">{stops([[0, '#5d3a1c'], [0.3, '#e6b36a'], [0.55, '#a86f35'], [1, '#3b2414']])}</linearGradient>
        <radialGradient id="kdw-a-fire" cx="0.5" cy="0.82" r="0.8">{stops([[0, '#fffbe6'], [0.35, '#ffe28f'], [0.7, '#ffb046'], [1, '#f0832c', 0.75]])}</radialGradient>
        <radialGradient id="kdw-a-rift">{stops([[0, '#0d1238', 0.42], [0.5, '#0d1238', 0.2], [1, '#0d1238', 0]])}</radialGradient>
        <radialGradient id="kdw-a-milk">{stops([[0, '#b9c0ff', 0.26], [0.5, '#a8a6f5', 0.12], [1, '#a8a6f5', 0]])}</radialGradient>
      </defs>
      <g transform="translate(330 58) rotate(-22)">
        <ellipse cx="0" cy="0" rx="430" ry="52" fill="url(#kdw-a-milk)" />
        {river.map((c) => <ellipse key={c.x} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="url(#kdw-a-milk)" opacity={c.o} />)}
        {river.filter((_, i) => i % 3 === 1).map((c) => <ellipse key={c.x} cx={c.x + 20} cy={r1(c.y * 0.4 + 3)} rx={c.rx * 0.7} ry={r1(c.ry * 0.6)} fill="url(#kdw-a-rift)" />)}
        <Stars count={210} salt={19} x={[-260, 320]} y={[-34, 44]} color="#dfe4ff" />
      </g>
      <Stars count={80} salt={11} y={[0, 130]} color="#e9ecff" />
      <g mask="url(#kdw-a-m)">
        <path d={farRange.d} fill="url(#kdw-a-far)" />
        <path d={farRange.lit} fill="url(#kdw-a-lit)" />
        <path d={farRange.snow} fill="#dfe5ff" opacity="0.5" />
        <path d={nearRange.d} fill="url(#kdw-a-near)" />
        <path d={nearRange.d} fill="none" stroke="#7f8dd6" strokeWidth="0.9" opacity="0.3" />
        <path d="M-640 196C-300 186 60 194 300 188 420 186 500 190 660 186V620H-640Z" fill="url(#kdw-a-ground)" />
      </g>
      <Glow id="kdw-a-glow" x={352} y={176} r={210} ry={120} color="#ffb45a" strength={0.62} />
      {/* the plinth: a low eight-pointed star in two steps, the bowl and its light */}
      <g transform="translate(352 219)">
        <ellipse cx="0" cy="12" rx="150" ry="28" fill="#04050f" opacity="0.5" />
        <path d={star8(118, 0.27)} fill="url(#kdw-a-side)" transform="translate(0 10)" />
        <path d={star8(118, 0.27)} fill="url(#kdw-a-stone)" stroke="#e8b982" strokeOpacity="0.6" strokeWidth="0.9" />
        <path d={star8(78, 0.27)} fill="#1a1630" opacity="0.6" transform="translate(0 1)" />
        <path d={star8(76, 0.27)} fill="url(#kdw-a-side)" transform="translate(0 -2)" />
        <path d={star8(76, 0.27)} fill="url(#kdw-a-stone)" stroke="#ffdca6" strokeOpacity="0.75" strokeWidth="0.9" transform="translate(0 -10)" />
      </g>
      <g transform="translate(352 207)">
        <ellipse cx="0" cy="3" rx="24" ry="5" fill="#2a1420" opacity="0.6" />
        <path d="M-13 3C-12 -3 -8 -5 -7 -9H7C8 -5 12 -3 13 3 8 6 -8 6 -13 3Z" fill="url(#kdw-a-bowl)" />
        <path d="M-40 -30C-38 -14 -20 -6 0 -6 20 -6 38 -14 40 -30Z" fill="url(#kdw-a-bowl)" />
        <path d="M-36 -21C-20 -14 20 -14 36 -21" fill="none" stroke="#5d3a1c" strokeOpacity="0.55" strokeWidth="1.2" />
        <ellipse cx="0" cy="-30" rx="40" ry="7.500" fill="#7d4f26" stroke="#f0c98a" strokeWidth="1" />
        <ellipse cx="0" cy="-29.500" rx="34" ry="5.400" fill="#ffd27c" />
      </g>
      <g className="kd-s-w-flame" style={{ transformOrigin: '352px 178px' }}>
        <path d="M352 181C334 181.500 325 173 329 161 332 152 340 148 343 138 345.500 129 348 120 354 110 355.500 122 361 129 366 138 373 149 378 159 373 169 369 177 361 181 352 181Z" fill="url(#kdw-a-fire)" />
        <path d="M335 176C331 170 333 163 338 158 338 165 341 169 345 172ZM369 175C374 168 373 161 368 155 369 163 366 168 361 172Z" fill="#ff9d3c" opacity="0.5" />
        <path d="M352 181C342 181 338 175 341 168 344 161 350 157 352 146 357 156 364 163 362 172 360 178 357 181 352 181Z" fill="#fffdf0" opacity="0.85" />
      </g>
      {wreath.map((at) => <Carnation key={at} id="kdw-a" at={at} stem={104} bend={6} part="stem" />)}
      {wreath.map((at) => <Carnation key={at} id="kdw-a" at={at} stem={104} bend={6} part="flower" />)}
    </Pic>
  );
}
