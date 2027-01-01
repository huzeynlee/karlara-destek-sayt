/*
 * The Deaf community's own days (the "world" family, world.tsx): World Hearing Day, the International Day of
 * Sign Languages and the International Week of the Deaf. All three are drawn in light: rings, waves, woven
 * ribbons, a horizon of joined lights. A rule of this project: no hands, fingers or signs are drawn, only light
 * that meets and joins.
 */
import { Glow, Pic, range, r1, spread, Stars, stops } from './world-kit.tsx';

/* ---- 3 March, World Hearing Day: sound becoming light ---- */
const MID = 356;
const SHORE = 168;
/** The bars of a spoken sound: a swell in the middle with the quick rise and fall of syllables */
const bars = range(51).map((i) => {
  const x = 44 + i * 9.6;
  const u = (x - MID) / (x < MID ? 190 : 128); // the picture ends sooner on the right
  const swell = Math.exp(-u * u * 1.5);
  const beat = 0.42 + 0.34 * Math.abs(Math.sin(i * 0.62)) + 0.3 * Math.abs(Math.sin(i * 1.37 + 1));
  return { x, h: r1(4 + 98 * swell * beat * (0.75 + spread(i, 5) * 0.4)) };
});

export function Esitme() {
  const spectrum = stops([[0, '#6a5cff'], [0.3, '#b04dff'], [0.52, '#ff4fa0'], [0.74, '#ff9150'], [1, '#ffd66b']]);
  return (
    <>
      <Pic>
        <defs>
          <linearGradient id="kdw-e-hue" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="540" y2="0">{spectrum}</linearGradient>
          <linearGradient id="kdw-e-up" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2={SHORE}>{stops([[0, '#fff', 0.85], [0.35, '#fff', 0.2], [1, '#fff', 0]])}</linearGradient>
          <linearGradient id="kdw-e-sea" gradientUnits="userSpaceOnUse" x1="0" y1={SHORE} x2="0" y2="300">{stops([[0, '#5a2a86'], [0.3, '#2c1a5e'], [1, '#0d0a2c']])}</linearGradient>
          <linearGradient id="kdw-e-in" gradientUnits="userSpaceOnUse" x1="-300" y1="0" x2="200" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <linearGradient id="kdw-e-sink" gradientUnits="userSpaceOnUse" x1="0" y1={SHORE} x2="0" y2="250">{stops([[0, '#fff', 0.62], [1, '#fff', 0]])}</linearGradient>
          <mask id="kdw-e-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-e-in)" /></mask>
          <mask id="kdw-e-r" maskUnits="userSpaceOnUse" x="-100" y={SHORE} width="760" height="200"><rect x="-100" y={SHORE} width="760" height="200" fill="url(#kdw-e-sink)" /></mask>
          <clipPath id="kdw-e-sky"><rect x="-640" y="-300" width="1300" height={300 + SHORE} /></clipPath>
          <radialGradient id="kdw-e-orb" cx="0.5" cy="0.5" r="0.5">{stops([[0, '#fffdf3'], [0.55, '#fff0c0'], [0.85, '#ffc98a'], [1, '#ff9a86']])}</radialGradient>
        </defs>
        <Stars count={40} salt={8} y={[0, 90]} color="#e6dcff" />
        {/* rings of sound in the sky, turning to light as they widen */}
        <g clipPath="url(#kdw-e-sky)">
          <Glow id="kdw-e-dawn" x={MID} y={SHORE} r={250} ry={170} color="#ff6f9f" strength={0.62} />
          {range(9).map((i) => (
            <circle key={i} cx={MID} cy={SHORE} r={r1(40 + i * 21 + i * i * 1.6)} fill="none" stroke="url(#kdw-e-hue)" strokeWidth={r1(3 - i * 0.24)} opacity={r1(0.8 - i * 0.075)} />
          ))}
          <circle cx={MID} cy={SHORE} r="27" fill="url(#kdw-e-orb)" />
        </g>
        <rect x="-640" y={SHORE} width="1300" height="460" fill="url(#kdw-e-sea)" mask="url(#kdw-e-m)" />
        {/* the sound itself, standing on the water like a city of light, and its reflection */}
        <g strokeLinecap="round">
          <g stroke="url(#kdw-e-hue)">
            {bars.map((b) => <path key={b.x} d={`M${b.x} ${SHORE - 2}V${r1(SHORE - 2 - b.h)}`} strokeWidth="9" opacity="0.16" />)}
            {bars.map((b) => <path key={b.x} d={`M${b.x} ${SHORE - 2}V${r1(SHORE - 2 - b.h)}`} strokeWidth="4.6" />)}
          </g>
          <g stroke="url(#kdw-e-up)">{bars.map((b) => <path key={b.x} d={`M${b.x} ${SHORE - 2}V${r1(SHORE - 2 - b.h)}`} strokeWidth="2" />)}</g>
          <g mask="url(#kdw-e-r)" stroke="url(#kdw-e-hue)">
            {bars.map((b, i) =>
              // broken by the small waves
              range(Math.ceil(b.h / 5)).map((k) => <path key={`${i}-${k}`} d={`M${r1(b.x - 2.4 + Math.sin(k * 1.3 + i * 0.5) * (0.6 + k * 0.16))} ${r1(SHORE + 3 + k * 3.6)}h4.8`} strokeWidth="1.7" opacity={r1(0.95 - (k % 3) * 0.2)} />),
            )}
          </g>
        </g>
        <path d={`M-200 ${SHORE}H660`} stroke="#ffd9e6" strokeOpacity="0.5" mask="url(#kdw-e-m)" />
        {/* the same rings on the water */}
        <g fill="none" stroke="#ffd7b8">
          {range(7).map((i) => <ellipse key={i} cx={MID} cy={214} rx={r1(22 + i * 27 + i * i * 2.4)} ry={r1((22 + i * 27 + i * i * 2.4) * 0.17)} strokeWidth={r1(2 - i * 0.18)} opacity={r1(0.75 - i * 0.09)} />)}
        </g>
        <ellipse cx={MID} cy="214" rx="13" ry="2.6" fill="#fff6dc" />
      </Pic>
      {/* one ring at a time opens over the rest */}
      <Pic className="kd-s-w-rings">
        <g clipPath="url(#kdw-e-sky)" fill="none" stroke="#fff3df" strokeWidth="2">
          {range(3).map((i) => <circle key={i} cx={MID} cy={SHORE} r="200" style={{ '--i': i, transformOrigin: `${MID}px ${SHORE}px` } as React.CSSProperties} />)}
        </g>
      </Pic>
    </>
  );
}

