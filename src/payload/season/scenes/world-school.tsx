/*
 * Days of words and learning (the "world" family, world.tsx): Mother Language Day, Knowledge Day and
 * Teachers' Day. Still lifes: a tree whose leaves are the letters of the Azerbaijani alphabet, the first
 * bell of the school year among autumn leaves, and a teacher's desk by the window in the last of the sun.
 */
import type { CSSProperties } from 'react';
import { branches, Carnation, CarnationInk, Glow, Pic, range, r1, spread, stops } from './world-kit.tsx';

/* ---- 21 February, Mother Language Day: the alphabet growing on a tree ---- */
/** All 32 letters but Ə, which is the large one in the crown */
export const LETTERS = ['A', 'B', 'C', 'Ç', 'D', 'E', 'F', 'G', 'Ğ', 'H', 'X', 'I', 'İ', 'J', 'K', 'Q', 'L', 'M', 'N', 'O', 'Ö', 'P', 'R', 'S', 'Ş', 'T', 'U', 'Ü', 'V', 'Y', 'Z'];
const LEAF = 'M0 17C-13 12 -16 -2 -9 -12 -6 -16 -2 -19 1 -23 4 -18 9 -15 11 -10 16 2 11 13 0 17Z';
const greens = [['#2fae6b', '#0f6f4c'], ['#7cc94a', '#2f8a3c'], ['#bfd943', '#5f9a2c'], ['#ffd257', '#dc9320'], ['#27b7a4', '#0b6f72'], ['#ff9f55', '#cf5a2a']];

const tree = branches(356, 262, -3, 64, 5, 16, 30);
const CROWN = { x: 356, y: 106 };
/** Places for the lettered leaves: a sunflower spiral, then pushed apart until every letter can be read and the large one stands free */
const places = (() => {
  const pts = LETTERS.map((_, i) => {
    const a = i * 2.39996 + 0.7;
    const d = 0.5 + 0.5 * Math.sqrt((i + 0.6) / LETTERS.length);
    return [Math.cos(a) * d * 172, Math.sin(a) * d * 90];
  });
  for (let round = 0; round < 160; round++) {
    pts.forEach((p, i) => {
      pts.forEach((q, j) => {
        const [dx, dy] = [(q[0] - p[0]) / 34, (q[1] - p[1]) / 37];
        const gap = Math.hypot(dx, dy) || 0.01;
        if (j <= i || gap >= 1) return;
        const push = (1 - gap) / gap / 2;
        p[0] -= dx * push * 34; p[1] -= dy * push * 37;
        q[0] += dx * push * 34; q[1] += dy * push * 37;
      });
      const inner = Math.hypot(p[0] / 62, p[1] / 62) || 0.01;
      const outer = Math.hypot(p[0] / 174, p[1] / 88);
      const k = inner < 1 ? 1 / inner : outer > 1 ? 1 / outer : 1;
      p[0] *= k; p[1] *= k;
    });
  }
  return pts;
})();
const lettered = LETTERS.map((letter, i) => ({
  letter,
  x: r1(CROWN.x + places[i][0]),
  y: r1(CROWN.y + places[i][1]),
  turn: r1((spread(i, 203) - 0.5) * 44),
  s: r1((0.9 + spread(i, 204) * 0.2) * 100) / 100,
  tone: [0, 1, 2, 3, 1, 4, 0, 2, 5, 1][i % 10],
}));
const small = range(200).map((i) => {
  const a = spread(i, 211) * Math.PI * 2;
  const d = Math.sqrt(0.16 + spread(i, 212) * 0.9);
  return { x: r1(CROWN.x + Math.cos(a) * d * 180), y: r1(CROWN.y + Math.sin(a) * d * 94), turn: r1(spread(i, 213) * 360), s: r1((0.44 + spread(i, 214) * 0.5) * 100) / 100, tone: i % 7 === 3 ? 3 : i % 3 };
});

/** A leaf at the end of every twig, so that none shows bare */
const tips = tree.tips.map(([x, y, a], i) => ({ x: r1(x), y: r1(y), turn: r1(a + (spread(i, 216) - 0.5) * 50), s: r1((0.5 + spread(i, 217) * 0.34) * 100) / 100, tone: i % 9 === 4 ? 3 : i % 3 }));
/** Letters the wind has taken, smaller the farther they are: [letter, x, y, turn, size, tone] */
const flown: [string, number, number, number, number, number][] = [['Ə', 146, 98, -52, 1, 3], ['A', 104, 158, 38, 0.8, 1], ['Z', 190, 198, -28, 0.84, 5], ['Ğ', 66, 92, 48, 0.72, 4], ['Ş', 122, 218, 62, 0.76, 2]];

