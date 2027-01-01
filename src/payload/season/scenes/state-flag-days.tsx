/*
 * The days of the flag and the republic: National Flag Day, Independence Day, Restoration of Independence and
 * National Salvation Day. One flag (state-kit), four different places and hours. Drawn in code, no image files.
 */
import { Cloud, Flag, Glow, Layer, line, mix, n1, type P, Pole, range, rnd, rough, sliver, Streaks, vars, Wash } from './state-kit';

/** Short bright dashes on the water under a low sun: they widen towards the viewer and glint in three groups, a sheet each */
function Glitter({ x, from, to, color, seed, n = 108, spread = 1 }: { x: number; from: number; to: number; color: string; seed: number; n?: number; spread?: number }) {
  return (
    <>
      {range(3, (g) => (
        <Layer key={g} move="kd-s-st-glint" style={vars({ '--i': g, fill: color })}>
          {range(Math.round(n / 3), (i) => {
            const k = (i * 3 + g) / n;
            const y = from + (to - from) * Math.pow(k, 1.35);
            const half = (8 + 60 * k) * spread;
            const at = (rnd(seed + i * 3 + g * 41) + rnd(seed + i * 11 + g * 23) - 1) * half * 1.3;
            return <path key={i} d={sliver(x + at, y, (3.5 + 12 * k) * (0.5 + rnd(seed + i * 5 + g)), 0.9 + 1.5 * k)} opacity={n1(0.95 - 0.4 * k)} />;
          })}
        </Layer>
      ))}
    </>
  );
}

/** Gulls far away: two bent wings */
function Gulls({ at, color }: { at: [number, number, number][]; color: string }) {
  return (
    <>
      {at.map(([x, y, s]) => (
        <path key={x} d="M-10-3C-7-6-3-5 0 0 3-5 7-6 10-3 6-4 3-2 0.6 2.4L-0.6 2.4C-3-2-6-4-10-3Z" transform={`translate(${x} ${y}) scale(${s})`} fill={color} />
      ))}
    </>
  );
}

/** National Flag Day, 9 November: the flag alone, as large as the card allows, lit in the evening sky */
export function Bayraq() {
  return (
    <>
      <Layer fade="kd-bq">
        <Wash id="kd-bq-sky" colors={[[0, '#0a1f45'], [0.45, '#173a72'], [0.75, '#5a4f86'], [0.92, '#c97a6a'], [1, '#ffc27a']]} />
        <Glow id="kd-bq-sun" x={540} y={282} r={360} ry={170} color="#ffcf87" peak={0.95} mid={0.45} />
        <Glow id="kd-bq-air" x={535} y={120} r={290} ry={170} color="#9fd4ff" peak={0.5} mid={0.5} />
        {/* banks of evening cloud round the place where the sun went down */}
        <Cloud id="kd-bq-c1" x={700} y={290} w={300} h={130} seed={4} body="#6a4f8c" lit="#ffb7a4" sun={[-0.35, -0.9]} />
        <Cloud id="kd-bq-c2" x={290} y={292} w={330} h={128} seed={9} body="#574a86" lit="#f7a6a2" sun={[0.5, -0.8]} />
        <Cloud id="kd-bq-c3" x={520} y={290} w={560} h={86} seed={21} body="#b0688a" lit="#ffdca0" sun={[0, -1]} n={14} />
        <Cloud id="kd-bq-c4" x={600} y={296} w={460} h={62} seed={36} body="#ec9a80" lit="#fff6d2" sun={[0, -1]} n={13} />
        {range(26, (i) => (
          <circle key={i} cx={n1(300 + rnd(i + 60) * 450)} cy={n1(8 + rnd(i + 90) * 90)} r={n1(0.5 + rnd(i) * 0.9)} fill="#fff" opacity={n1(0.3 + 0.6 * rnd(i + 7))} />
        ))}
      </Layer>
      <Layer live>
        <Pole id="kd-bq" x={333} y={22} to={276} w={7} />
        <Flag id="kd-bq-flag" x={336} y={34} w={390} seconds={6} />
      </Layer>
    </>
  );
}

/**
 * The Maiden Tower of Baku in a 160 x 190 box, seen from the sea side as on photographs: the round drum, in front of its
 * right edge the narrow solid spur that stands a little taller, and the low rounded stump of wall beside it. Ribbed
 * courses above (only near the top on the spur), smooth masonry below. The sun is on the left.
 */
