/*
 * Days of people together (the "world" family, world.tsx): the children's day, the Day of Persons with
 * Disabilities and Volunteer Day. Places and things rather than people: kites and paper boats, a street that
 * everyone can use, lanterns let go at the same time.
 */
import { Glow, hills, Pic, range, r1, spread, Stars, stops } from './world-kit.tsx';

/* ---- 1 June: kites and paper boats under a bright sky ---- */
/** A cloud of overlapping rounds, lit from above */
function Cloud({ x, y, s, o = 1 }: { x: number; y: number; s: number; o?: number }) {
  const rounds = [[-46, 4, 17], [-27, -7, 23], [0, -17, 31], [29, -8, 25], [50, 3, 18]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g fill="url(#kdw-u-cloud)">{rounds.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}<rect x="-62" y="-4" width="129" height="25" rx="12" /></g>
      {/* the folds between the rounds */}
      <path d="M-44 8C-42 -2 -36 -8 -28 -9M-21 -2C-20 -16 -10 -26 2 -27M12 2C13 -9 20 -16 30 -17" fill="none" stroke="#a9d4f3" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

/** A diamond kite in four sails with its cross and a tail of bows, blown to the left; its string starts at 0 -4 */
function Kite({ sails, tail }: { sails: string[]; tail: string[] }) {
  const line = (t: number) => [-t * 50 + Math.sin(t * 8) * 5 * (0.3 + t), 42 + t * 40 + Math.sin(t * 8 + 1.2) * 4 * t];
  return (
    <g strokeLinejoin="round">
      <path d={`M${range(25).map((i) => line(i / 24).map(r1).join(' ')).join('L')}`} fill="none" stroke="#fff" strokeOpacity="0.95" strokeWidth="1.3" strokeLinecap="round" />
      {range(5).map((i) => {
        const [x, y] = line(0.16 + i * 0.2);
        return (
          <g key={i} transform={`translate(${r1(x)} ${r1(y)}) rotate(${i % 2 ? 62 : 38}) scale(${r1((1.02 - i * 0.08) * 10) / 10})`}>
            <path d="M0 0C-4 -6 -10 -6 -11 -1 -11 4 -5 5 0 0 4 6 10 6 11 1 11 -4 5 -5 0 0Z" fill={tail[i % tail.length]} /><circle r="1.5" fill="#fff" opacity="0.8" />
          </g>
        );
      })}
      <path d="M0 -44 -30 -8 0 -4Z" fill={sails[0]} />
      <path d="M0 -44 30 -8 0 -4Z" fill={sails[1]} />
      <path d="M-30 -8 0 42V-4Z" fill={sails[2]} />
      <path d="M30 -8 0 42V-4Z" fill={sails[3]} />
      {/* a light band sewn across the lower sails */}
      <path d="M-18.600 11 0 21 18.600 11 15 17 0 26 -15 17Z" fill="#fff" opacity="0.38" />
      <path d="M0 -44 30 -8 0 42 -30 -8Z" fill="url(#kdw-u-gloss)" />
      <path d="M0 -44V42M-30 -8C-14 -3 14 -3 30 -8" fill="none" stroke="#5a2b12" strokeOpacity="0.5" strokeWidth="1.2" />
      <path d="M0 -44 30 -8 0 42 -30 -8Z" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.3" />
    </g>
  );
}

/** A folded paper boat on its waterline 0 0 */
function Boat({ tone }: { tone: [string, string, string, string] }) {
  return (
    <g strokeLinejoin="round">
      <path d="M-20 -14 0 -50 20 -14 0 -6Z" fill={tone[1]} />
      <path d="M0 -50 20 -14 0 -6Z" fill={tone[2]} />
      <path d="M-46 -24 -20 -14H20L46 -24 27 4H-27Z" fill={tone[0]} />
      <path d="M0 -14H20L46 -24 27 4H0Z" fill={tone[1]} />
      <path d="M-46 -24 -20 -14 0 -6 -27 4Z" fill={tone[0]} />
      <path d="M46 -24 20 -14 0 -6 27 4Z" fill={tone[2]} />
      <path d="M0 -6 27 4H-27Z" fill={tone[3]} />
      <path d="M0 -50V-6M-46 -24 0 -6 46 -24" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.9" />
    </g>
  );
}

const swell = (y: number, a: number, len: number, shift: number) => {
  let d = `M-660 ${y}`;
  for (let x = -660 + shift; x < 620; x += len) d += `C${r1(x + len * 0.22)} ${y - a} ${r1(x + len * 0.42)} ${y - a} ${r1(x + len * 0.56)} ${r1(y - a * 0.15)}S${r1(x + len * 0.86)} ${y + a * 0.5} ${r1(x + len)} ${y}`;
  return `${d}V620H-660Z`;
};

export function Usaqlar() {
  return (
    <>
      <Pic>
        <defs>
          <linearGradient id="kdw-u-cloud" gradientUnits="userSpaceOnUse" x1="0" y1="-48" x2="0" y2="22">{stops([[0, '#fff'], [0.62, '#f6fbff'], [1, '#b9dcf6']])}</linearGradient>
          <linearGradient id="kdw-u-bowin" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="470" y2="0">{stops([[0, '#fff', 0], [0.28, '#fff', 0.9], [0.66, '#fff', 0.85], [1, '#fff', 0.15]])}</linearGradient>
          <mask id="kdw-u-bow" maskUnits="userSpaceOnUse" x="0" y="-60" width="600" height="340"><rect x="0" y="-60" width="600" height="340" fill="url(#kdw-u-bowin)" /></mask>
          <radialGradient id="kdw-u-disc">{stops([[0, '#fffef2'], [0.7, '#fff3b0'], [0.9, '#ffe78a'], [1, '#ffe78a', 0]])}</radialGradient>
          <linearGradient id="kdw-u-in" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="190" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-u-m" maskUnits="userSpaceOnUse" x="-660" y="-200" width="1320" height="900"><rect x="-660" y="-200" width="1320" height="900" fill="url(#kdw-u-in)" /></mask>
          <linearGradient id="kdw-u-sea" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="270">{stops([[0, '#2f9fe0'], [1, '#0b4f9e']])}</linearGradient>
        </defs>
        {/* the sun high in the corner, with its rings */}
        <Glow id="kdw-u-sun" x={500} y={22} r={190} color="#fff3b8" strength={0.95} />
        <circle cx="500" cy="22" r="27" fill="url(#kdw-u-disc)" />
        <g mask="url(#kdw-u-m)">
          {/* a rainbow from the sea into the clouds */}
          <g mask="url(#kdw-u-bow)" fill="none" strokeWidth="5.7" opacity="0.9">
            {['#ff8f8f', '#ffbd74', '#fff09a', '#97ecb4', '#8fd0ff', '#c3adff'].map((c, i) => <circle key={c} cx="296" cy="246" r={214 - i * 5.4} stroke={c} />)}
          </g>
          <Cloud x={424} y={160} s={1} />
          <Cloud x={546} y={176} s={0.86} />
          <Cloud x={262} y={188} s={0.52} o={0.9} />
          <Cloud x={228} y={34} s={0.46} o={0.85} />
          {/* gulls far away */}
          <path d="M96 66C100 60 105 60 108 65 111 60 116 60 120 65M132 92C135 87.500 139 87.500 141 91.500 143.500 87.500 147 87.500 150 91.500M384 44C387 39.500 391 39.500 393 43.500 395.500 39.500 399 39.500 402 43.500" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          <path d={swell(206, 7, 96, 20)} fill="url(#kdw-u-sea)" />
          <path d={swell(206, 7, 96, 20)} fill="none" stroke="#c4ecff" strokeOpacity="0.7" strokeWidth="1.4" />
        </g>
      </Pic>
      <Pic className="kd-s-w-fly">
        <defs>
          <linearGradient id="kdw-u-gloss" x1="0" y1="0" x2="1" y2="1">{stops([[0, '#fff', 0.42], [0.45, '#fff', 0], [1, '#3a0a4a', 0.22]])}</linearGradient>
          <linearGradient id="kdw-u-string" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="220">{stops([[0, '#fff', 0.95], [1, '#fff', 0.45]])}</linearGradient>
        </defs>
        {/* each kite is flown from a boat, and the wind carries its tail away from the sail */}
        <g style={{ '--i': 0, transformOrigin: '210px 212px' } as React.CSSProperties}>
          <path d="M210 176C214 146 190 112 152 82" fill="none" stroke="url(#kdw-u-string)" strokeWidth="1.1" />
          <g transform="translate(150 86) rotate(-20) scale(1.02)"><Kite sails={['#ffd23f', '#ff9f1c', '#ff5d5d', '#e0365f']} tail={['#ffd23f', '#ff5d5d', '#fff']} /></g>
        </g>
        <g style={{ '--i': 1, transformOrigin: '344px 214px' } as React.CSSProperties}>
          <path d="M344 172C352 138 336 92 302 62" fill="none" stroke="url(#kdw-u-string)" strokeWidth="1.2" />
          <g transform="translate(300 66) rotate(-8) scale(1.26)"><Kite sails={['#8ff0d2', '#22c7a9', '#2f7df0', '#6a4bd8']} tail={['#ffd23f', '#8ff0d2', '#ff8fc0']} /></g>
        </g>
        <g style={{ '--i': 2, transformOrigin: '482px 212px' } as React.CSSProperties}>
          <path d="M482 182C488 152 466 116 434 88" fill="none" stroke="url(#kdw-u-string)" strokeWidth="1" />
          <g transform="translate(432 92) rotate(-22) scale(.8)"><Kite sails={['#ffb3d4', '#ff6fae', '#a94be0', '#7a35c9']} tail={['#ff6fae', '#ffb02e', '#a94be0']} /></g>
        </g>
      </Pic>
      <Pic className="kd-s-w-bob">
        <g style={{ '--i': 0 } as React.CSSProperties}><g transform="translate(210 226) rotate(-4) scale(1)"><Boat tone={['#fff6d6', '#ffe08a', '#ffc13d', '#e79a17']} /></g></g>
        <g style={{ '--i': 1 } as React.CSSProperties}><g transform="translate(344 232) rotate(3) scale(1.2)"><Boat tone={['#ffffff', '#e4f1ff', '#bcd9f6', '#8db9e6']} /></g></g>
        <g style={{ '--i': 2 } as React.CSSProperties}><g transform="translate(482 225) rotate(-3) scale(.86)"><Boat tone={['#ffd9e8', '#ff9fc4', '#f4659c', '#cf3f79']} /></g></g>
      </Pic>
      <Pic className="kd-s-w-wave">
        <defs><linearGradient id="kdw-u-front" gradientUnits="userSpaceOnUse" x1="0" y1="214" x2="0" y2="275">{stops([[0, '#43b6ee', 0.94], [0.5, '#1b7fcc'], [1, '#0a4690']])}</linearGradient></defs>
        <g mask="url(#kdw-u-m)">
          <path d={swell(226, 9, 128, 0)} fill="url(#kdw-u-front)" />
          <path d={swell(226, 9, 128, 0)} fill="none" stroke="#eafaff" strokeOpacity="0.9" strokeWidth="1.8" />
          {/* the boats' colours and the sun, broken on the water */}
          <g strokeLinecap="round" strokeWidth="2">
            {range(30).map((i) => {
              const [x, c] = [[210, '#ffe08a'], [344, '#ffffff'], [482, '#ffb3d4']][i % 3] as [number, string];
              const t = spread(i, 131);
              return <path key={i} d={`M${r1(x + (spread(i, 132) - 0.5) * (30 + t * 26) - 6)} ${r1(234 + t * 20)}h${r1(5 + spread(i, 133) * 10)}`} stroke={c} opacity={r1(0.6 - t * 0.35)} />;
            })}
          </g>
          <path d={swell(246, 7, 110, 46)} fill="#0e5cae" opacity="0.62" />
          <path d={swell(246, 7, 110, 46)} fill="none" stroke="#a9e0ff" strokeOpacity="0.6" strokeWidth="1.3" />
        </g>
      </Pic>
    </>
  );
}

/* ---- 5 December: many small lanterns carried up together into the evening ---- */
/** A paper sky lantern: a wide crown, an open hoop below and the light inside; 0 0 is its middle */
function Lantern({ detail }: { detail: boolean }) {
  return (
    <g>
      <path d="M-17 -18C-15 -27 -8 -30 0 -30 8 -30 15 -27 17 -18 18.5 -6 14 10 10.5 22H-10.500C-14 10 -18.5 -6 -17 -18Z" fill="url(#kdw-v-paper)" />
      <path d="M-17 -18C-15 -27 -8 -30 0 -30 8 -30 15 -27 17 -18 18.5 -6 14 10 10.5 22H-10.500C-14 10 -18.5 -6 -17 -18Z" fill="url(#kdw-v-light)" />
      {detail && (
        <>
          <path d="M-9 -28.500C-11 -14 -8 8 -5.5 22M9 -28.500C11 -14 8 8 5.5 22M0 -30V22" fill="none" stroke="#a63412" strokeOpacity="0.42" strokeWidth="0.8" />
          <path d="M-17.3 -14C-8 -10 8 -10 17.3 -14" fill="none" stroke="#a63412" strokeOpacity="0.3" strokeWidth="0.8" />
          <path d="M-15 -19C-13.5 -25 -9 -27.5 -4 -28" fill="none" stroke="#ffe9c4" strokeOpacity="0.8" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      <ellipse cx="0" cy="22" rx="10.5" ry="2.6" fill="#fff0b8" stroke="#8d2f12" strokeWidth="1" />
      <ellipse cx="0" cy="18.5" rx="4" ry="5" fill="#fffbe2" />
    </g>
  );
}
/** They rise in one stream from the shore on the right, turning over the water: far ones first */
const near = [
  { x: 402, y: 104, s: 1.28, a: 5 }, { x: 276, y: 72, s: 0.94, a: -7 }, { x: 498, y: 62, s: 0.86, a: 8 }, { x: 196, y: 132, s: 0.66, a: -4 }, { x: 330, y: 150, s: 0.58, a: 3 },
];
const flock = range(84).map((i) => {
  const t = spread(i, 101) ** 0.85;
  const s = 0.1 + (i / 83) ** 2.6 * 0.46;
  const mid = 300 + Math.sin(t * 2.6 + 0.4) * 120 - t * 20;
  return { x: r1(mid + (spread(i, 102) - 0.42) * (170 + t * 90)), y: r1(168 - t * 168 + s * 12), s: r1(s * 100) / 100, a: r1((spread(i, 103) - 0.5) * 18), g: i % 3 };
}).filter((l, i, all) => {
  // no lantern half hidden behind another: the smaller of two that touch is left out
  const free = (n: { x: number; y: number; s: number }) => Math.abs(n.x - l.x) > 20 * (n.s + l.s) || Math.abs(n.y - l.y) > 32 * (n.s + l.s);
  return near.every(free) && all.slice(i + 1).every(free);
});

/** A lantern for the layer behind the page (plain colours: the scene's gradients live in the card) */
export function SmallLantern() {
  return (
    <svg viewBox="-20 -32 40 58" focusable="false">
      <path d="M-17 -18C-15 -27 -8 -30 0 -30 8 -30 15 -27 17 -18 18.5 -6 14 10 10.5 22H-10.5C-14 10 -18.5 -6 -17 -18Z" fill="#f0762e" />
      <path d="M-15.5 0C-14 9 -12 16 -10.5 22H10.5C12 16 14 9 15.5 0 8 -6 -8 -6 -15.5 0Z" fill="#ffc763" />
      <ellipse cx="0" cy="22" rx="10.5" ry="2.6" fill="#fff0b8" />
    </svg>
  );
}

export function Konulluler() {
  return (
    <>
      <Pic>
        <defs>
          <radialGradient id="kdw-v-spot">{stops([[0, '#ffcf85', 0.8], [0.4, '#ffac55', 0.3], [1, '#ff9a45', 0]])}</radialGradient>
          <linearGradient id="kdw-v-in" gradientUnits="userSpaceOnUse" x1="-40" y1="0" x2="210" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-v-m" maskUnits="userSpaceOnUse" x="-660" y="-200" width="1320" height="900"><rect x="-660" y="-200" width="1320" height="900" fill="url(#kdw-v-in)" /></mask>
          <linearGradient id="kdw-v-far" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#8a4a78'], [0.4, '#4b2c62'], [1, '#2c1f4c']])}</linearGradient>
          <linearGradient id="kdw-v-mid" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#4a2a58'], [0.3, '#26194a'], [1, '#170f33']])}</linearGradient>
          <linearGradient id="kdw-v-lake" gradientUnits="userSpaceOnUse" x1="0" y1="204" x2="0" y2="280">{stops([[0, '#d9785f'], [0.14, '#8a4470'], [0.5, '#3a2459'], [1, '#150f30']])}</linearGradient>
        </defs>
        <Stars count={60} salt={37} y={[0, 90]} color="#ffeede" />
        <Glow id="kdw-v-dusk" x={370} y={200} r={330} ry={90} color="#ff9a6c" strength={0.85} />
        <g mask="url(#kdw-v-m)">
          <path d={hills(112, 204, 54, 120)} fill="url(#kdw-v-far)" />
          <path d={hills(131, 210, 26, 76)} fill="url(#kdw-v-mid)" />
          {/* lights of the people on the shore, still holding theirs */}
          {range(34).map((i) => {
            const x = 60 + i * 14.6 + spread(i, 111) * 8;
            return (
              <g key={i}>
                <circle cx={r1(x)} cy={r1(201 - spread(i, 112) * 5)} r={r1(6 + spread(i, 113) * 5)} fill="url(#kdw-v-spot)" />
                <circle cx={r1(x)} cy={r1(201 - spread(i, 112) * 5)} r={r1(0.9 + spread(i, 113) * 0.9)} fill="#fff0c4" />
              </g>
            );
          })}
          <rect x="-660" y="205" width="1320" height="420" fill="url(#kdw-v-lake)" />
          {/* their reflection, broken by the water */}
          <g fill="#ffc27a">
            {range(120).map((i) => {
              // under the lanterns, and wider the nearer they come to us
              const t = spread(i, 121);
              const l = i % 3 ? near[i % 5] : flock[i % flock.length];
              const w = (2 + t * 9) * (i % 3 ? 0.7 + near[i % 5].s * 0.6 : 0.8);
              return <ellipse key={i} cx={r1(l.x + (spread(i, 122) - 0.5) * (14 + t * 30))} cy={r1(209 + t * 52)} rx={r1(w)} ry={r1(0.5 + t * 0.9)} opacity={r1(0.7 - t * 0.38)} />;
            })}
            {range(11).map((i) => <ellipse key={i} cx={r1(402 + Math.sin(i * 2.1) * (2 + i * 0.5))} cy={r1(211 + i * 4.6)} rx={r1(19 - Math.abs(i - 2) * 1.2)} ry="1.3" fill="#ffe6ae" opacity={r1(0.85 - i * 0.06)} />)}
          </g>
        </g>
      </Pic>
      <Pic className="kd-s-w-lift">
        <defs>
          <linearGradient id="kdw-v-paper" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#c8401f'], [0.35, '#f0722c'], [0.75, '#ffb04a'], [1, '#ffe08a']])}</linearGradient>
          <radialGradient id="kdw-v-light" cx="0.5" cy="0.86" r="0.7">{stops([[0, '#fffbe0', 0.95], [0.4, '#ffe28a', 0.55], [1, '#ffb04a', 0]])}</radialGradient>
          <radialGradient id="kdw-v-halo">{stops([[0, '#ffcf85', 0.6], [0.4, '#ff9d4d', 0.24], [1, '#ff8a3d', 0]])}</radialGradient>
        </defs>
        {range(4).map((g) => (
          <g key={g} style={{ '--i': g } as React.CSSProperties}>
            {(g < 3 ? flock.filter((l) => l.g === g) : near).map((l) => (
              <g key={`${l.x}-${l.y}`} transform={`translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s})`}>
                <circle cx="0" cy="2" r="58" fill="url(#kdw-v-halo)" />
                <Lantern detail={l.s > 0.35} />
              </g>
            ))}
          </g>
        ))}
      </Pic>
    </>
  );
}

/* ---- 3 December: a city path with a ramp that leads everyone up to the light ---- */
/** The ramp seen from its foot: its far edge, its near edge and the height of its rails, `t` from 0 (at our feet) to 1 (at the gate) */
type At = [number, number];
const curve = (p: At[], t: number): At => [0, 1].map((c) => (1 - t) ** 3 * p[0][c] + 3 * (1 - t) ** 2 * t * p[1][c] + 3 * (1 - t) * t * t * p[2][c] + t ** 3 * p[3][c]) as At;
const FAR: At[] = [[-40, 262], [130, 240], [320, 204], [441, 164]];
const NEAR: At[] = [[110, 300], [306, 262], [452, 226], [507, 164]];
/** A line along the ramp: `k` from 0 (far edge) to 1 (near edge), lifted `up` by rail heights */
const onRamp = (t: number, k: number, up = 0): At => {
  const [f, n] = [curve(FAR, t), curve(NEAR, t)];
  return [f[0] + (n[0] - f[0]) * k, f[1] + (n[1] - f[1]) * k - up * (44 - 20 * t) * (1 + 0.1 * k)];
};
const text = (pts: At[]) => pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
const steps = range(41).map((i) => i / 40);
const strip = (a: number, b: number, from = 0, to = 1) => {
  const at = steps.map((t) => from + (to - from) * t);
  return `M${text(at.map((t) => onRamp(t, a)))}L${text(at.map((t) => onRamp(t, b)).reverse())}Z`;
};
const along = (k: number, up: number) => `M${text(steps.map((t) => onRamp(t, k, up)))}`;
/** Posts stand closer together as they go away from us */
const posts = (k: number, n: number) => range(n).map((i) => { const t = (i / (n - 1)) ** 0.86; return { t, d: `M${text([onRamp(t, k), onRamp(t, k, 1)])}` }; });
/** Houses behind the ramp: [x, width, height, roof], far row and near row; windows come from the numbers */
type House = [number, number, number, 0 | 1 | 2 | 3];
const back: House[] = [[4, 40, 92, 0], [48, 30, 116, 3], [176, 34, 110, 0], [214, 30, 132, 3], [248, 44, 98, 1], [318, 34, 104, 0], [356, 40, 84, 2]];
const front: House[] = [[-26, 48, 62, 1], [26, 44, 78, 0], [74, 52, 58, 2], [130, 42, 82, 1], [176, 54, 64, 0], [234, 46, 78, 2], [284, 50, 60, 1], [338, 44, 68, 0], [386, 52, 54, 2]];
const BASE = 246;
const house = ([x, w, h, roof]: House) =>
  `M${x} ${BASE}V${BASE - h}${roof === 1 ? `L${x + w / 2} ${BASE - h - 11}L${x + w} ${BASE - h}` : roof === 2 ? `C${x + w * 0.2} ${BASE - h - 15} ${x + w * 0.8} ${BASE - h - 15} ${x + w} ${BASE - h}` : roof === 3 ? `H${x + w * 0.3}V${BASE - h - 8}H${x + w * 0.7}V${BASE - h}H${x + w}` : `v-3h${w}v3`}V${BASE}Z`;
const panes = (list: House[], salt: number) =>
  list.flatMap(([x, w, h], b) =>
    range(Math.floor((h - 14) / 12)).flatMap((row) => {
      const n = Math.floor((w - 6) / 9);
      return range(n).map((col) => ({ x: r1(x + (w - n * 9 + 4) / 2 + col * 9), y: BASE - h + 8 + row * 12, on: spread(row * 9 + col, b + salt) }));
    }),
  );

export function Elillik() {
  return (
    <>
      <Pic>
        <defs>
          <linearGradient id="kdw-d-in" gradientUnits="userSpaceOnUse" x1="-20" y1="0" x2="150" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-d-m" maskUnits="userSpaceOnUse" x="-660" y="-200" width="1320" height="900"><rect x="-660" y="-200" width="1320" height="900" fill="url(#kdw-d-in)" /></mask>
          <linearGradient id="kdw-d-far" gradientUnits="userSpaceOnUse" x1="60" y1="40" x2="190" y2="220">{stops([[0, '#8a63cf'], [0.5, '#6a48b0'], [1, '#7c4fae']])}</linearGradient>
          <linearGradient id="kdw-d-back" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="440" y2="0">{stops([[0, '#3b267f'], [0.6, '#5b3a9c'], [1, '#9c62b4']])}</linearGradient>
          <linearGradient id="kdw-d-front" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="440" y2="0">{stops([[0, '#22134f'], [0.6, '#372068'], [1, '#6b3d8c']])}</linearGradient>
          <linearGradient id="kdw-d-wall" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="540" y2="0">{stops([[0, '#22124f'], [0.5, '#3e2474'], [1, '#6c4099']])}</linearGradient>
          <linearGradient id="kdw-d-shade" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="262">{stops([[0, '#150a35', 0], [1, '#150a35', 0.72]])}</linearGradient>
          <linearGradient id="kdw-d-path" gradientUnits="userSpaceOnUse" x1="60" y1="280" x2="476" y2="160">{stops([[0, '#5b3b98'], [0.4, '#9a69bd'], [0.72, '#f0b58c'], [1, '#fff0b8']])}</linearGradient>
          <linearGradient id="kdw-d-spill" gradientUnits="userSpaceOnUse" x1="230" y1="0" x2="470" y2="0">{stops([[0, '#fff3c8', 0], [1, '#fffbe4', 0.6]])}</linearGradient>
          <linearGradient id="kdw-d-rail" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="500" y2="0">{stops([[0, '#c9a6ee'], [0.55, '#ffe0b4'], [1, '#fff6d6']])}</linearGradient>
          <linearGradient id="kdw-d-guide" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="480" y2="0">{stops([[0, '#f2ab24'], [0.6, '#ffce4a'], [1, '#fff0a8']])}</linearGradient>
          <linearGradient id="kdw-d-door" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#fffbe8'], [0.5, '#ffeaa6'], [1, '#ffcb62']])}</linearGradient>
          <linearGradient id="kdw-d-gate">{stops([[0, '#8a58bf'], [0.22, '#f0c4dc'], [0.5, '#c492d2'], [1, '#5f3797']])}</linearGradient>
          <linearGradient id="kdw-d-leaf" x1="1" y1="0" x2="0" y2="1">{stops([[0, '#e59ac0'], [0.5, '#8a50b4'], [1, '#3d2378']])}</linearGradient>
          <radialGradient id="kdw-d-ray" gradientUnits="userSpaceOnUse" cx="474" cy="112" r="350">{stops([[0.12, '#ffeab8', 0.5], [0.5, '#ffdf9e', 0.16], [1, '#ffe7ae', 0]])}</radialGradient>
          <radialGradient id="kdw-d-lamp">{stops([[0, '#fffbe2'], [0.14, '#ffe9a6', 0.95], [0.4, '#ffc45a', 0.35], [1, '#ffb43a', 0]])}</radialGradient>
          <linearGradient id="kdw-d-sign" x1="0" y1="0" x2="0" y2="1">{stops([[0, '#7d54c6'], [1, '#452690']])}</linearGradient>
          <filter id="kdw-d-haze" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.4" /></filter>
        </defs>
        <Stars count={60} salt={47} y={[0, 96]} color="#f3e6ff" />
        <Glow id="kdw-d-sun" x={474} y={112} r={280} ry={200} color="#ffc98a" strength={0.95} />
        <g fill="url(#kdw-d-ray)" filter="url(#kdw-d-haze)">{range(17).map((i) => { const a = Math.PI * (0.98 + i * 0.066); const w = 0.016 + spread(i, 303) * 0.03; return <path key={i} d={`M474 112L${r1(474 + Math.cos(a - w) * 360)} ${r1(112 + Math.sin(a - w) * 360)}L${r1(474 + Math.cos(a + w) * 360)} ${r1(112 + Math.sin(a + w) * 360)}Z`} opacity={r1(0.45 + spread(i, 304) * 0.55)} />; })}</g>
        <g mask="url(#kdw-d-m)">
          {/* the towers over the city, with the floors lit in lines */}
          <g fill="url(#kdw-d-far)">
            <path d="M76 246C66 190 74 132 98 88 102 84 105 86 106 91 114 138 118 196 112 246Z" />
            <path d="M152 246C158 190 156 130 142 82 140 77 136 77 134 82 118 130 112 190 118 246Z" opacity="0.94" />
            <path d="M102 246C92 176 102 104 124 46 126 41 130 41 131 47 140 110 146 182 138 246Z" />
          </g>
          <g fill="none" stroke="#f6d3ff" strokeWidth="0.8" opacity="0.34">{range(17).map((i) => { const y = 74 + i * 9; const g = (y - 46) / 200; return <path key={i} d={`M${r1(121 - g * 24 - 1)} ${y}Q${126} ${y + 2.5} ${r1(131 + g * 12)} ${y}`} />; })}</g>
          <path d="M124 46C102 104 92 176 102 246M98 88C74 132 66 190 76 246" fill="none" stroke="#ffd9f2" strokeWidth="1" opacity="0.45" />
          <path d="M131 47C140 110 146 182 138 246M142 82C156 130 158 190 152 246" fill="none" stroke="#ffcf9a" strokeWidth="1.3" opacity="0.6" />
          <path d="M296 246V104H299L301 54 303 104H306V246ZM290 112C292 106 310 106 312 112L308 119H294Z" fill="#8a5bb8" /><circle cx="301" cy="54" r="1.8" fill="#ffd9a0" />
          {back.map((h, i) => <path key={i} d={house(h)} fill="url(#kdw-d-back)" />)}
          {panes(back, 311).map((p, i) => p.on > 0.5 && <rect key={i} x={p.x} y={p.y} width="4.2" height="6" rx="0.7" fill={p.on > 0.74 ? '#ffdc94' : '#c79af0'} opacity={r1(0.3 + p.on * 0.45)} />)}
          {front.map((h, i) => <path key={i} d={house(h)} fill="url(#kdw-d-front)" />)}
          {/* the gate's light on the sides and roofs that face it */}
          <g fill="none" stroke="#ffc79a" strokeWidth="1.2" opacity="0.55">{front.map(([x, w, h], i) => <path key={i} d={`M${x + w - 0.5} ${BASE - h}V${BASE}`} opacity={r1(0.3 + i * 0.08)} />)}</g>
          {panes(front, 331).map((p, i) => p.on > 0.42 && <rect key={i} x={p.x} y={p.y} width="4.8" height="6.600" rx="0.8" fill={p.on > 0.62 ? '#ffd27c' : '#8d62cf'} opacity={r1(0.45 + p.on * 0.5)} />)}
          {/* planting along the far side */}
          <g fill="#2a1659">{range(26).map((i) => { const t = 0.02 + i * 0.033; const [x, y] = onRamp(t, 0); return <ellipse key={i} cx={r1(x - 8)} cy={r1(y - 3)} rx={r1(13 - t * 5 + spread(i, 305) * 5)} ry={r1(9 - t * 3 + spread(i, 306) * 6)} />; })}</g>
        </g>
        {/* the gate: a wide arch without a threshold */}
        <path d="M426 166V86C426 56 448 36 474 36 500 36 522 56 522 86V166Z" fill="url(#kdw-d-gate)" />
        <path d="M441 166V88C441 66 456 51 474 51 492 51 507 66 507 88V166Z" fill="url(#kdw-d-door)" />
        <path d="M441 166V88C441 66 456 51 474 51 492 51 507 66 507 88V166" fill="none" stroke="#fff" strokeWidth="1.8" />
        <path d="M426 166V86C426 56 448 36 474 36" fill="none" stroke="#ffeef8" strokeOpacity="0.9" strokeWidth="1.3" />
        <path d="M433 166V87C433 61 452 43.500 474 43.500 496 43.500 515 61 515 87V166" fill="none" stroke="#6b3f9f" strokeOpacity="0.5" strokeWidth="1" />
        {/* the terrace and the side of the ramp */}
        <path d={`M${text(steps.map((t) => onRamp(t, 1)))}L507 160H660V620H100Z`} fill="url(#kdw-d-wall)" />
        <path d="M507 160H660V166H507Z" fill="#ffe2ae" opacity="0.85" />
        <g stroke="#c79be6" strokeOpacity="0.28" strokeWidth="1">{range(9).map((i) => { const [x, y] = onRamp(0.5 + i * 0.0625, 1).map(r1); return <path key={i} d={`M${x} ${y + 2}V300`} />; })}<path d="M530 166V300" /></g>
        <path d={`M${text(steps.map((t) => onRamp(t, 1)))}L507 160H660V620H100Z`} fill="url(#kdw-d-shade)" />
        {/* the ramp */}
        <g mask="url(#kdw-d-m)">
          <path d={strip(0, 1)} fill="url(#kdw-d-path)" />
          <path d={strip(0.14, 0.86, 0.3, 1)} fill="url(#kdw-d-spill)" />
          <path d={strip(0.94, 1.02)} fill="#fff0c8" opacity="0.8" />
          <path d={strip(-0.02, 0.05)} fill="#fff0c8" opacity="0.55" />
          {/* the guiding strip for the cane, ribbed along the way, and the dots that say where the ramp begins */}
          <path d={strip(0.25, 0.39, 0.3)} fill="url(#kdw-d-guide)" />
          <g fill="none" stroke="#a8650c" strokeOpacity="0.6" strokeWidth="0.8">{[0.285, 0.32, 0.355].map((k) => <path key={k} d={`M${text(steps.map((t) => onRamp(0.3 + t * 0.7, k)))}`} />)}</g>
          <path d={strip(0.1, 0.9, 0.235, 0.29)} fill="url(#kdw-d-guide)" />
          <g fill="#a8650c" opacity="0.75">{range(3).flatMap((r) => range(9).map((c) => { const [x, y] = onRamp(0.244 + r * 0.019, 0.15 + c * 0.0875); return <ellipse key={`${r}-${c}`} cx={r1(x)} cy={r1(y)} rx="1.7" ry="0.9" />; }))}</g>
        </g>
        {/* lamps behind the rail */}
        {[[0.34, 92], [0.72, 74]].map(([t, h]) => {
          const [x, y] = onRamp(t, -0.08).map(r1);
          return (
            <g key={t}>
              <circle cx={x} cy={y - h} r="42" fill="url(#kdw-d-lamp)" />
              <path d={`M${x} ${y}V${r1(y - h + 8)}`} stroke="#2b1657" strokeWidth="2.6" strokeLinecap="round" />
              <path d={`M${x - 5} ${r1(y - h + 7)}H${x + 5}L${x + 6.5} ${r1(y - h - 5)}H${x - 6.5}Z`} fill="#fff6cf" stroke="#2b1657" strokeWidth="1.2" /><path d={`M${x - 8.5} ${r1(y - h - 5)}H${x + 8.5}L${x} ${r1(y - h - 12)}Z`} fill="#2b1657" />
            </g>
          );
        })}
        {/* rails on both sides at two heights, for standing and for sitting */}
        <g mask="url(#kdw-d-m)" fill="none" strokeLinecap="round">
          {[[0, 15], [1, 13]].map(([k, n]) => (
            <g key={k} stroke="url(#kdw-d-rail)">
              {posts(k, n).map((p) => <path key={p.d} d={p.d} strokeWidth={r1(2.2 - p.t * 0.9)} />)}
              <path d={along(k, 1)} strokeWidth={k ? 3 : 2.4} /><path d={along(k, 0.62)} strokeWidth="1.7" opacity="0.9" />
            </g>
          ))}
        </g>
        {/* the sign of access */}
        <g transform="translate(206 150)">
          <path d="M0 20V66" stroke="#2b1657" strokeWidth="3" strokeLinecap="round" />
          <rect x="-20" y="-20" width="40" height="40" rx="7" fill="url(#kdw-d-sign)" stroke="#ffe3b0" strokeWidth="1.8" />
          <g fill="none" stroke="#fff1cf" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-2.500 -7.500 -1.500 3H6.500L10 10.500 12.500 9.600M-2 -2.800H5" /><path d="M-5.600 -1.600A8.200 8.200 0 1 0 5.400 8.200" strokeWidth="2.6" />
          </g>
          <circle cx="-2.800" cy="-12.400" r="2.700" fill="#fff1cf" />
        </g>
        {/* flowers at the foot of the wall, in the light */}
        <g>
          {range(150).map((i) => {
            const x = 292 + (i % 75) * 3.5 + spread(i, 321) * 5;
            const y = 266 - (i < 75 ? 7 + (x - 292) * 0.045 : 0) - spread(i, 322) * 4;
            return <path key={i} d="M0 2C-5 -3 -4.500 -13 0 -19 4.500 -13 5 -3 0 2Z" transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1((spread(i, 323) - 0.5) * 96)}) scale(${r1(0.7 + spread(i, 327) * 0.5)})`} fill={i % 5 === 2 ? '#3a2270' : 'url(#kdw-d-leaf)'} />;
          })}
          {range(46).map((i) => {
            const x = 304 + spread(i, 324) * 246;
            return <circle key={i} cx={r1(x)} cy={r1(258 - spread(i, 325) * (10 + (x - 300) * 0.07))} r={r1(1.1 + spread(i, 326) * 1.5)} fill={['#ffe08a', '#ffb3d1', '#fff'][i % 3]} opacity="0.95" />;
          })}
        </g>
      </Pic>
      <Pic className="kd-s-w-dawn">
        <defs><radialGradient id="kdw-d-breath">{stops([[0, '#fffbe6', 0.85], [0.4, '#ffe3a0', 0.35], [1, '#ffd27a', 0]])}</radialGradient></defs>
        <ellipse cx="474" cy="114" rx="96" ry="92" fill="url(#kdw-d-breath)" style={{ transformOrigin: '474px 114px' }} />
      </Pic>
    </>
  );
}