/* ---- 23 September, International Day of Sign Languages: waves of light that meet and interweave ---- */
/** The path the three waves follow together, from far on the left to close on the right; `t` from 0 to 1 */
const along = (t: number) => {
  const x = -260 + 880 * t;
  const y = 236 - 120 * t ** 1.25 - 26 * Math.sin(t * 3.1);
  return [x, y, 5 + 66 * t ** 1.7] as const;
};
const turn = (t: number) => Math.PI * 2 * 3.1 * (1 - (1 - t) ** 1.28);
const STEPS = 220;
const strandTone = [
  { id: 'a', lines: '#eafffb', edge: '#b9fff4' },
  { id: 'b', lines: '#fff6d8', edge: '#ffeeb0' },
  { id: 'c', lines: '#dbe9ff', edge: '#bcd6ff' },
];
/** Each wave cut where it changes from passing under to passing over, as in a braid */
const woven = range(3).flatMap((w) => {
  const phase = (Math.PI * 2 * w) / 3;
  const pieces: { w: number; over: boolean; from: number; to: number }[] = [];
  let start = 0;
  let over = Math.sin(2 * (turn(0) + phase)) > 0;
  for (let i = 1; i <= STEPS; i++) {
    const now = Math.sin(2 * (turn(i / STEPS) + phase)) > 0;
    if (now !== over || i === STEPS) {
      pieces.push({ w, over, from: start, to: i });
      start = i;
      over = now;
    }
  }
  return pieces.map((p) => {
    // `k` from -1 to 1 runs across the ribbon
    const line = (k: number, cut = 0) => {
      const pts: string[] = [];
      const trim = Math.round((p.to - p.from) * cut);
      for (let i = Math.max(0, p.from + trim - (cut ? 0 : 1)); i <= Math.min(STEPS, p.to - trim + (cut ? 0 : 1)); i++) {
        const t = i / STEPS;
        const [x, y, amp] = along(t);
        const s = turn(t) + phase;
        // the ribbon turns as it goes: thin at the outer bends, wide where it crosses the others
        const half = amp * (0.15 + 0.25 * Math.cos(s) ** 2);
        pts.push(`${r1(x - amp * 0.06 * Math.sin(s))} ${r1(y + amp * Math.sin(s) + k * half)}`);
      }
      return pts;
    };
    const up = line(-1);
    const low = line(1).reverse();
    return {
      ...p,
      body: `M${up.join('L')}L${low.join('L')}Z`,
      shade: `M${line(-1.25, 0.2).join('L')}L${line(1.25, 0.2).reverse().join('L')}Z`,
      edges: `M${up.join('L')}M${low.join('L')}`,
      core: `M${line(0).join('L')}`,
      lines: [-0.86, -0.7, -0.52, -0.33, -0.12, 0.1, 0.3, 0.5, 0.68, 0.85].map((k) => `M${line(k).join('L')}`).join(''),
    };
  });
});
const sparks = range(44).map((i) => {
  const t = 0.34 + spread(i, 15) * 0.64;
  const [x, y, amp] = along(t);
  return { x: r1(x + (spread(i, 16) - 0.5) * 60), y: r1(y + (spread(i, 17) - 0.5) * amp * 3.4), r: r1(0.5 + spread(i, 18) ** 3 * 2.2), o: r1(0.35 + spread(i, 19) * 0.65) };
});