function MaidenTower({ x, y, s }: { x: number; y: number; s: number }) {
  // from below, courses bow upward, more so the higher they are
  const bow = (a: number, b: number, at: number) => `M${n1(a)} ${n1(at)}A${n1((b - a) / 2)} ${n1(1.2 + ((190 - at) / 190) * 4.6)} 0 0 1 ${n1(b)} ${n1(at)}`;
  const parts = [
    { c: 'wall', f: 'url(#kd-mt-wall)', a: 104, b: 156, d: 'M106 190V114C108 107 117 104 128 104 141 104 150 107 152 114L155 190Z', ribs: [0, 0], stone: [108, 190] },
    { c: 'drum', f: 'url(#kd-mt-drum)', a: 2, b: 98, d: 'M2 190C5 132 7 74 8 20A42 6 0 0 1 92 20C93 74 95 132 98 190Z', ribs: [24, 132], stone: [134, 190] },
    { c: 'spur', f: 'url(#kd-mt-spur)', a: 70, b: 115, d: 'M70 190C73 132 75 70 77 13A17 2.6 0 0 1 111 12C112 70 113 132 115 190Z', ribs: [15, 72], stone: [74, 190] },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id="kd-mt-drum" gradientUnits="userSpaceOnUse" x1="2" y1="0" x2="98" y2="0">
          <stop offset="0" stopColor="#ffdca6" />
          <stop offset="0.1" stopColor="#f4b97b" />
          <stop offset="0.38" stopColor="#bd7d59" />
          <stop offset="0.66" stopColor="#74494f" />
          <stop offset="0.8" stopColor="#412b42" />
        </linearGradient>
        <linearGradient id="kd-mt-spur" gradientUnits="userSpaceOnUse" x1="71" y1="0" x2="115" y2="0">
          <stop offset="0.06" stopColor="#f7c187" />
          <stop offset="0.24" stopColor="#d08d62" />
          <stop offset="0.52" stopColor="#855450" />
          <stop offset="1" stopColor="#3b2841" />
        </linearGradient>
        <linearGradient id="kd-mt-wall" gradientUnits="userSpaceOnUse" x1="106" y1="0" x2="155" y2="0">
          <stop offset="0" stopColor="#38263e" />
          <stop offset="0.34" stopColor="#99634f" />
          <stop offset="0.6" stopColor="#704850" />
          <stop offset="1" stopColor="#35243c" />
        </linearGradient>
        <linearGradient id="kd-mt-foot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.5" stopColor="#1b1733" stopOpacity="0" />
          <stop offset="1" stopColor="#1b1733" stopOpacity="0.62" />
        </linearGradient>
      </defs>
      {parts.map(({ c, f, a, b, d, ribs, stone }, part) => (
        <g key={c}>
          <clipPath id={`kd-mt-${c}-c`}>
            <path d={d} />
          </clipPath>
          <path d={d} fill={f} />
          <g clipPath={`url(#kd-mt-${c}-c)`} fill="none">
            {/* ribs: a ledge of light over a line of shade */}
            {range(Math.floor((ribs[1] - ribs[0]) / 5.4), (i) => (
              <g key={i}>
                <path d={bow(a, b, ribs[0] + 2.6 + i * 5.4)} stroke="#2a1b33" strokeOpacity="0.5" strokeWidth="2.2" />
                <path d={bow(a, b, ribs[0] + 0.4 + i * 5.4)} stroke="#ffe3b8" strokeOpacity="0.28" strokeWidth="1" />
              </g>
            ))}
            {/* smooth masonry: thin joints, here and there a lighter or darker stone */}
            {range(Math.floor((stone[1] - stone[0]) / 4.6), (i) => (
              <g key={i}>
                <path d={bow(a, b, stone[0] + 4.6 * i)} stroke="#2a1b33" strokeOpacity="0.26" strokeWidth="0.6" />
                {range(3, (k) => {
                  const at = a + 4 + rnd(i * 7 + k * 31 + part * 90) * (b - a - 14);
                  return <path key={k} d={`M${n1(at)} ${n1(stone[0] + 4.6 * i - 2.2)}h${n1(4 + rnd(i + k * 9) * 5)}`} stroke={(i + k) % 2 ? '#ffe0b0' : '#21162c'} strokeOpacity={(i + k) % 2 ? 0.2 : 0.24} strokeWidth="3.4" />;
                })}
              </g>
            ))}
          </g>
          <path d={d} fill="url(#kd-mt-foot)" />
        </g>
      ))}
      {/* rims and left edges catch the sun */}
      <path d="M2 190C5 132 7 74 8 20A42 6 0 0 1 76.5 16.3" fill="none" stroke="#fff0c9" strokeWidth="1.5" />
      <path d="M77 13A17 2.6 0 0 1 109 11" fill="none" stroke="#ffe2ad" strokeWidth="1.1" />
      <path d="M114 107.5C118 105 123 104 128 104 138 104 146 106 150 110" fill="none" stroke="#d99c6e" strokeWidth="0.9" />
      {/* slit windows, each with a lit sill */}
      {[[40, 42], [56, 66], [32, 88], [50, 116]].map(([wx, wy]) => (
        <g key={wy}>
          <path d={`M${wx} ${wy + 9}V${wy + 2}A2 2.4 0 0 1 ${wx + 4} ${wy + 2}V${wy + 9}Z`} fill="#1a1028" />
          <path d={`M${wx - 0.6} ${wy + 9.4}H${wx + 4.6}`} stroke="#ffe0b0" strokeOpacity="0.6" strokeWidth="0.8" />
        </g>
      ))}
    </g>
  );
}