function LeafInk() {
  return (
    <>
      {greens.map(([a, b], i) => <linearGradient key={a} id={`kdw-l-${i}`} x1="0" y1="0" x2="0.5" y2="1">{stops([[0, a], [1, b]])}</linearGradient>)}
    </>
  );
}

/** One leaf with its letter, 0 0 in the middle */
function LetterLeaf({ letter, tone, upright = 0 }: { letter: string; tone: number; upright?: number }) {
  return (
    <>
      <path d={LEAF} fill={`url(#kdw-l-${tone})`} stroke="#fff" strokeOpacity="0.35" strokeWidth="0.6" />
      <path d="M0 17C2 4 2 -10 1 -22" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="0.8" />
      <text className="kd-s-w-letter" x="0.5" y="5" transform={`rotate(${upright} 0 0)`} textAnchor="middle" fill={tone === 2 || tone === 3 ? '#1d3b12' : '#fff'}>{letter}</text>
    </>
  );
}

export function AnaDili() {
  return (
    <>
      <Pic>
        <defs>
          <LeafInk />
          <linearGradient id="kdw-l-bark" gradientUnits="userSpaceOnUse" x1="320" y1="0" x2="390" y2="0">{stops([[0, '#3b2416'], [0.45, '#9a6a3c'], [1, '#2c1a12']])}</linearGradient>
          <linearGradient id="kdw-l-hill" gradientUnits="userSpaceOnUse" x1="0" y1="226" x2="0" y2="280">{stops([[0, '#4c9c4a'], [0.4, '#1d6242'], [1, '#07302c']])}</linearGradient>
          <linearGradient id="kdw-l-in" gradientUnits="userSpaceOnUse" x1="-300" y1="0" x2="160" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-l-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-l-in)" /></mask>
        </defs>
        <Glow id="kdw-l-sun" x={356} y={100} r={270} ry={170} color="#f6f29a" strength={0.72} />
        <path d="M-640 262C-300 236 60 250 240 238 340 231 440 234 660 244V620H-640Z" fill="url(#kdw-l-hill)" mask="url(#kdw-l-m)" />
        {/* trunk with its roots, then the boughs */}
        <ellipse cx="352" cy="251" rx="70" ry="7" fill="#06302a" opacity="0.5" />
        <path d="M338 186C343 200 344 222 336 234 328 244 314 248 300 253 314 252 326 251 336 248 334 251 331 254 326 258 336 255 343 252 349 248 352 251 356 254 362 259 361 255 361 252 361 249 372 252 386 253 402 256 390 250 376 245 370 235 363 222 364 202 370 186Z" fill="url(#kdw-l-bark)" />
        <path d="M346 196C350 212 349 228 344 240M356 196C354 212 355 228 359 243M363 204C360 218 362 230 367 239" fill="none" stroke="#2c1a12" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
        <g fill="none" stroke="url(#kdw-l-bark)" strokeLinecap="round">{tree.levels.map((d, i) => i > 0 && <path key={i} d={d} strokeWidth={[19, 12, 6, 3.4, 1.9, 1.1][i]} />)}</g>
        {/* the depth of the crown */}
        <g fill="#0d5c45">{range(16).map((i) => <ellipse key={i} cx={r1(CROWN.x + Math.cos(i * 0.785) * (i < 8 ? 128 : 84))} cy={r1(CROWN.y + 4 + Math.sin(i * 0.785) * (i < 8 ? 62 : 44))} rx="44" ry="32" opacity="0.34" />)}</g>
        <g>{tips.map((l, i) => <path key={i} d={LEAF} transform={`translate(${l.x} ${l.y}) rotate(${l.turn}) scale(${l.s})`} fill={`url(#kdw-l-${l.tone})`} />)}</g>
        <g>{small.map((l, i) => <path key={i} d={LEAF} transform={`translate(${l.x} ${l.y}) rotate(${l.turn}) scale(${l.s})`} fill={`url(#kdw-l-${l.tone})`} opacity={r1(0.5 + spread(i, 215) * 0.45)} />)}</g>
      </Pic>
      <Pic className="kd-s-w-sway">
        {range(3).map((g) => (
          <g key={g} style={{ '--i': g, transformOrigin: '356px 240px' } as CSSProperties}>
            {lettered.filter((_, i) => i % 3 === g).map((l) => (
              <g key={l.letter} transform={`translate(${l.x} ${l.y}) rotate(${l.turn}) scale(${l.s})`}><LetterLeaf letter={l.letter} tone={l.tone} upright={r1(-l.turn * 0.7)} /></g>
            ))}
          </g>
        ))}
      </Pic>
      <Pic className="kd-s-w-leaves">
        {flown.map(([letter, x, y, turn, size, tone], i) => (
          <g key={letter} style={{ '--i': i } as CSSProperties}><g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}><LetterLeaf letter={letter} tone={tone} upright={-turn} /></g></g>
        ))}
      </Pic>
      <Pic>
        <defs>
          <linearGradient id="kdw-l-gold" gradientUnits="userSpaceOnUse" x1="-30" y1="-40" x2="24" y2="42">{stops([[0, '#fffbe0'], [0.4, '#ffe07a'], [0.75, '#ffb52e'], [1, '#e08a12']])}</linearGradient>
        </defs>
        <Glow id="kdw-l-core" x={356} y={102} r={84} color="#fffbd0" strength={0.95} />
        {/* Ə, drawn rather than typed so that it is the same on every computer */}
        <g transform="translate(356 104) scale(1.18)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 2H-27C-27 21 -15 33 0 33 18 33 28 18 28 0 28 -19 16 -33 -2 -33 -13 -33 -21 -29 -25 -22" stroke="#0c4a33" strokeOpacity="0.55" strokeWidth="18" transform="translate(1.5 3)" />
          <path d="M26 2H-27C-27 21 -15 33 0 33 18 33 28 18 28 0 28 -19 16 -33 -2 -33 -13 -33 -21 -29 -25 -22" stroke="#7a4304" strokeWidth="15" />
          <path d="M26 2H-27C-27 21 -15 33 0 33 18 33 28 18 28 0 28 -19 16 -33 -2 -33 -13 -33 -21 -29 -25 -22" stroke="url(#kdw-l-gold)" strokeWidth="12.5" />
          <path d="M23 -1H-24M25 -12C21 -24 11 -31 -2 -31 -11 -31 -18 -28 -22 -24" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.8" transform="translate(0 -2)" />
        </g>
      </Pic>
    </>
  );
}

