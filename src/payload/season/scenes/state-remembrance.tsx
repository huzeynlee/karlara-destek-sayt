/*
 * Days of victory and of the army: 9 May, 8 November and 26 June. Peace first: doves, flowers, mountains, light in
 * the sky. No weapons, no flames, no people. Drawn in code, no image files.
 */
import { Cloud, FLAG, Glow, Layer, line, mix, n1, type P, Range, range, rnd, rough, vars, Wash } from './state-kit';

const rad = (deg: number) => (deg * Math.PI) / 180;

/* ---------- salute ---------- */

/**
 * One burst of a salute: three rings of thin trails that grow brighter outward, bend under their own weight and
 * break into sparks. It opens, glows and fades (season-state.scss); at rest it is fully open.
 */
function Burst({ id, x, y, r, color, core, seed, i, n = 22 }: { id: string; x: number; y: number; r: number; color: string; core: string; seed: number; i: number; n?: number }) {
  const rings = [[1, 0.36], [0.72, 0.28], [0.44, 0.16]].map(([size, from], ring) =>
    range(ring === 2 ? Math.round(n * 0.7) : n, (k) => {
      const count = ring === 2 ? Math.round(n * 0.7) : n;
      const a = ((k + ring * 0.5) / count) * Math.PI * 2 + (rnd(seed + k + ring * 40) - 0.5) * 0.16;
      const len = r * size * (0.86 + 0.24 * rnd(seed + k * 3 + ring * 17));
      const [dx, dy] = [Math.cos(a), Math.sin(a)];
      const at = (t: number): P => [dx * len * t, dy * len * t + len * 0.2 * t * t];
      const [s, m, e, far] = [at(from), at((from + 1) / 2), at(1), at(1.13)];
      // a sliver: pointed at the inner end, widest near the tip
      const w = 0.75 - ring * 0.12;
      return { d: `M${line([s])}Q${n1(m[0] - dy * w)} ${n1(m[1] + dx * w)} ${n1(e[0] - dy * w)} ${n1(e[1] + dx * w)}L${n1(e[0] + dy * w)} ${n1(e[1] - dx * w)}Q${n1(m[0] + dy * w)} ${n1(m[1] - dx * w)} ${line([s])}Z`, e, far };
    }),
  );
  const dot = (p: P) => `M${n1(p[0])} ${n1(p[1])}h0`;
  return (
    <Layer move="kd-s-st-burst" style={vars({ '--i': i, transformOrigin: `${n1(x / 7.6)}% ${n1(y / 2.7)}%` })}>
      <radialGradient id={id} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r}>
        <stop offset="0.1" stopColor={color} stopOpacity="0" />
        <stop offset="0.5" stopColor={color} />
        <stop offset="1" stopColor={core} />
      </radialGradient>
      <radialGradient id={`${id}-h`}>
        <stop offset="0" stopColor={core} stopOpacity="0.95" />
        <stop offset="0.05" stopColor={core} stopOpacity="0.5" />
        <stop offset="0.14" stopColor={color} stopOpacity="0.26" />
        <stop offset="0.5" stopColor={color} stopOpacity="0.12" />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </radialGradient>
      <g transform={`translate(${x} ${y})`}>
        <circle r={r * 1.35} fill={`url(#${id}-h)`} />
        <path d={rings.flat().map((t) => t.d).join('')} fill={`url(#${id})`} />
        <path d={rings[0].map((t) => dot(t.e)).join('')} stroke={core} strokeWidth="2.4" strokeLinecap="round" />
        <path d={[...rings[1], ...rings[2]].map((t) => dot(t.e)).join('')} stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        <path d={rings[0].map((t) => dot(t.far)).join('')} stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
      </g>
    </Layer>
  );
}

/* ---------- dove ---------- */

/** One flight feather from 0 0 along the x axis */
const feather = (len: number, w: number) => `M0 ${-w * 0.35}C${len * 0.35} ${-w * 0.75} ${len * 0.8} ${-w * 0.62} ${len} ${w * 0.1}C${len * 0.86} ${w * 0.6} ${len * 0.4} ${w * 0.62} 0 ${w * 0.35}Z`;

/** A fan of feathers from a to b (degrees), pivoting along a line from p to q */
function Fan({ n, p, q, a, b, len, w, fill, edge }: { n: number; p: P; q: P; a: number; b: number; len: (t: number) => number; w: number; fill: string; edge: string }) {
  return (
    <>
      {range(n, (i) => {
        const t = i / (n - 1);
        return <path key={i} d={feather(len(t), w)} transform={`translate(${n1(p[0] + (q[0] - p[0]) * t)} ${n1(p[1] + (q[1] - p[1]) * t)}) rotate(${n1(a + (b - a) * t)})`} fill={fill} stroke={edge} strokeWidth="0.55" />;
      })}
    </>
  );
}