/** Independence Day, 28 May: sunrise over the bay of Baku, the Maiden Tower and the flag */
export function Musteqillik() {
  const far = rough([[150, 189], [230, 180], [300, 184], [372, 176], [430, 183], [476, 189]], 12, 0.14, 4);
  const shore: P[] = rough([[120, 262], [250, 254], [330, 244], [420, 250], [520, 247], [590, 236], [770, 228]], 5, 0.06, 4);
  return (
    <>
      <Layer fade="kd-mq">
        <Wash id="kd-mq-sky" to={188} colors={[[0, '#1c3f86'], [0.34, '#5a62ac'], [0.6, '#c87a9a'], [0.8, '#ff9e74'], [1, '#ffdf9a']]} />
        <Glow id="kd-mq-halo" x={532} y={180} r={300} ry={190} color="#ffe2a0" peak={0.9} mid={0.4} />
        <Streaks id="kd-mq-st" top="#8a5a9c" lit="#ffe0ac" at={[[640, 26, 120, 6], [470, 15, 90, 4], [576, 70, 74, 5], [700, 92, 90, 5], [545, 118, 88, 4.5], [420, 138, 84, 4.5], [610, 146, 60, 3], [330, 164, 70, 3]]} />
        <circle cx="532" cy="180" r="27" fill="#fff6da" />
        <Wash id="kd-mq-sea" y={188} from={188} to={270} colors={[[0, '#ffc98a'], [0.16, '#d98a8a'], [0.5, '#5b5b98'], [1, '#1b2f66']]} />
        <path d={`M${line(far)}L476 189L150 189Z`} fill="#6a4f86" opacity="0.85" />
        {range(30, (i) => (
          <path key={i} d={sliver(190 + rnd(i + 70) * 420, 192 + i * 1.9, 16 + rnd(i) * 30 + i * 0.5, 0.7 + i * 0.04)} fill={i % 2 ? '#22306c' : '#ffd0a4'} opacity={i % 2 ? 0.34 : 0.3} />
        ))}
      </Layer>
      <Glitter x={532} from={190} to={246} color="#fff3cf" seed={3} />
      <Layer fade="kd-mq-s">
        <path d={`M${line(shore)}L770 275L120 275Z`} fill="#1c1b3e" />
      </Layer>
      <Layer>
        <MaidenTower x={583} y={34} s={1.13} />
        {/* the old quay: a low wall with merlons in front of the tower */}
        <path d={`M560 275V247${range(13, (i) => `H${566 + i * 16}V241H${574 + i * 16}V247`).join('')}H775V275Z`} fill="#15152f" />
        <path d={range(13, (i) => `M${566 + i * 16} 241.4H${574 + i * 16}`).join('')} stroke="#ffbf85" strokeWidth="1" opacity="0.7" />
        <Gulls at={[[528, 52, 0.8], [552, 70, 0.6], [520, 82, 0.5]]} color="#3a3468" />
      </Layer>
      <Layer live>
        <Pole id="kd-mq" x={337} y={22} to={252} w={4} />
        <Flag id="kd-mq-flag" x={339} y={29} w={156} seconds={5} />
      </Layer>
    </>
  );
}