/** A leaf with a letter for the layer behind the page (its own colours: the scene's gradients live in the card) */
export function FallingLetter({ i }: { i: number }) {
  const [a, b] = greens[i % greens.length];
  return (
    <svg viewBox="-18 -25 36 44" focusable="false">
      <path d={LEAF} fill={i % 2 ? a : b} />
      <text className="kd-s-w-letter" x="0.5" y="5" textAnchor="middle" fill={i % greens.length === 3 || (i % 2 && i % greens.length === 2) ? '#1d3b12' : '#fff'}>{['Ə', ...LETTERS][(i * 11) % 32]}</text>
    </svg>
  );
}

/* ---- 15 September, Knowledge Day: books, a pencil and the school bell in autumn leaves ---- */
export const MAPLE = 'M0 -50 8 -35 18 -41 16 -17 28 -29 31 -21 47 -24 41 -8 49 -3 28 14 31 23 5 19 2 46H-2L-5 19 -31 23 -28 14 -49 -3 -41 -8 -47 -24 -31 -21 -28 -29 -16 -17 -18 -41 -8 -35Z';
const autumn = [['#ffb02e', '#e2681a'], ['#ff7b3a', '#b9291c'], ['#ffd75e', '#d98a1b'], ['#e8442e', '#861a22'], ['#c9d14a', '#7b8d24']];

function Maple({ tone }: { tone: number }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={MAPLE} fill={`url(#kdw-b-${tone})`} stroke={autumn[tone][1]} strokeWidth="3" />
      <path d="M0 22V-38M0 16 30 -16M0 16-30 -16M0 17 36 -3M0 17-36 -3M0 -14 9 -26M0 -14-9 -26" fill="none" stroke="#fff3c8" strokeOpacity="0.45" strokeWidth="1.6" />
    </g>
  );
}