export function IsareDilleri() {
  return (
    <>
      <Pic>
        <defs>
          <linearGradient id="kdw-i-a" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="540" y2="0">{stops([[0, '#0a6f86', 0], [0.3, '#0d93a0', 0.85], [0.7, '#19cfc4'], [1, '#7ff5e4']])}</linearGradient>
          <linearGradient id="kdw-i-b" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="540" y2="0">{stops([[0, '#a8690a', 0], [0.3, '#d08a14', 0.85], [0.7, '#ffbd35'], [1, '#ffe38c']])}</linearGradient>
          <linearGradient id="kdw-i-c" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="540" y2="0">{stops([[0, '#123d8f', 0], [0.3, '#1b52b8', 0.85], [0.7, '#2f7df0'], [1, '#86b7ff']])}</linearGradient>
          <linearGradient id="kdw-i-in" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="240" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <radialGradient id="kdw-i-ray" gradientUnits="userSpaceOnUse" cx="440" cy="120" r="400">{stops([[0, '#e6fffb', 0.34], [0.5, '#bffbf2', 0.14], [1, '#bffbf2', 0]])}</radialGradient>
          <filter id="kdw-i-haze" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2" /></filter>
          <filter id="kdw-i-soft" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
          <mask id="kdw-i-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-i-in)" /></mask>
        </defs>
        {/* light from where the three meet */}
        <Glow id="kdw-i-sun" x={440} y={120} r={250} ry={200} color="#9ffcf0" strength={0.6} />
        <g mask="url(#kdw-i-m)">
          <g fill="url(#kdw-i-ray)" filter="url(#kdw-i-haze)">
            {range(22).map((i) => {
              const a = (i / 22) * Math.PI * 2 + spread(i, 25) * 0.2;
              const w = 0.018 + spread(i, 26) * 0.05;
              return <path key={i} d={`M440 120L${r1(440 + Math.cos(a - w) * 430)} ${r1(120 + Math.sin(a - w) * 430)}L${r1(440 + Math.cos(a + w) * 430)} ${r1(120 + Math.sin(a + w) * 430)}Z`} opacity={r1(0.3 + spread(i, 28) * 0.7)} />;
            })}
          </g>
          {[false, true].map((over) => (
            <g key={String(over)}>
              {over && <g filter="url(#kdw-i-soft)" opacity="0.5">{woven.filter((p) => p.over).map((p) => <path key={`${p.w}-${p.from}`} d={p.shade} fill="#03264a" />)}</g>}
              {woven.filter((p) => p.over === over).map((p) => (
                <g key={`${p.w}-${p.from}`} fill="none" strokeLinejoin="round">
                  <path d={p.body} fill={`url(#kdw-i-${strandTone[p.w].id})`} />
                  <path d={p.core} stroke={strandTone[p.w].lines} strokeWidth="9" opacity="0.1" />
                  <path d={p.core} stroke={strandTone[p.w].lines} strokeWidth="4" opacity="0.14" />
                  <path d={p.lines} stroke={strandTone[p.w].lines} strokeWidth="0.55" opacity="0.5" />
                  <path d={p.edges} stroke={strandTone[p.w].edge} strokeWidth="1.2" opacity="0.95" />
                </g>
              ))}
            </g>
          ))}
          {/* the light they make together lies over them too */}
          <Glow id="kdw-i-core" x={434} y={128} r={120} ry={84} color="#f2fffc" strength={0.5} />
        </g>
      </Pic>
      {/* sparks of the light, in three groups that glimmer in turn */}
      <Pic className="kd-s-w-twinkle">
        {range(3).map((g) => (
          <g key={g} fill="#fff" style={{ '--i': g } as React.CSSProperties}>
            {sparks.filter((_, i) => i % 3 === g).map((s) => <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />)}
          </g>
        ))}
      </Pic>
    </>
  );
}