/**
 * A white dove in flight, facing left, in a box of about 200 x 170 around its breast: the far wing, the fanned
 * tail, the body, and the near wing in three rows of feathers. `sprig` puts an olive sprig in its beak.
 */
function Dove({ id, x, y, s, turn = 0, sprig = false }: { id: string; x: number; y: number; s: number; turn?: number; sprig?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-w`}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f3f1fb" />
          <stop offset="1" stopColor="#c9c8e6" />
        </linearGradient>
        <linearGradient id={`${id}-f`}>
          <stop offset="0" stopColor="#c3c0e0" />
          <stop offset="1" stopColor="#8f8dbd" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0.2" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f1eefa" />
          <stop offset="1" stopColor="#a9a4cf" />
        </linearGradient>
      </defs>
      {/* far wing */}
      <Fan n={9} p={[-16, -14]} q={[4, -10]} a={-128} b={-62} len={(t) => 74 - 22 * t} w={13} fill={`url(#${id}-f)`} edge="#7d7bb0" />
      {/* tail */}
      <Fan n={7} p={[46, 8]} q={[46, 16]} a={-8} b={38} len={(t) => 48 - 10 * Math.abs(t - 0.5)} w={13} fill={`url(#${id}-w)`} edge="#b6b4da" />
      {/* body, neck and head */}
      <path d="M-58-15C-55-23-44-26-36-21-29-17-24-12-14-13 8-16 34-6 54 10 46 20 22 29 2 28-20 27-33 15-38 2-41-5-48-7-54-8Z" fill={`url(#${id}-b)`} />
      <path d="M-57-15.5-68-11.5C-66-9.5-60-8.6-54.5-8.5Z" fill="#e9a94a" />
      <circle cx="-48.5" cy="-16" r="2" fill="#2a2247" />
      <circle cx="-49.1" cy="-16.6" r="0.6" fill="#fff" />
      {/* near wing: long outer feathers, the arm's feathers, then two rows of coverts */}
      <Fan n={10} p={[-22, -36]} q={[2, -26]} a={-112} b={-34} len={(t) => 92 - 18 * t} w={15} fill={`url(#${id}-w)`} edge="#b3b1da" />
      <Fan n={8} p={[-4, -28]} q={[24, 0]} a={-44} b={6} len={(t) => 68 - 14 * t} w={15} fill={`url(#${id}-w)`} edge="#b9b7dd" />
      <Fan n={12} p={[-23, -32]} q={[20, 2]} a={-98} b={-4} len={(t) => 42 - 6 * t} w={13} fill="#fbfaff" edge="#c6c4e4" />
      <Fan n={10} p={[-23, -24]} q={[12, 4]} a={-92} b={-8} len={() => 24} w={11} fill="#ffffff" edge="#d2d0ea" />
      <path d="M-30-8C-32-22-29-34-21-38-12-40-4-32 4-22 12-12 20-2 22 6 8 12-20 8-30-8Z" fill="#fff" />
      {sprig && (
        <g>
          <path d="M-66-10C-76-4-84 6-88 20" fill="none" stroke="#5f7d3a" strokeWidth="1.8" strokeLinecap="round" />
          {[[-72, -6, 150], [-74, -3, 60], [-79, 3, 165], [-81, 6, 70], [-85, 12, 170], [-86, 15, 75], [-88, 20, 110]].map(([lx, ly, a]) => (
            <path key={ly} d="M0 0C4-4.5 11-4.5 15 0 11 3.5 4 3.5 0 0Z" transform={`translate(${lx} ${ly}) rotate(${a})`} fill={a > 100 ? '#8fb25a' : '#6d9144'} />
          ))}
        </g>
      )}
    </g>
  );
}

/** A dove farther off, both wings up, facing left, about 100 x 90 around its breast */
function FarDove({ id, x, y, s, turn = 0 }: { id: string; x: number; y: number; s: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <linearGradient id={`${id}-w`} x1="0" y1="1" x2="0.5" y2="0">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#dcd9f2" />
      </linearGradient>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0.3" stopColor="#ffffff" />
        <stop offset="1" stopColor="#a9a4cf" />
      </linearGradient>
      <path d="M-15-3C-27-16-37-36-43-64-36-62-31-57-29-51-25-51-21-47-19-41-15-41-11-37-9-31-5-30-1-25 0-19L8-3Z" fill="#a9a6d0" />
      <path d="M-29-51-17-20M-19-41-9-17M-9-31-2-13" fill="none" stroke="#8583b6" strokeWidth="0.9" />
      <Fan n={5} p={[24, 5]} q={[24, 9]} a={-6} b={34} len={(t) => 33 - 7 * Math.abs(t - 0.5)} w={9} fill="#f4f2fc" edge="#b6b4da" />
      <path d="M-46-5C-43-11-36-13-31-10-26-7-20-8-12-9 4-10 18-3 29 6 20 14 6 18-8 16-22 14-30 7-34 0-38 1-42 0-44-1Z" fill={`url(#${id}-b)`} />
      <path d="M-45.5-5.5-53-3-44-1.2Z" fill="#e9a94a" />
      <circle cx="-39" cy="-6" r="1.5" fill="#2a2247" />
      <path d="M-13 3C-13-22 4-47 37-74 38-67 36-61 33-56 38-56 38-49 34-45 39-44 38-37 33-34 37-32 35-26 30-23 33-20 30-14 24-11 21-2 8 6-4 7-9 7-12 6-13 3Z" fill={`url(#${id}-w)`} />
      <path d="M33-56 13-26M34-45 15-20M33-34 16-14M30-23 15-8M24-11 12-3" fill="none" stroke="#b9b6dc" strokeWidth="1" strokeLinecap="round" />
      <path d="M-11 0C-8-18 2-32 13-42" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/* ---------- carnation ---------- */

/** One petal: a fan that opens upward from 0 0, its outer edge cut into teeth */
function petal(r: number, half: number, seed: number) {
  const teeth = 7;
  const edge = range(teeth * 2 + 1, (i): P => {
    const a = rad(-90 - half + (i / (teeth * 2)) * half * 2);
    const k = r * (i % 2 ? 0.9 + 0.05 * rnd(seed + i) : 1 + 0.06 * rnd(seed + i * 3)) * (1 - 0.12 * Math.pow(Math.abs(i / teeth - 1), 2));
    return [Math.cos(a) * k, Math.sin(a) * k];
  });
  return `M0 0C${n1(edge[0][0] * 0.2)} ${n1(edge[0][1] * 0.6)} ${n1(edge[0][0] * 0.8)} ${n1(edge[0][1] * 0.8)} ${line(edge)}C${n1(edge[14][0] * 0.8)} ${n1(edge[14][1] * 0.8)} ${n1(edge[14][0] * 0.2)} ${n1(edge[14][1] * 0.6)} 0 0Z`;
}

/** A red carnation seen from the side: ruffled petals in four rows over a green calyx; the stem goes to `foot` */
function Carnation({ x, y, s, turn, foot, seed }: { x: number; y: number; s: number; turn: number; foot: P; seed: number }) {
  const rows: { n: number; spread: number; r: number; fill: string; lift: number }[] = [
    { n: 6, spread: 74, r: 31, fill: 'url(#kd-cn-1)', lift: 0 },
    { n: 6, spread: 60, r: 29, fill: 'url(#kd-cn-2)', lift: -2 },
    { n: 5, spread: 44, r: 25, fill: 'url(#kd-cn-1)', lift: -5 },
    { n: 4, spread: 27, r: 20, fill: 'url(#kd-cn-3)', lift: -9 },
  ];
  const [dx, dy] = [foot[0] - x, foot[1] - y];
  return (
    <g>
      <path d={`M${x} ${y}C${n1(x + dx * 0.15 - Math.sin(rad(turn)) * 20)} ${n1(y + dy * 0.4)} ${n1(x + dx * 0.7)} ${n1(y + dy * 0.7)} ${foot[0]} ${foot[1]}`} fill="none" stroke="#33603f" strokeWidth={3 * s} strokeLinecap="round" />
      <path d={`M${n1(x + dx * 0.34)} ${n1(y + dy * 0.5)}q${-16 * s} ${-4 * s} ${-25 * s} ${-25 * s}q${18 * s} ${7 * s} ${25 * s} ${25 * s}q${9 * s} ${-16 * s} ${24 * s} ${-19 * s}q${-7 * s} ${17 * s} ${-24 * s} ${19 * s}Z`} fill="#4f8657" />
      <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
        {rows.map((row, k) => (
          <g key={k} transform={`translate(0 ${row.lift})`}>
            {range(row.n, (i) => {
              // the outer petals of a row first, so the middle ones lie over them
              const o = i % 2 ? row.n - 1 - (i - 1) / 2 : i / 2;
              const a = -row.spread + (o / (row.n - 1)) * row.spread * 2 + (rnd(seed + k * 9 + o) - 0.5) * 10;
              return <path key={i} d={petal(row.r, 23, seed + k * 17 + o * 5)} transform={`rotate(${n1(a)})`} fill={row.fill} stroke="#7c0a1c" strokeOpacity="0.55" strokeWidth="0.7" />;
            })}
          </g>
        ))}
        <path d="M-7 0C-8-8 8-8 7 0L4.5 15C3 19-3 19-4.5 15Z" fill="#5f9a62" />
        <path d="M-7 0C-8-8 8-8 7 0L5-4 3 1 0-5-3 1-5-4Z" fill="#86bd80" />
        <path d="M2 0 1.5 16" stroke="#3c6d45" strokeWidth="1" />
      </g>
    </g>
  );
}

function CarnationColours() {
  return (
    <defs>
      {[['1', '#8d0c22', '#d81e37', '#ff5a63'], ['2', '#a30f27', '#e8283f', '#ff7a7a'], ['3', '#b8142d', '#f33f50', '#ff9a94']].map(([k, a, b, c]) => (
        <radialGradient key={k} id={`kd-cn-${k}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="33">
          <stop offset="0.2" stopColor={a} />
          <stop offset="0.72" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </radialGradient>
      ))}
    </defs>
  );
}

/** Day of Victory over Fascism, 9 May: white doves over a quiet evening, a soft salute, six red carnations */
export function May9() {
  return (
    <>
      <Layer fade="kd-m9">
        <Wash id="kd-m9-sky" to={270} colors={[[0, '#1b1f52'], [0.35, '#46397f'], [0.62, '#a05a8e'], [0.82, '#ee9486'], [1, '#ffd3a1']]} />
        <Glow id="kd-m9-low" x={500} y={262} r={320} ry={110} color="#ffdcae" peak={0.8} mid={0.4} />
        {range(22, (i) => (
          <circle key={i} cx={n1(290 + rnd(i + 60) * 460)} cy={n1(6 + rnd(i + 90) * 84)} r={n1(0.5 + rnd(i) * 0.8)} fill="#fff" opacity={n1(0.3 + 0.6 * rnd(i + 7))} />
        ))}
        <path d={`M${line(rough([[100, 252], [220, 238], [330, 246], [450, 232], [560, 242], [680, 226], [770, 234]], 33, 0.09, 4))}L770 275L100 275Z`} fill="#6b3f79" opacity="0.75" />
        <path d={`M${line(rough([[100, 264], [260, 256], [390, 260], [520, 250], [660, 254], [770, 246]], 52, 0.07, 4))}L770 275L100 275Z`} fill="#3a2358" />
      </Layer>
      <Burst id="kd-m9-b1" x={388} y={72} r={56} color="#ffc98a" core="#fff3cf" seed={2} i={0} />
      <Burst id="kd-m9-b2" x={700} y={66} r={50} color="#ff9fb4" core="#ffe9ec" seed={9} i={1} />
      <Burst id="kd-m9-b3" x={560} y={34} r={34} color="#b9c9ff" core="#f3f6ff" seed={15} i={2} n={22} />
      <Layer move="kd-s-st-glide">
        <FarDove id="kd-m9-d2" x={648} y={112} s={0.62} turn={-6} />
        <FarDove id="kd-m9-d3" x={352} y={172} s={0.46} turn={5} />
      </Layer>
      <Layer move="kd-s-st-glide kd-s-st-glide--near">
        <Dove id="kd-m9-d1" x={500} y={138} s={0.94} turn={-5} sprig />
      </Layer>
      <Layer>
        <CarnationColours />
        <Carnation x={618} y={214} s={0.92} turn={-26} foot={[688, 290]} seed={3} />
        <Carnation x={721} y={178} s={0.92} turn={18} foot={[698, 290]} seed={23} />
        <Carnation x={655} y={178} s={0.98} turn={-14} foot={[690, 290]} seed={11} />
        <Carnation x={690} y={207} s={1.06} turn={3} foot={[694, 290]} seed={31} />
        <Carnation x={648} y={241} s={1} turn={-18} foot={[690, 296]} seed={47} />
        <Carnation x={718} y={237} s={1.02} turn={14} foot={[700, 296]} seed={59} />
      </Layer>
    </>
  );
}

/* ---------- xarıbülbül ---------- */

/**
 * A bloom of the Caucasian orchid xarıbülbül (Ophrys caucasica), after photographs, about 120 x 120 around the foot of
 * the column: three slim sepals with a green middle vein, one up and two out to the sides, two short rosy petals
 * between them, the yellow-green column bent forward like a bird's head, and the big round velvet lip, wine dark, with
 * its two slate blue bands, joined only at the top, its hairy rim and the small green point below.
 */
function Orchid({ x, y, s, turn = 0 }: { x: number; y: number; s: number; turn?: number }) {
  const sepal = 'M0 3C-6-4-12-16-11.5-30-11-43-5-53 0-58 5-53 11-43 11.5-30 12-16 6-4 0 3Z';
  const lip = 'M-8 2C-16 0-24 6-26 17-29 32-23 47-12 56-7 60-4 61 0 62 4 61 7 60 12 56 23 47 29 32 26 17 24 6 16 0 8 2 3 0-3 0-8 2Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      {[[0, -8, 0, 1], [-7, 0, -97, 1.04], [7, 0, 97, 1.04]].map(([sx, sy, a, k]) => (
        <g key={a} transform={`translate(${sx} ${sy}) rotate(${a}) scale(${k})`}>
          <path d={sepal} fill="url(#kd-xb-sepal)" stroke="#b65fae" strokeWidth="0.8" />
          <path d="M0 0V-52" fill="none" stroke="#86a552" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          <path d="M-3-4C-7-16-8-32-4-45M3-4C7-16 8-32 4-45" fill="none" stroke="#b268ae" strokeWidth="0.7" opacity="0.6" />
        </g>
      ))}
      {/* the two petals */}
      {[-1, 1].map((m) => (
        <g key={m} transform={`scale(${m} 1) translate(4 -6) rotate(44)`}>
          <path d="M0 2C-4-4-5.5-14-4-23-3-28-1-31 1-33 4-29 5.5-19 5-11 4.5-5 2 0 0 2Z" fill="url(#kd-xb-petal)" stroke="#8d2c66" strokeWidth="0.7" />
        </g>
      ))}
      {/* the lip: short hairs all round, the velvet, a deeper middle, a sheen on the shoulder */}
      <path d={lip} fill="none" stroke="#8d3350" strokeWidth="4.6" strokeDasharray="0.9 1.1" />
      <path d={lip} fill="url(#kd-xb-lip)" />
      {[-1, 1].map((m) => (
        <g key={m} transform={`scale(${m} 1)`}>
          <path d="M12 6C20 3 26 10 25 20 23 28 17 27 14 20 12 15 11 10 12 6Z" fill="#8c2f4d" />
          <path d="M14.5 7.5C20 6 23.5 11 23 18" fill="none" stroke="#e59ab0" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
        </g>
      ))}
      <path d="M-10 11C-6 9 6 9 10 11L9.5 15C5 13-5 13-9.5 15Z" fill="#a9a2dc" opacity="0.9" />
      {[-1, 1].map((m) => (
        <g key={m} transform={`scale(${m} 1)`}>
          <path d="M10.4 9C13.4 14 13 20 11.6 26 10.4 31 9.4 37 5.8 43 4.4 38 5.6 32 6 27 6.4 20 5.8 13 10.4 9Z" fill="url(#kd-xb-band)" stroke="#f0cfe0" strokeWidth="0.8" strokeLinejoin="round" />
          <path d="M10 14C10.4 20 8.6 27 7.4 34" fill="none" stroke="#dfe4ff" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
      <path d="M-4 60.5C-3.6 65-1.8 68 0 69.5 1.8 68 3.6 65 4 60.5Z" fill="#c9d268" />
      {/* the column: like a small green bird's head, its beak to the right */}
      <path d="M-7.5 6C-10-3-8.5-13-2-18 1-20.5 5-21.5 8-19 5.5-17 7-12 7.8-7 8.6-2 8.4 2 7.5 6 3 9.5-3 9.5-7.5 6Z" fill="url(#kd-xb-col)" stroke="#6f8440" strokeWidth="0.7" />
      <path d="M-4-14C-6-8-6-2-5 4" fill="none" stroke="#fdfde0" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
      <path d="M-4.8 6C-3.8 0.5 3.8 0.5 4.8 6 2.5 8.5-2.5 8.5-4.8 6Z" fill="#6b2338" />
    </g>
  );
}

/** A closed bud of the same plant with its bract */
function Bud({ x, y, s, turn }: { x: number; y: number; s: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M0 0C-9-8-11-22 0-34 11-22 9-8 0 0Z" fill="url(#kd-xb-sepal)" stroke="#a3549f" strokeWidth="0.7" />
      <path d="M0 0C-3-12-2-24 0-33" stroke="#7f9a52" strokeWidth="1.8" fill="none" />
      <path d="M-2 4C4-4 12-12 20-15 17-4 9 4 0 6Z" fill="#7ba352" />
    </g>
  );
}

/** A table mountain with sheer cliffs under its edge, like the one Shusha stands on: dusk on the rock, woods below */
function Plateau() {
  const edge = rough([[250, 246], [284, 232], [300, 213], [316, 208], [352, 205], [366, 197], [424, 200], [438, 205], [470, 203], [486, 192], [540, 190], [556, 198], [570, 212], [584, 226], [612, 236]], 88, 0.16, 3);
  const at = (x: number) => {
    const i = Math.max(1, edge.findIndex((p) => p[0] >= x));
    const [[ax, ay], [bx, by]] = [edge[i - 1], edge[i]];
    return ay + ((by - ay) * (x - ax)) / (bx - ax || 1);
  };
  const faces: { x: number; w: number }[] = [];
  for (let x = 288, i = 0; x < 584; i++) {
    const w = 5 + 15 * rnd(i + 500);
    faces.push({ x, w });
    x += w;
  }
  return (
    <g>
      <defs>
        <linearGradient id="kd-zf-slope" gradientUnits="userSpaceOnUse" x1="0" y1="196" x2="0" y2="272">
          <stop offset="0" stopColor="#6c4a9c" />
          <stop offset="0.45" stopColor="#402f7c" />
          <stop offset="1" stopColor="#191650" />
        </linearGradient>
        <filter id="kd-zf-worn" filterUnits="userSpaceOnUse" x="240" y="180" width="400" height="100">
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.05" numOctaves="4" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id="kd-zf-table">
          <path d={`M${line(edge)}V290H250Z`} />
        </clipPath>
      </defs>
      <path d={`M90 266L180 258 222 252L${line(edge)}L664 244 790 238V290H90Z`} fill="url(#kd-zf-slope)" />
      <g clipPath="url(#kd-zf-table)">
        <g filter="url(#kd-zf-worn)">
          <path d={`M${line(edge.filter((q) => q[0] > 292 && q[0] < 580))}L${line(edge.filter((q) => q[0] > 292 && q[0] < 580).map(([ex, ey], k): P => [ex, ey + 25 + 5 * Math.sin(k * 1.9)]).reverse())}Z`} fill="#70509a" />
          {faces.map(({ x, w }, i) => {
            // every face turns a little: its left side takes the dusk, its right side falls into shade
            const deep = 20 + 16 * rnd(i + 60);
            const tone = 0.1 + 0.26 * rnd(i + 540) + ((x - 288) / 300) * 0.34;
            const cut = x + w * (0.35 + 0.3 * rnd(i + 8));
            return (
              <g key={i} opacity={n1(Math.min(1, (x - 276) / 30, (592 - x) / 30))}>
                <path d={`M${n1(x)} ${n1(at(x) - 3)}H${n1(cut)}V${n1(at(x) + deep)}H${n1(x)}Z`} fill={mix('#e6a0b6', '#4a3484', tone)} />
                <path d={`M${n1(cut)} ${n1(at(x) - 3)}H${n1(x + w)}V${n1(at(x) + deep * 0.94)}H${n1(cut)}Z`} fill={mix('#e6a0b6', '#3a2a76', Math.min(1, tone + 0.3))} />
                <path d={`M${n1(x)} ${n1(at(x) + deep * 0.45)}h${n1(w)}`} stroke="#2f2366" strokeOpacity="0.4" strokeWidth="1.2" />
              </g>
            );
          })}
          {/* woods climb to the foot of the rock */}
          {range(70, (i) => {
            const x = 262 + rnd(i + 11) * 340;
            return <circle key={i} cx={n1(x)} cy={n1(at(Math.min(600, x)) + 33 + rnd(i + 21) * 26)} r={n1(3 + rnd(i + 31) * 5)} fill={i % 3 ? '#2b2268' : '#4b3788'} opacity="0.75" />;
          })}
        </g>
      </g>
      <path d={`M${line(edge.filter((q) => q[0] > 296 && q[0] < 574))}`} fill="none" stroke="#ffd9d0" strokeOpacity="0.5" strokeWidth="0.9" />
    </g>
  );
}

/** Victory Day, 8 November: the mountains of Karabakh at night, a salute, and the xarıbülbül in flower */
export function Zefer() {
  return (
    <>
      <Layer fade="kd-zf">
        <Wash id="kd-zf-sky" to={230} colors={[[0, '#12144a'], [0.42, '#3a2a7c'], [0.74, '#94499a'], [1, '#f58f8a']]} />
        {range(34, (i) => (
          <circle key={i} cx={n1(250 + rnd(i + 60) * 500)} cy={n1(4 + rnd(i + 90) * 110)} r={n1(0.5 + rnd(i) * 0.9)} fill="#fff" opacity={n1(0.3 + 0.6 * rnd(i + 7))} />
        ))}
        <Glow id="kd-zf-low" x={470} y={206} r={280} ry={80} color="#ffb59a" peak={0.75} mid={0.4} />
        <Range id="kd-zf-r1" base={276} seed={5} corners={[[90, 226], [190, 172], [236, 196], [318, 136], [372, 178], [446, 118], [520, 174], [590, 140], [650, 178], [712, 146], [790, 200]]} light="#8d6bb8" shade="#3f3280" foot="#c77fae" snow="#f3e6ff" />
      </Layer>
      <Burst id="kd-zf-b1" x={392} y={70} r={60} color="#ffc35c" core="#fff2c4" seed={4} i={0} n={30} />
      <Burst id="kd-zf-b2" x={520} y={56} r={48} color="#4fc3ea" core="#e6f8ff" seed={12} i={1} />
      <Burst id="kd-zf-b3" x={470} y={118} r={32} color="#5fe0a0" core="#e9ffef" seed={19} i={3} n={20} />
      <Burst id="kd-zf-b4" x={600} y={38} r={34} color="#ff6f86" core="#ffe6ea" seed={27} i={2} n={22} />
      <Layer fade="kd-zf-n">
        <Plateau />
        <path d={`M${line(rough([[60, 274], [200, 254], [330, 262], [460, 250], [600, 256], [780, 240]], 71, 0.07, 4))}L780 280L60 280Z`} fill="#151441" />
      </Layer>
      <Layer move="kd-s-st-sway-flower">
        <defs>
          <linearGradient id="kd-xb-sepal" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="-58">
            <stop offset="0" stopColor="#fdeaf6" />
            <stop offset="0.45" stopColor="#f7b6e1" />
            <stop offset="1" stopColor="#dd72c6" />
          </linearGradient>
          <linearGradient id="kd-xb-petal" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#8f2f63" />
            <stop offset="1" stopColor="#ef86b4" />
          </linearGradient>
          <radialGradient id="kd-xb-lip" gradientUnits="userSpaceOnUse" cx="-7" cy="18" r="46">
            <stop offset="0" stopColor="#8f2e50" />
            <stop offset="0.45" stopColor="#5c1733" />
            <stop offset="1" stopColor="#2a0718" />
          </radialGradient>
          <linearGradient id="kd-xb-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#aab4f2" />
            <stop offset="1" stopColor="#5f63b4" />
          </linearGradient>
          <linearGradient id="kd-xb-col">
            <stop offset="0" stopColor="#f0f2b0" />
            <stop offset="1" stopColor="#a8bb62" />
          </linearGradient>
          <linearGradient id="kd-xb-leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a8cf72" />
            <stop offset="1" stopColor="#2f6b48" />
          </linearGradient>
        </defs>
        <Glow id="kd-xb-glow" x={676} y={136} r={130} ry={140} color="#ffd6f0" peak={0.42} mid={0.5} />
        {/* stem, leaves at the foot, bracts behind the blooms */}
        <path d="M690 290C694 240 684 190 682 140 681 104 688 66 696 28" fill="none" stroke="#4f8b4f" strokeWidth="6" strokeLinecap="round" />
        <path d="M688 290C692 240 682 190 680 140 679 104 686 66 695 28" fill="none" stroke="#a9d07c" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M692 286C664 276 636 250 622 212 654 222 684 250 694 282Z" fill="url(#kd-xb-leaf)" />
        <path d="M692 286C716 268 744 246 756 206 728 214 698 244 690 280Z" fill="url(#kd-xb-leaf)" />
        <path d="M688 282C668 262 648 240 628 217M694 280C712 256 732 234 751 212" fill="none" stroke="#e1f2b8" strokeWidth="0.9" opacity="0.6" />
        <path d="M683 176C700 168 718 150 726 128 706 134 688 152 682 168ZM683 112C668 104 654 90 650 72 668 78 680 94 685 106Z" fill="url(#kd-xb-leaf)" />
        <Bud x={697} y={34} s={0.62} turn={10} />
        <Bud x={690} y={58} s={0.72} turn={-34} />
        <Orchid x={716} y={84} s={0.58} turn={13} />
        <Orchid x={656} y={142} s={1.1} turn={-5} />
      </Layer>
    </>
  );
}

/* ---------- three trails ---------- */

const cubic = (p: P[], t: number): P => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]) as P;
};

/** A smoke trail along a curve: a thin thread behind the aircraft that swells into rolling puffs as it ages, light above, shade below */
function Trail({ id, curve, color, seed }: { id: string; curve: P[]; color: string; seed: number }) {
  const N = 150;
  const [s, e] = [curve[0], curve[3]];
  const puffs = range(N, (i) => {
    const t = Math.pow(i / (N - 1), 0.72); // closer together near the aircraft, where the smoke is thin
    const [px, py] = cubic(curve, t);
    const [qx, qy] = cubic(curve, Math.min(1, t + 0.01));
    const len = Math.hypot(qx - px, qy - py) || 1;
    const w = 0.9 + 9.6 * Math.pow(1 - t, 0.9);
    const off = (rnd(seed + i * 3) - 0.5) * w * 1.15;
    return { x: px - ((qy - py) / len) * off, y: py + ((qx - px) / len) * off, r: w * (0.45 + 0.6 * rnd(seed + i * 7)) };
  });
  const dots = (dx: number, dy: number, k: number, from = 0) => puffs.map(({ x, y, r }, i) => (rnd(seed + i * 11 + k * 90) < from ? '' : `M${n1(x + dx * r - r * k)} ${n1(y + dy * r)}a${n1(r * k)} ${n1(r * k)} 0 1 0 ${n1(r * k * 2)} 0 ${n1(r * k)} ${n1(r * k)} 0 1 0 ${n1(-r * k * 2)} 0Z`)).join('');
  return (
    <g>
      <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]}>
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="1" stopColor="#fff" />
      </linearGradient>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="140" y="0" width="620" height="290">
        <rect x="140" y="0" width="620" height="290" fill={`url(#${id}-fade)`} />
      </mask>
      <filter id={`${id}-f`} filterUnits="userSpaceOnUse" x="140" y="0" width="620" height="290">
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale="8" xChannelSelector="R" yChannelSelector="G" />
        <feGaussianBlur stdDeviation="0.7" />
      </filter>
      <filter id={`${id}-l`} filterUnits="userSpaceOnUse" x="140" y="0" width="620" height="290">
        <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="3" seed={seed + 4} />
        <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
        <feGaussianBlur stdDeviation="1.3" />
      </filter>
      <g mask={`url(#${id}-m)`}>
        <path d={`M${line([s])}C${curve.slice(1).map((p) => line([p])).join(' ')}`} fill="none" stroke={color} strokeWidth="1.8" />
        <g filter={`url(#${id}-f)`}>
          <path d={dots(0, 0.16, 1)} fill={mix(color, '#0a1c44', 0.38)} />
          <path d={dots(0, -0.06, 0.92)} fill={color} />
        </g>
        <g filter={`url(#${id}-l)`}>
          <path d={dots(-0.1, -0.44, 0.5)} fill={mix(color, '#ffffff', 0.5)} fillOpacity="0.7" />
        </g>
      </g>
    </g>
  );
}

/** A small display aircraft seen from below, nose to the right */
function Plane({ x, y, turn, s }: { x: number; y: number; turn: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M26 0C20-2.6 12-3.4 4-3.4L-12-17H-17L-9-3.2-18-2.6-24-9H-27.5L-24 0-27.5 9H-24L-18 2.6-9 3.2-17 17H-12L4 3.4C12 3.4 20 2.6 26 0Z" fill="#f7fbff" />
      <path d="M26 0C20 2.6 12 3.4 4 3.4L-12 17H-17L-9 3.2-18 2.6-24 9H-27.5L-24 0Z" fill="#8fa6c4" />
      <path d="M18 0C14-1.6 9-1.6 6 0 9 1.2 14 1.2 18 0Z" fill="#27466f" />
    </g>
  );
}

/** Armed Forces Day, 26 June: a display flight draws the three colours over the snows of the Caucasus */
export function Ordu() {
  const lanes = [
    { c: FLAG.blue, d: -1, ahead: 0 },
    { c: FLAG.red, d: 0, ahead: 38 },
    { c: FLAG.green, d: 1, ahead: 0 },
  ];
  return (
    <>
      <Layer fade="kd-or">
        <Wash id="kd-or-sky" to={230} colors={[[0, '#1a5aa6'], [0.4, '#4f9bd6'], [0.72, '#b4def0'], [1, '#fff1d6']]} />
        <Glow id="kd-or-sun" x={720} y={40} r={220} color="#fff8dc" peak={0.95} mid={0.35} />
        <Cloud id="kd-or-c1" x={400} y={188} w={230} h={54} seed={6} body="#b3d3ec" lit="#ffffff" sun={[0.6, -0.8]} />
        <Cloud id="kd-or-c2" x={672} y={166} w={230} h={54} seed={16} body="#bcd9ee" lit="#ffffff" sun={[0.5, -0.8]} />
        <Range id="kd-or-r1" base={290} seed={41} corners={[[90, 236], [180, 196], [240, 216], [330, 168], [392, 204], [470, 158], [540, 200], [610, 166], [676, 196], [740, 158], [810, 210]]} light="#8fb4d6" shade="#4a78a8" foot="#cfe2ee" snow="#ffffff" />
      </Layer>
      <Layer soft move="kd-s-st-flight">
        {lanes.map(({ c, d, ahead }, i) => {
          const curve: P[] = [[170, 226 + d * 25], [360, 214 + d * 23], [520, 150 + d * 21], [640 + ahead, 72 - ahead * 0.62 + d * 21]];
          return <Trail key={c} id={`kd-or-t${i}`} curve={curve} color={c} seed={i * 91 + 3} />;
        })}
        {lanes.map(({ c, d, ahead }) => (
          <Plane key={c} x={654 + ahead} y={63 - ahead * 0.62 + d * 21} turn={-33} s={0.74} />
        ))}
      </Layer>
      <Layer fade="kd-or-n">
        <Range id="kd-or-r2" base={300} seed={23} corners={[[60, 270], [180, 236], [270, 258], [380, 214], [452, 248], [560, 196], [640, 240], [716, 206], [800, 246]]} light="#4c7fae" shade="#173a66" foot="#2c5f8e" snow="#f4faff" />
        <path d={`M${line(rough([[60, 276], [220, 262], [360, 266], [520, 254], [660, 260], [780, 246]], 77, 0.08, 4))}L780 285L60 285Z`} fill="#123357" />
      </Layer>
    </>
  );
}