/** A book lying flat with its pages towards us; the spine is on the left */
function Book({ x, y, w, h, tone, flip, turn = 0 }: { x: number; y: number; w: number; h: number; tone: [string, string]; flip?: boolean; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})${flip ? ` translate(${w} 0) scale(-1 1)` : ''}`}>
      <rect x="9" y="3" width={w - 13} height={h - 6} fill="#f6e7c4" />
      {range(Math.floor((h - 8) / 2.4)).map((i) => <path key={i} d={`M10 ${r1(5 + i * 2.4)}H${w - 5 - spread(i, h) * 2}`} stroke="#c9ad78" strokeWidth="0.6" opacity="0.75" />)}
      <rect x="9" y="3" width={w - 13} height="3.5" fill="#6b4a24" opacity="0.4" />
      <path d={`M${w} 0H10C-3 0 -3 ${h} 10 ${h}H${w}V${h - 3.4}H13C6 ${h - 3.4} 6 3.4 13 3.4H${w}Z`} fill={tone[0]} />
      <path d={`M${w} ${h - 3.4}H13C9 ${h - 3.4} 7.5 ${h * 0.7} 7.5 ${h / 2}H0.400C0.8 ${h * 0.86} 4 ${h} 10 ${h}H${w}Z`} fill={tone[1]} />
      <path d={`M${w - 1} 0.800H11C6 0.8 3 3 2 ${r1(h * 0.34)}`} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1" />
    </g>
  );
}

const ground = range(17).map((i) => ({ x: r1(120 + i * 26 + (spread(i, 221) - 0.5) * 20), y: r1(240 + spread(i, 222) * 16), turn: r1(spread(i, 223) * 360), s: r1((0.3 + spread(i, 224) * 0.26) * 100) / 100, tone: (i * 3 + 1) % 5 }));
const bough = [[520, 8, 30, 0.62, 1], [478, 30, 160, 0.5, 0], [448, 2, 200, 0.58, 3], [398, 22, 120, 0.44, 2], [360, -4, 200, 0.52, 1], [322, 12, 150, 0.4, 0], [500, 46, 190, 0.38, 2], [286, 0, 170, 0.42, 3], [536, 54, 150, 0.46, 0], [422, 40, 176, 0.34, 4], [250, 6, 210, 0.3, 2]];

export function Bilik() {
  return (
    <>
      <Pic>
        <defs>
          {autumn.map(([a, b], i) => <linearGradient key={a} id={`kdw-b-${i}`} x1="0.2" y1="0" x2="0.7" y2="1">{stops([[0, a], [1, b]])}</linearGradient>)}
          <linearGradient id="kdw-b-desk" gradientUnits="userSpaceOnUse" x1="0" y1="232" x2="0" y2="290">{stops([[0, '#a8622c'], [0.16, '#6e3a1c'], [1, '#2a1410']])}</linearGradient>
          <linearGradient id="kdw-b-in" gradientUnits="userSpaceOnUse" x1="-240" y1="0" x2="120" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-b-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-b-in)" /></mask>
          <linearGradient id="kdw-b-page" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#fffaf0'], [1, '#ecd6a8']])}</linearGradient>
        </defs>
        {/* the blackboard's chalk, hardly there */}
        <g fill="none" stroke="#e9fff8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.26">
          <path d="M96 150 132 92 168 150ZM132 92V150M132 142H140V150" />
          <circle cx="86" cy="58" r="20" /><path d="M86 58H106M86 58 74 42" />
          <path d="M232 168C242 126 252 126 262 168S282 210 292 168M224 168H300M226 120V206" />
          <path d="M476 96 498 84 520 96 498 108ZM476 96V122L498 134 520 122V96M498 108V134" />
        </g>
        <Glow id="kdw-b-warm" x={400} y={190} r={220} ry={130} color="#ffd48a" strength={0.55} />
        <rect x="-640" y="232" width="1300" height="400" fill="url(#kdw-b-desk)" mask="url(#kdw-b-m)" />
        <path d="M-640 232H660" stroke="#ffcf94" strokeOpacity="0.6" mask="url(#kdw-b-m)" />
        {/* the stack, its shadow first */}
        <ellipse cx="412" cy="236" rx="132" ry="7" fill="#1a0a08" opacity="0.5" />
        <Book x={300} y={204} w={216} h={31} tone={['#1f6f8b', '#124a61']} />
        <Book x={318} y={177} w={190} h={27} tone={['#d8453a', '#98262a']} flip turn={-0.6} />
        <Book x={308} y={147} w={176} h={29} tone={['#f2a62b', '#b8701a']} turn={0.8} />
        <Book x={330} y={124} w={160} h={23} tone={['#4f9d69', '#2c6a49']} flip turn={-0.5} />
        {/* an open book on top */}
        <path d="M322 120C352 108 384 108 408 120 432 108 464 108 494 120V126C464 116 432 116 408 127 384 116 352 116 322 126Z" fill="#7a2f22" />
        <path d="M326 116C350 88 386 88 408 110V121C384 110 352 110 326 120Z" fill="url(#kdw-b-page)" />
        <path d="M490 116C466 88 430 88 408 110V121C432 110 464 110 490 120Z" fill="#fff6e2" />
        <path d="M338 110C356 95 382 95 400 109M344 112C360 101 380 101 396 112M478 110C460 95 434 95 416 109M472 112C456 101 436 101 420 112" fill="none" stroke="#b58e57" strokeWidth="1.1" opacity="0.7" />
        <path d="M408 110V121" stroke="#9a6a3c" strokeWidth="1.2" />
        {/* the pencil leaning on the stack */}
        <g transform="translate(238 236) rotate(31)">
          <path d="M-7.5 -22V-148H-2.500V-22Z" fill="#ffd04a" /><path d="M-2.5 -22V-148H2.800V-22Z" fill="#f6ac22" /><path d="M2.8 -22V-148H7.500V-22Z" fill="#c9771a" />
          <path d="M-7.5 -22C-6 -26 -4 -26 -2.5 -22 -1 -26 1.5 -26 2.8 -22 4 -26 6 -26 7.5 -22L1.6 -4H-1.600Z" fill="#f3d3a2" /><path d="M2.8 -22C4 -26 6 -26 7.5 -22L1.6 -4H0.500Z" fill="#d3a56c" />
          <path d="M-2.3 -6 0 1 2.3 -6C1 -7.5 -1 -7.5 -2.3 -6Z" fill="#2b2233" />
          <path d="M-7.5 -148H7.500V-160H-7.500Z" fill="#cfd6de" /><path d="M-7.5 -151.500H7.500M-7.5 -156H7.5" stroke="#8d97a5" strokeWidth="1.2" /><path d="M-7 -160V-167C-7 -173 7 -173 7 -167V-160Z" fill="#f08a93" /><path d="M3 -160V-171C6 -170 7 -169 7 -167V-160Z" fill="#c95f6d" />
        </g>
        {ground.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) scale(1 .62) rotate(${l.turn}) scale(${l.s})`}><Maple tone={l.tone} /></g>)}
        {/* the bough over it all */}
        <path d="M570 -6C500 16 420 4 340 2 300 1 262 -2 226 -12" fill="none" stroke="#3a2018" strokeWidth="6" strokeLinecap="round" />
        {bough.map(([x, y, turn, s, tone]) => <g key={x} transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}><Maple tone={tone} /></g>)}
      </Pic>
      <Pic className="kd-s-w-bell">
        <defs>
          <linearGradient id="kdw-b-brass">{stops([[0, '#8a5310'], [0.2, '#f0b93f'], [0.36, '#fff3b6'], [0.52, '#e8a52c'], [0.8, '#a7660f'], [1, '#6a3b0a']])}</linearGradient>
          <linearGradient id="kdw-b-bow" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#ff5a4e'], [1, '#b31226']])}</linearGradient>
        </defs>
        <g style={{ transformOrigin: '188px -120px' } as CSSProperties}>
          <path d="M188 -200V40" stroke="#c81f30" strokeWidth="3.4" />
          <circle cx="188" cy="44" r="7" fill="none" stroke="url(#kdw-b-brass)" strokeWidth="3.6" />
          <ellipse cx="188" cy="131" rx="9" ry="10" fill="#7a4710" /><ellipse cx="186" cy="129" rx="3" ry="4" fill="#ffe08a" opacity="0.7" />
          <path d="M170 60C172 51 180 49 188 49 196 49 204 51 206 60 210 86 214 104 228 118 232 122 231 126 226 126H150C145 126 144 122 148 118 162 104 166 86 170 60Z" fill="url(#kdw-b-brass)" />
          <path d="M149 117H227M156 110H220" fill="none" stroke="#7a4408" strokeOpacity="0.5" strokeWidth="1.2" />
          <path d="M177 60C174 84 170 100 160 112" fill="none" stroke="#fffbe0" strokeOpacity="0.85" strokeWidth="2.6" strokeLinecap="round" />
          {/* the red bow of the first school bell */}
          <path d="M186 56C176 62 170 76 172 92L179 86 184 92C183 78 186 66 190 58ZM190 56C200 62 207 74 206 88L199 84 194 91C194 78 191 66 186 58Z" fill="#a51224" />
          <path d="M188 53C176 38 158 38 157 48 156 60 172 64 188 55 204 64 220 60 219 48 218 38 200 38 188 53Z" fill="url(#kdw-b-bow)" />
          <path d="M184 52C176 46 168 45 163 49M192 52C200 46 208 45 213 49" fill="none" stroke="#7d0d1d" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="182.5" y="47" width="11" height="12" rx="3.5" fill="#e8313a" />
        </g>
      </Pic>
      <Pic className="kd-s-w-leaves">
        {[[120, 60, 20, 0.34, 1], [268, 84, 70, 0.3, 0], [78, 148, -30, 0.28, 3], [286, 176, 10, 0.26, 2], [508, 170, 40, 0.34, 1]].map(([x, y, turn, s, tone], i) => (
          <g key={x} style={{ '--i': i } as CSSProperties}><g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}><Maple tone={tone} /></g></g>
        ))}
      </Pic>
    </>
  );
}