/* ---- International Week of the Deaf: a wide horizon of many lights joining ---- */
const WORLD = { x: 340, y: 1770, r: 1620 };
const ground = (x: number) => WORLD.y - Math.sqrt(WORLD.r ** 2 - (x - WORLD.x) ** 2);
/** Towns of light on the curve: nearer ones lower and larger */
const towns = range(15).map((i) => {
  const x = -120 + i * 46 + (spread(i, 31) - 0.5) * 26;
  const near = spread(i, 32);
  return { x: r1(x), y: r1(ground(x) + 8 + near * 52), s: 0.5 + near * 0.8 };
});
const streets = towns.flatMap((t, k) =>
  range(Math.round(14 + t.s * 12)).map((i) => {
    const a = spread(i, k * 3 + 40) * Math.PI * 2;
    const d = spread(i, k * 3 + 41) ** 1.6 * 44 * t.s;
    return { x: r1(t.x + Math.cos(a) * d * 1.5), y: r1(Math.max(t.y + Math.sin(a) * d * 0.3, ground(t.x + Math.cos(a) * d * 1.5) + 2)), r: r1(0.4 + spread(i, k * 3 + 42) ** 2 * 1.2), o: r1(0.35 + spread(i, k + 43) * 0.65), warm: spread(i, k + 44) > 0.62 };
  }),
);
/** Who is joined to whom: neighbours, and wider arcs over them */
const joins = [[3, 5], [4, 7], [5, 8], [6, 9], [7, 10], [8, 11], [9, 12], [10, 13], [11, 14], [3, 8], [6, 12], [5, 11], [8, 14], [2, 4], [1, 3], [9, 11], [7, 9], [10, 12], [4, 12]].map(([a, b], i) => {
  const [p, q] = [towns[a], towns[b]];
  const lift = Math.abs(q.x - p.x) * (0.42 + spread(i, 47) * 0.16);
  const c: [number, number] = [(p.x + q.x) / 2, (p.y + q.y) / 2 - lift];
  const t = 0.3 + spread(i, 48) * 0.4;
  const at = (k: 0 | 1, from: number, to: number) => r1((1 - t) ** 2 * from + 2 * t * (1 - t) * c[k] + t * t * to);
  return { d: `M${p.x} ${p.y}Q${r1(c[0])} ${r1(c[1])} ${q.x} ${q.y}`, x: at(0, p.x, q.x), y: at(1, p.y, q.y), wide: Math.abs(b - a) > 3 };
});