/** A leaf of the eastern plane tree, 48 x 42, its stalk at 0 0 */
function PlaneLeaf({ x, y, s, turn, fill, vein }: { x: number; y: number; s: number; turn: number; fill: string; vein: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M0 9V0" stroke={vein} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M0 0C-4-3-9-3-14-1L-15-4-22-6-18.5-9-25-18-18-17.5-18.5-22-10.5-18.5-9.5-27-6.5-25.5 0-40 6.5-25.5 9.5-27 10.5-18.5 18.5-22 18-17.5 25-18 18.5-9 22-6 15-4 14-1C9-3 4-3 0 0Z" fill={fill} />
      <path d="M0 0V-34M0-2-20-15M0-2 20-15M0-1-15-4.5M0-1 15-4.5M0-14-6-22M0-14 6-22M-9-8-10-15M9-8 10-15" fill="none" stroke={vein} strokeWidth="0.8" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

/** One of Baku's three Flame Towers, 40 x 120: a curved glass flame, floors as fine lines */
function FlameTower({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-18 120C-27 84-19 36 9 0 14 30 24 66 19 120Z" fill="url(#kd-br-glass)" />
      <path d="M9 0C14 30 24 66 19 120H4C9 78 10 36 9 0Z" fill="#3b1f3d" opacity="0.55" />
      <g clipPath="url(#kd-br-flame)">
        {range(23, (i) => (
          <path key={i} d={`M-26 ${9 + i * 5}Q0 ${6 + i * 5} 26 ${10 + i * 5}`} fill="none" stroke="#4a2240" strokeOpacity="0.4" strokeWidth="0.9" />
        ))}
      </g>
      <path d="M-18 120C-27 84-19 36 9 0" fill="none" stroke="#ffeab8" strokeWidth="1.3" />
    </g>
  );
}

/** A row of houses: blocks of fixed "random" heights with lit windows */
function Houses({ from, to, base, low, high, seed, fill, lights }: { from: number; to: number; base: number; low: number; high: number; seed: number; fill: string; lights: string }) {
  const blocks: { x: number; w: number; h: number }[] = [];
  for (let x = from, i = 0; x < to; i++) {
    const w = 9 + rnd(seed + i) * 15;
    blocks.push({ x, w, h: low + rnd(seed + i * 3 + 1) * (high - low) });
    x += w - 0.3;
  }
  return (
    <g>
      <path d={`M${from} ${base}${blocks.map((b, i) => `V${n1(base - b.h)}${i % 4 === 1 ? `h${n1(b.w * 0.3)}v-3h${n1(b.w * 0.4)}v3` : ''}H${n1(b.x + b.w)}`).join('')}V${base}Z`} fill={fill} />
      {blocks.flatMap((b, i) =>
        range(Math.floor(b.h / 6), (r) =>
          range(Math.floor((b.w - 3) / 4), (c) =>
            rnd(seed + i * 41 + r * 7 + c * 3) > 0.62 ? <rect key={`${i}-${r}-${c}`} x={n1(b.x + 2.2 + c * 4)} y={n1(base - b.h + 3 + r * 6)} width="1.7" height="2.4" fill={lights} opacity={n1(0.5 + 0.5 * rnd(i + r + c))} /> : null,
          ),
        ),
      )}
    </g>
  );
}

const LEAVES: [number, number, number, number, number][] = [
  // x, y, size, turn, colour
  [756, 74, 1.15, 196, 0], [722, 62, 1, 168, 1], [690, 50, 0.95, 205, 2], [738, 34, 1.25, 150, 3], [704, 22, 1.05, 224, 0], [660, 34, 0.85, 176, 1], [672, 8, 0.9, 246, 3], [634, 16, 0.72, 200, 2], [748, 4, 1.2, 215, 1],
];
const AUTUMN = [['#e2691f', '#8f2f12'], ['#f6a72c', '#a8540f'], ['#c63d1e', '#6f1a14'], ['#ffc650', '#b3670f']];

/** Restoration of Independence Day, 18 October: golden hour, the flag goes up over Baku, plane leaves turn */
export function Berpa() {
  const hill = rough([[100, 268], [360, 250], [470, 240], [560, 226], [650, 214], [770, 220]], 8, 0.07, 4);
  return (
    <>
      <Layer fade="kd-br">
        <Wash id="kd-br-sky" to={270} colors={[[0, '#4a2a58'], [0.3, '#a8485a'], [0.55, '#ee8a4a'], [0.78, '#ffc96b'], [1, '#ffe6a6']]} />
        <Glow id="kd-br-sun" x={576} y={196} r={270} ry={200} color="#fff0b8" peak={1} mid={0.5} />
        <Cloud id="kd-br-c1" x={486} y={186} w={300} h={44} seed={31} body="#e08a62" lit="#fff0c2" sun={[0.1, 0.9]} opacity={0.75} />
        <Cloud id="kd-br-c2" x={690} y={128} w={220} h={46} seed={44} body="#b9525e" lit="#ffce86" sun={[-0.1, 0.9]} opacity={0.85} />
        <Houses from={110} to={770} base={240} low={10} high={34} seed={60} fill="#a4544f" lights="#ffe7a8" />
      </Layer>
      <Layer>
        <defs>
          <linearGradient id="kd-br-glass" x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0" stopColor="#ffd684" />
            <stop offset="0.45" stopColor="#d9704c" />
            <stop offset="1" stopColor="#5a2b4c" />
          </linearGradient>
          <clipPath id="kd-br-flame">
            <path d="M-18 120C-27 84-19 36 9 0 14 30 24 66 19 120Z" />
          </clipPath>
        </defs>
        {/* the television tower */}
        <path d="M588 232 590.2 150H593.8L596 232ZM587.4 150C587.4 144 596.6 144 596.6 150L594.6 156H589.4ZM591.2 145V122H592.8V145ZM591.7 122V104H592.3V122Z" fill="#6b3348" />
        <FlameTower x={646} y={118} s={0.86} />
        <FlameTower x={714} y={122} s={0.84} flip />
        <FlameTower x={681} y={98} s={1.04} flip />
      </Layer>
      <Layer fade="kd-br-f">
        <path d={`M${line(hill)}L770 275L100 275Z`} fill="#5b2a45" />
        <Houses from={104} to={770} base={270} low={14} high={38} seed={7} fill="#3c1d3a" lights="#ffcf70" />
      </Layer>
      <Layer live>
        <Pole id="kd-br" x={335} y={18} to={276} w={5} />
        <g className="kd-s-st-raise">
          <Flag id="kd-br-flag" x={337.5} y={27} w={232} seconds={5.5} />
        </g>
      </Layer>
      <Layer>
        {/* a branch of the plane tree leans into the picture */}
        <path d="M770 52C742 46 716 30 690 26 668 22 650 20 628 10M726 38C716 48 712 52 706 58M700 28C692 20 688 14 684 2" fill="none" stroke="#3a1d22" strokeWidth="3.2" strokeLinecap="round" />
        {LEAVES.map(([x, y, s, turn, c]) => (
          <PlaneLeaf key={`${x}-${y}`} x={x} y={y} s={s} turn={turn} fill={AUTUMN[c][0]} vein={AUTUMN[c][1]} />
        ))}
      </Layer>
      {/* loose leaves fall to the left, but never as far as the flag */}
      {[[664, 78, 0.5, 0], [694, 56, 0.42, 1], [732, 96, 0.5, 3]].map(([x, y, s, c], i) => (
        <Layer key={x} move="kd-s-st-leaf" style={vars({ '--i': i })}>
          <PlaneLeaf x={x} y={y} s={s} turn={40 + i * 95} fill={AUTUMN[c][0]} vein={AUTUMN[c][1]} />
        </Layer>
      ))}
    </>
  );
}

/** A long swell: the crest line of one row of waves, closed down to the foot of the sheet */
const swell = (y: number, a: number, len: number, seed: number) => {
  const pts = range(58, (i): P => [i * 14 - 20, y - a * (Math.sin((i * 14) / len + seed) + 0.45 * Math.sin((i * 14) / (len * 0.43) + seed * 2.3))]);
  return `M${line(pts)}`;
};

/** National Salvation Day, 15 June: the clouds part, light falls on the Caspian and on the flag */
export function Qurtulus() {
  const cliff = rough([[546, 280], [556, 252], [570, 240], [577, 222], [596, 213], [640, 210], [692, 203], [730, 196], [772, 188]], 15, 0.2, 3);
  const top = (x: number) => {
    const i = Math.max(1, cliff.findIndex((p) => p[0] >= x));
    const [[ax, ay], [bx, by]] = [cliff[i - 1], cliff[i]];
    return ay + ((by - ay) * (x - ax)) / (bx - ax || 1);
  };
  // broken stone: uneven blocks in beds that dip to the right, lighter towards the light; a little noise wears them
  const blocks = range(9, (r) => {
    const out: { d: string; tone: number; lit: string }[] = [];
    for (let x = 536 + rnd(r * 17) * 14, i = 0; x < 772; i++) {
      const k = r * 40 + i;
      const w = 9 + 34 * rnd(k + 3) * rnd(k + 11);
      const y = (at: number, n: number): P => [at + (rnd(k * 5 + n) - 0.5) * 7, top(Math.max(560, at)) + r * 9 + (at - 560) * 0.05 + (rnd(k * 5 + n + 2) - 0.5) * 6];
      const [a, b, m] = [y(x, 1), y(x + w, 2), y(x + w * 0.5, 3)];
      const low = 14 + 6 * rnd(k + 21);
      out.push({ d: `M${line([a, m, b, [b[0] + 2, b[1] + low], [a[0] - 1, a[1] + low]])}Z`, tone: Math.min(1, Math.max(0, (x - 556) / 200 + r * 0.06 + (rnd(k + 9) - 0.5) * 0.5)), lit: `M${line([a, m, b])}` });
      x += w;
    }
    return out;
  }).flat();
  return (
    <>
      <Layer fade="kd-qt">
        <Wash id="kd-qt-sky" to={184} colors={[[0, '#14324a'], [0.4, '#2b6074'], [0.75, '#7fb6ae'], [1, '#ffe9b0']]} />
        <Glow id="kd-qt-gap" x={468} y={40} r={210} ry={120} color="#fff3c4" peak={1} mid={0.55} />
        <Cloud id="kd-qt-c0" x={672} y={184} w={300} h={56} seed={73} body="#6d9f9c" lit="#fff3c8" sun={[-0.7, -0.7]} opacity={0.75} />
        <Wash id="kd-qt-sea" y={184} from={184} to={270} colors={[[0, '#bcd8b4'], [0.14, '#4f9a96'], [0.5, '#1b5b6e'], [1, '#0b2c44']]} />
        <Glow id="kd-qt-pool" x={468} y={204} r={170} ry={34} color="#fff6cf" peak={0.95} mid={0.45} />
      </Layer>
      {range(3, (g) => (
        <Layer key={g} move="kd-s-st-ray" style={vars({ '--i': g })}>
          <linearGradient id={`kd-qt-ray${g}`} gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="212">
            <stop offset="0" stopColor="#fff6d0" stopOpacity="0.62" />
            <stop offset="0.7" stopColor="#fff0bd" stopOpacity="0.3" />
            <stop offset="1" stopColor="#fff0bd" stopOpacity="0" />
          </linearGradient>
          <filter id={`kd-qt-soft${g}`} filterUnits="userSpaceOnUse" x="300" y="0" width="470" height="230">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
          <g filter={`url(#kd-qt-soft${g})`}>
            {[[330, 372], [392, 430], [446, 506], [520, 548], [566, 622], [640, 668], [690, 748]].map(([a, b], i) =>
              i % 3 === g ? <path key={a} d={`M${466 + (i - 3) * 9} 14h4L${b} 212H${a}Z`} fill={`url(#kd-qt-ray${g})`} /> : null,
            )}
          </g>
        </Layer>
      ))}
      <Layer fade="kd-qt-w" move="kd-s-st-sway">
        {range(7, (i) => {
          const y = 192 + i * i * 1.5 + i * 2;
          return (
            <g key={i}>
              <path d={`${swell(y, 0.8 + i * 0.65, 24 + i * 13, i * 1.7)}L790 280L-20 280Z`} fill="url(#kd-qt-sea)" opacity="0.5" />
              <path d={swell(y, 0.8 + i * 0.65, 24 + i * 13, i * 1.7)} fill="none" stroke="#f4ffe6" strokeOpacity={0.5 - i * 0.045} strokeWidth={0.7 + i * 0.16} />
            </g>
          );
        })}
      </Layer>
      <Glitter x={468} from={188} to={252} color="#fffbe2" seed={17} spread={1.5} />
      {/* a small sailing boat heads into the light */}
      <Layer move="kd-s-st-boat">
        <path d="M396 196C402 202 424 202 431 195.5L427 195H398Z" fill="#123246" />
        <path d="M412 195V160L429 192Z" fill="#fffdf0" />
        <path d="M410.6 194V164L399 192Z" fill="#d8e9e2" />
        <path d="M398 203C408 206 422 206 431 203" stroke="#0e3348" strokeOpacity="0.5" strokeWidth="1.6" fill="none" />
      </Layer>
      <Layer fade="kd-qt-c">
        <Cloud id="kd-qt-c2" x={262} y={-16} w={350} h={112} seed={92} body="#1b3f56" lit="#ffeebd" sun={[0.85, 0.5]} n={12} hang />
        <Cloud id="kd-qt-c1" x={690} y={-16} w={360} h={98} seed={80} body="#21495f" lit="#fff1c8" sun={[-0.85, 0.5]} n={12} hang />
      </Layer>
      <Layer>
        <linearGradient id="kd-qt-under" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#0c2230" stopOpacity="0" />
          <stop offset="1" stopColor="#0c2230" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id="kd-qt-rock">
          <path d={`M${line(cliff)}V285H546Z`} />
        </clipPath>
        <filter id="kd-qt-worn" filterUnits="userSpaceOnUse" x="530" y="170" width="250" height="120">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="4" seed="8" />
          <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <path d={`M${line(cliff)}V285H546Z`} fill="#1f3c49" />
        <g clipPath="url(#kd-qt-rock)">
          <g filter="url(#kd-qt-worn)">
            {blocks.map(({ d, tone, lit }, i) => (
              <g key={i}>
                <path d={d} fill={mix('#b9aa7f', '#1b3a48', Math.pow(tone, 0.55))} />
                <path d={lit} fill="none" stroke="#fff0c0" strokeOpacity={(0.75 - tone * 0.55).toFixed(2)} strokeWidth="0.9" />
                <path d={d} fill="url(#kd-qt-under)" />
              </g>
            ))}
          </g>
        </g>
        <path d={`M${line(cliff)}`} fill="none" stroke="#fff0c0" strokeOpacity="0.85" strokeWidth="1.4" strokeLinejoin="round" />
        {/* dry grass on the edge */}
        {range(26, (i) => {
          const x = 612 + i * 6.1 + rnd(i) * 4;
          return <path key={i} d={`M${n1(x)} ${n1(top(x) + 1)}q${n1(-1 - rnd(i + 3) * 2)} -4 ${n1(-3 - rnd(i + 8) * 3)} ${n1(-5 - rnd(i + 5) * 4)}M${n1(x)} ${n1(top(x) + 1)}q0.5 -4 ${n1(rnd(i + 6) * 3)} ${n1(-5 - rnd(i + 2) * 5)}`} fill="none" stroke={i % 3 ? '#8d8a5a' : '#e9d79a'} strokeWidth="0.9" strokeLinecap="round" />;
        })}
        {/* the sea breaks at the foot */}
        <path d="M500 268C526 259 552 255 580 257 612 259 640 266 668 272V285H500Z" fill="#134a5e" />
        <Cloud id="kd-qt-surf" x={580} y={274} w={170} h={26} seed={41} body="#b9dcd6" lit="#ffffff" sun={[-0.5, -0.8]} n={14} rag={0.4} />
        {range(16, (i) => (
          <circle key={i} cx={n1(538 + rnd(i + 20) * 56)} cy={n1(226 + rnd(i + 40) * 26)} r={n1(0.5 + rnd(i) * 1.1)} fill="#fff" opacity={n1(0.35 + 0.5 * rnd(i + 6))} />
        ))}
      </Layer>
      <Layer live>
        <Pole id="kd-qt" x={604} y={44} to={214} w={3.8} />
        <Flag id="kd-qt-flag" x={606} y={50.5} w={144} seconds={4.4} />
      </Layer>
    </>
  );
}