/** An autumn leaf for the layer behind the page */
export function FallingLeaf({ i }: { i: number }) {
  return (
    <svg viewBox="-52 -54 104 104" focusable="false">
      <path d={MAPLE} fill={autumn[i % 5][i % 2]} />
      <path d="M0 22V-38M0 16 30 -16M0 16-30 -16" fill="none" stroke="#fff3c8" strokeOpacity="0.4" strokeWidth="2.5" />
    </svg>
  );
}

/* ---- 5 October, Teachers' Day: a desk by the window at golden hour ---- */
/** A daisy-like flower, 0 0 in its middle */
function Daisy({ at, petals, tone, heart = '#f5b52a' }: { at: string; petals: number; tone: [string, string]; heart?: string }) {
  return (
    <g transform={at}>
      {range(petals * 2).map((i) => (
        <path key={i} d="M0 0C-4.5 -6 -4.2 -13 0 -16.5 4.2 -13 4.5 -6 0 0Z" transform={`rotate(${r1((360 / petals) * (i / 2 + (i >= petals ? 0.25 : 0)) * 2)}) scale(${i < petals ? 1 : 0.84})`} fill={tone[i < petals ? 1 : 0]} stroke="#6b2b1a" strokeOpacity="0.18" strokeWidth="0.5" />
      ))}
      <circle r="5" fill="#a8621a" /><circle cx="-0.6" cy="-0.8" r="4.2" fill={heart} /><circle cx="-1.4" cy="-1.8" r="1.6" fill="#ffeaa0" />
    </g>
  );
}
/** What hangs from the top of the picture is drawn well past it: a card that is taller than the picture shows more of it */
const PANES = [[280, -170, 86, 242], [376, -170, 86, 242], [280, 82, 86, 84], [376, 82, 86, 84]];