export function KarlarHeftesi() {
  return (
    <>
      <Pic>
        <defs>
          <radialGradient id="kdw-k-air" gradientUnits="userSpaceOnUse" cx={WORLD.x} cy={WORLD.y} r={WORLD.r + 130}>
            {stops([[0.9, '#37e0d8', 0], [0.922, '#4ff0e2', 0.75], [0.9262, '#c9fff7', 0.95], [0.935, '#35cfd6', 0.5], [0.96, '#1b7fc2', 0.2], [1, '#1b5fb0', 0]])}
          </radialGradient>
          <radialGradient id="kdw-k-land" gradientUnits="userSpaceOnUse" cx={WORLD.x} cy={WORLD.y} r={WORLD.r}>{stops([[0.93, '#030c22'], [0.975, '#07224a'], [0.993, '#0f5283'], [1, '#48d6d8']])}</radialGradient>
          <linearGradient id="kdw-k-in" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="220" y2="0">{stops([[0, '#000'], [1, '#fff']])}</linearGradient>
          <mask id="kdw-k-m" maskUnits="userSpaceOnUse" x="-640" y="-200" width="1300" height="900"><rect x="-640" y="-200" width="1300" height="900" fill="url(#kdw-k-in)" /></mask>
          <linearGradient id="kdw-k-arc" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="230">{stops([[0, '#eafffb'], [0.5, '#6ff2e6', 0.9], [1, '#2aa9d8', 0.35]])}</linearGradient>
          <radialGradient id="kdw-k-node">{stops([[0, '#fff'], [0.18, '#eafffb', 0.95], [0.4, '#63efe2', 0.42], [1, '#31cfe0', 0]])}</radialGradient>
          <radialGradient id="kdw-k-gold">{stops([[0, '#fff'], [0.18, '#fff3cd', 0.95], [0.4, '#ffc95c', 0.42], [1, '#ffb52e', 0]])}</radialGradient>
        </defs>
        <Stars count={90} salt={27} y={[0, 150]} color="#dff6ff" />
        <g mask="url(#kdw-k-m)">
          <circle cx={WORLD.x} cy={WORLD.y} r={WORLD.r + 130} fill="url(#kdw-k-air)" />
          <circle cx={WORLD.x} cy={WORLD.y} r={WORLD.r} fill="url(#kdw-k-land)" />
          {/* the coming day, where all the lights lead */}
          <Glow id="kdw-k-day" x={392} y={151} r={200} ry={64} color="#d8fff8" strength={0.9} />
          <g>{streets.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.warm ? '#ffd98a' : '#a9fbf2'} opacity={s.o} />)}</g>
          <g fill="none" stroke="url(#kdw-k-arc)" strokeLinecap="round">
            {joins.map((j) => <path key={j.d} d={j.d} strokeWidth="5" opacity="0.13" />)}
            {joins.map((j) => <path key={j.d} d={j.d} strokeWidth={j.wide ? 1.5 : 1.1} opacity={j.wide ? 0.95 : 0.75} />)}
          </g>
          {towns.map((t, i) => <circle key={t.x} cx={t.x} cy={t.y} r={r1(9 + t.s * 9)} fill={`url(#kdw-k-${i % 4 === 1 ? 'gold' : 'node'})`} />)}
        </g>
      </Pic>
      <Pic className="kd-s-w-twinkle">
        {range(3).map((g) => (
          <g key={g} style={{ '--i': g } as React.CSSProperties}>
            {joins.filter((_, i) => i % 3 === g).map((j) => <circle key={j.d} cx={j.x} cy={j.y} r="7" fill={`url(#kdw-k-${g === 1 ? 'gold' : 'node'})`} />)}
          </g>
        ))}
      </Pic>
    </>
  );
}