export function Muellim() {
  return (
    <>
      <Pic>
        <defs>
          <linearGradient id="kdw-t-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-12" x2="0" y2="166">{stops([[0, '#ffb25e'], [0.45, '#ffcf7d'], [0.78, '#fff0b8'], [1, '#ffd48a']])}</linearGradient>
          <linearGradient id="kdw-t-wood" x1="0" y1="0" x2="1" y2="0">{stops([[0, '#7d4326'], [0.5, '#c9814a'], [1, '#6b351f']])}</linearGradient>
          <linearGradient id="kdw-t-desk" gradientUnits="userSpaceOnUse" x1="0" y1="206" x2="0" y2="275">{stops([[0, '#d98d4c'], [0.2, '#a65b2e'], [0.62, '#6a3219'], [1, '#32150d']])}</linearGradient>
          <linearGradient id="kdw-t-in" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="170" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-t-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-t-in)" /></mask>
          <linearGradient id="kdw-t-beam" gradientUnits="userSpaceOnUse" x1="360" y1="70" x2="90" y2="230">{stops([[0, '#ffe3a0', 0.5], [0.6, '#ffc873', 0.16], [1, '#ffc873', 0]])}</linearGradient>
          <linearGradient id="kdw-t-veil">{stops([[0, '#fff3dc', 0.95], [0.22, '#f0bd86', 0.9], [0.4, '#fff0d2', 0.92], [0.62, '#e5a870', 0.9], [0.8, '#ffe9c6', 0.9], [1, '#d8925a', 0.88]])}</linearGradient>
          <linearGradient id="kdw-t-vase">{stops([[0, '#0f5c6e'], [0.3, '#4fc3c9'], [0.55, '#1f8b99'], [1, '#0a3d50']])}</linearGradient>
          <radialGradient id="kdw-t-apple" cx="0.62" cy="0.3" r="0.8">{stops([[0, '#ffb08a'], [0.22, '#f4483a'], [0.65, '#c01a26'], [1, '#6e0a1a']])}</radialGradient>
          <linearGradient id="kdw-t-page" x1="0" y1="0" x2="1" y2="0.3">{stops([[0, '#e9c999'], [0.5, '#fff6e0'], [1, '#ffeec6']])}</linearGradient>
          <clipPath id="kdw-t-glass">{PANES.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />)}</clipPath>
          <CarnationInk id="kdw-t-gold" reds={['#c06c0c', '#ec9a14', '#ffb932', '#ffd766', '#fff5c4']} shade={0.18} />
          <CarnationInk id="kdw-t-rose" reds={['#a3214f', '#dc4a7a', '#ff7ba3', '#ffa9c3', '#ffe6ee']} shade={0.22} />
        </defs>
        {/* the light the window lets in, on the wall and across the desk */}
        <path d="M280 -12V166L150 262H-90ZM376 82V166L330 262H200Z" fill="url(#kdw-t-beam)" />
        {/* outside: the sun going down behind hills and poplars */}
        <g clipPath="url(#kdw-t-glass)">
          <rect x="270" y="-170" width="200" height="340" fill="url(#kdw-t-sky)" />
          <Glow id="kdw-t-sun" x={338} y={104} r={110} color="#fffbe0" strength={1} />
          <circle cx="338" cy="104" r="17" fill="#fffdf0" />
          <path d="M270 130C300 116 330 126 356 120 392 110 430 122 470 112V170H270Z" fill="#e88f55" />
          <path d="M270 146C310 132 350 148 392 138 424 130 446 138 470 132V170H270Z" fill="#b65a3c" />
          <g fill="#7c3a32">{[[290, 50], [302, 62], [312, 46], [398, 58], [410, 70], [452, 54]].map(([x, h]) => <path key={x} d={`M${x} ${156 - h}C${x + 6} ${156 - h * 0.6} ${x + 6} ${156 - h * 0.2} ${x + 2} 156H${x - 2}C${x - 6} ${156 - h * 0.2} ${x - 6} ${156 - h * 0.6} ${x} ${156 - h}Z`} />)}</g>
          <path d="M270 156C320 148 400 158 470 150V172H270Z" fill="#5e2b2a" />
        </g>
        {/* frame and sill */}
        <path d="M270 -170H280V166H270ZM366 -170H376V166H366ZM462 -170H472V166H462Z" fill="url(#kdw-t-wood)" />
        <path d="M280 72H366V82H280ZM376 72H462V82H376Z" fill="#a9643a" />
        <path d="M280 72H366M376 72H462M366 -170V72M366 82V166M280 166H366M376 166H462" fill="none" stroke="#ffdf9e" strokeWidth="1.6" opacity="0.9" />
        <path d="M258 166H484V177H258Z" fill="#d1874e" /><path d="M258 177H484L480 183H262Z" fill="#6b351f" /><path d="M258 166.600H484" stroke="#ffe7b0" strokeWidth="1.4" />
        {/* the desk */}
        <rect x="-640" y="208" width="1300" height="420" fill="url(#kdw-t-desk)" mask="url(#kdw-t-m)" />
        <path d="M-640 208.500H660" stroke="#ffd79a" strokeOpacity="0.85" strokeWidth="1.5" mask="url(#kdw-t-m)" />
        <g fill="#ffdc96" opacity="0.34"><path d="M150 212H214L170 262H92ZM226 212H296L262 262H184Z" /></g>
        {/* an open notebook with a pen across it */}
        <path d="M96 246 128 219 196 216 264 221 284 248 192 243Z" fill="#5a2a1a" opacity="0.6" transform="translate(2 5)" />
        <path d="M96 244C116 236 150 234 191 241L195 215C166 210 140 211 126 217Z" fill="url(#kdw-t-page)" />
        <path d="M286 246C262 237 232 235 191 241L195 215C224 210 248 212 264 219Z" fill="#fff3d6" />
        <path d="M124 224C142 219 164 218 185 221M118 230C138 225 162 224 183 227M110 237C134 231 160 230 181 233M206 221C226 218 244 219 256 222M206 227C228 224 248 225 262 228" fill="none" stroke="#a8743f" strokeOpacity="0.55" strokeWidth="1" />
        <path d="M195 215 191 241" stroke="#a8743f" strokeWidth="1.2" />
        <g transform="translate(232 236) rotate(-24)"><path d="M-34 -2.200H24L36 0 24 2.200H-34Z" fill="#1c3f63" /><path d="M-34 -2.200H24V-0.600H-34Z" fill="#7fb2dc" /><path d="M24 -2.2 36 0 24 2.200Z" fill="#f2c25c" /><path d="M-8 -2.400H-4V2.400H-8Z" fill="#f2c25c" /></g>
        {/* books with the apple on them */}
        <ellipse cx="356" cy="238" rx="66" ry="6" fill="#2a0f08" opacity="0.5" />
        <Book x={298} y={213} w={118} h={24} tone={['#28607f', '#163e57']} />
        <Book x={306} y={192} w={104} h={21} tone={['#a8323a', '#701c28']} flip turn={-0.8} />
        <Book x={302} y={172} w={100} h={20} tone={['#3f8a62', '#235a40']} turn={0.6} />
        <ellipse cx="352" cy="173" rx="17" ry="3.5" fill="#2a0f08" opacity="0.5" />
        <path d="M352 145C344 138 331 141 331 155 331 167 341 174 347 173.5 350 173 354 173 357 173.5 364 174 373 166 373 154 373 141 360 138 352 145Z" fill="url(#kdw-t-apple)" />
        <path d="M352 146C351 140 353 135 357 131" fill="none" stroke="#4a2412" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M355 137C361 128 371 128 377 131 373 139 363 142 355 137Z" fill="#6fa83c" /><path d="M355 137C362 134 369 132 377 131" stroke="#d4ee9a" strokeWidth="0.8" fill="none" />
        <path d="M364 147C368 150 369.5 154 369 159" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.2" strokeLinecap="round" />
      </Pic>
      <Pic className="kd-s-w-curtain">
        <g style={{ '--i': 0, transformOrigin: '268px -12px' } as CSSProperties}>
          <path d="M238 -170H304V-14C304 40 292 84 268 118 262 128 262 146 266 186 256 192 246 192 236 188 240 130 240 60 238 -14Z" fill="url(#kdw-t-veil)" />
          <path d="M252 -170V-14C254 50 252 120 249 189M268 -170V-14C268 44 262 92 256 128M286 -170V-14C284 36 274 78 262 112" fill="none" stroke="#a65a2c" strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M238 122C248 128 260 126 270 116L271 123C260 133 248 134 238 129Z" fill="#c03a3c" />
        </g>
        <g style={{ '--i': 1, transformOrigin: '500px -12px' } as CSSProperties}>
          <path d="M552 -170H446V-14C448 40 468 84 496 116 504 128 502 150 498 190 516 196 534 196 552 190Z" fill="url(#kdw-t-veil)" />
          <path d="M466 -170V-14C470 40 486 84 504 114M490 -170V-14C494 40 504 90 512 126M516 -170V-14C518 60 520 130 520 192" fill="none" stroke="#a65a2c" strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M494 114C506 124 526 126 550 120V128C526 134 504 132 493 121Z" fill="#c03a3c" />
        </g>
      </Pic>
      <Pic>
        {/* the vase of flowers, in front of it all */}
        <g>
          <g fill="none" stroke="#3f6b34" strokeWidth="2.4" strokeLinecap="round"><path d="M462 186C456 160 444 140 430 126M466 186C466 150 464 120 462 92M470 186C478 158 490 138 504 122M464 186C452 168 438 158 420 154M472 186C486 168 502 160 518 156M466 186C458 150 452 120 442 96M470 186C476 150 484 120 490 92" /></g>
          <g fill="#4f8a3c"><path d="M444 150C432 142 424 140 412 142 418 152 432 156 444 150ZM494 150C506 140 518 138 530 142 522 152 508 156 494 150ZM456 128C448 118 446 108 450 98 458 106 462 118 456 128ZM480 126C484 114 492 106 500 104 500 114 492 124 480 126Z" /></g>
          <Carnation id="kdw-t-gold" at="translate(466 96) scale(1.02)" stem={30} bend={1} />
          <Carnation id="kdw-t-rose" at="translate(436 122) rotate(-26) scale(.98)" stem={30} bend={1} />
          <Carnation id="kdw-t-rose" at="translate(498 118) rotate(24) scale(.98)" stem={30} bend={1} />
          <Daisy at="translate(446 84) rotate(8) scale(.86)" petals={11} tone={['#ffffff', '#f2dfc4']} />
          <Daisy at="translate(490 82) rotate(-14) scale(.8)" petals={12} tone={['#a983e0', '#6f48b8']} />
          <Daisy at="translate(414 150) rotate(-20) scale(.84)" petals={12} tone={['#a983e0', '#6f48b8']} />
          <Daisy at="translate(522 148) rotate(20) scale(.88)" petals={11} tone={['#ffffff', '#f2dfc4']} />
          <Carnation id="kdw-t-gold" at="translate(480 150) rotate(10) scale(.96)" stem={24} bend={1} />
          <Daisy at="translate(450 146) rotate(4) scale(1.02)" petals={11} tone={['#ffffff', '#f2dfc4']} />
        </g>
        <ellipse cx="468" cy="242" rx="36" ry="5" fill="#2a0f08" opacity="0.55" />
        <path d="M450 172C452 184 440 194 438 212 436 230 446 241 468 241 490 241 500 230 498 212 496 194 484 184 486 172Z" fill="url(#kdw-t-vase)" />
        <path d="M439 208C456 214 480 214 497 208M439 216C456 222 480 222 497.5 216" fill="none" stroke="#ffe3a8" strokeOpacity="0.85" strokeWidth="1.5" />
        <ellipse cx="468" cy="172" rx="18" ry="3.4" fill="#0a3d50" stroke="#8fe0e2" strokeWidth="1" />
        <path d="M447 196C444 204 443 214 445 224" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.4" strokeLinecap="round" />
      </Pic>
      {/* dust turning in the beam */}
      <Pic className="kd-s-w-twinkle">
        {range(3).map((g) => (
          <g key={g} fill="#fff0c0" style={{ '--i': g } as CSSProperties}>
            {range(12).map((i) => {
              const t = spread(i, 231 + g);
              return <circle key={i} cx={r1(310 - t * 260 + spread(i, 241 + g) * 110)} cy={r1(40 + t * 160 + (spread(i, 251 + g) - 0.5) * 40)} r={r1(0.6 + spread(i, 261 + g) * 1.2)} opacity={r1(0.35 + spread(i, 271 + g) * 0.6)} />;
            })}
          </g>
        ))}
      </Pic>
    </>
  );
}
