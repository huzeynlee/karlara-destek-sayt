/*
 * Earth Tuesday (Torpaq çərşənbəsi, the last one): ploughed soil at dawn. Furrows run to the rising sun, rows of
 * young shoots stand on them, and in front three seedlings open their first leaves with dew on them.
 */
import { Frame, r1, range, rnd, vars, wisp } from './spring-parts.tsx';

const ID = 'kd-s-torpaq';
const url = (n: string) => `url(#${ID}-${n})`;

/** The point on the horizon where the furrows meet, under the sun */
const VX = 408;
const VY = 150;
/** x of a furrow line number k at height y; lines spread evenly along the card's lower edge */
const fx = (k: number, y: number) => VX + k * 62 * ((y - VY) / 130);
/** A band of ground between lines a and b, from the horizon to below the card */
const band = (a: number, b: number) => `M${VX + a * 1.2} ${VY}L${VX + b * 1.2} ${VY}L${r1(fx(b, 292))} 292L${r1(fx(a, 292))} 292Z`;
const rows = range(23).map((i) => i - 13);

/** A seedling with two open leaves, rising out of its own small mound; the light comes from behind, so the leaves
    glow. `old` is a few days further: a second, higher pair of leaves */
const Shoot = ({ x, y, s, a, i, old }: { x: number; y: number; s: number; a: number; i: number; old?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="3" rx="32" ry="6.4" fill="#1c0a06" fillOpacity="0.6" />
    <path d="M-27 4C-24-4-14-8-5-9 4-10 17-8 24-1 28 2 28 5 23 6H-22C-27 6-29 6-27 4Z" fill="#4a2012" />
    <g className="kd-s-torpaq__shoot" style={vars({ '--i': i })}>
      <g transform={`rotate(${a})`}>
        <path d="M-2.9 2C-2.4-18-3.4-34-1.2-52L1.6-52C1.4-34 2.9-18 3.1 2Z" fill={url('stem')} />
        <path d="M0.4 0C1-18 0-36 0.8-50" stroke="#f0ffb0" strokeOpacity="0.55" strokeWidth="0.9" fill="none" />
        {old && (
          <>
            <path d="M-1.3-50C-1.4-62-0.8-74 0.4-86L2-86C1.8-72 1.6-60 1.5-50Z" fill={url('stem')} />
            <path d="M1-84C-4-96-17-103-32-99-29-88-15-80 1-84Z" fill={url('leafL')} /><path d="M1-84C5-98 18-108 35-106 34-93 18-82 1-84Z" fill={url('leafR')} />
            <path d="M1-84C-9-90-20-95-30-98M1-84C12-92 23-100 33-105" stroke="#f4ffc0" strokeOpacity="0.8" strokeWidth="1" fill="none" />
            <path d="M1-84C-3-91-1-99 3-103 7-97 5-90 1-84Z" fill="#e4fa92" />
          </>
        )}
        <path d="M0-50C-6-66-26-78-50-74-46-56-24-42 0-50Z" fill={url('leafL')} />
        {/* the half of the leaf that is turned away from the light */}
        <path d="M0-50C-16-58-32-66-50-74-46-56-24-42 0-50Z" fill="#2f7a26" fillOpacity="0.32" />
        <path d="M0-50C-16-58-32-66-47-72" stroke="#f4ffc0" strokeOpacity="0.85" strokeWidth="1.3" fill="none" />
        <path d="M-12-56C-16-64-22-69-28-72M-22-61C-28-60-34-62-40-66M-14-57C-20-52-26-52-32-55" stroke="#f4ffc0" strokeOpacity="0.45" strokeWidth="0.8" fill="none" />
        <path d="M0-50C4-70 24-86 52-82 50-62 26-44 0-50Z" fill={url('leafR')} />
        <path d="M0-50C16-60 34-72 52-82 50-62 26-44 0-50Z" fill="#2f7a26" fillOpacity="0.28" />
        <path d="M0-50C16-60 34-72 49-80" stroke="#f4ffc0" strokeOpacity="0.85" strokeWidth="1.3" fill="none" />
        <path d="M13-58C16-68 22-75 30-79M24-65C31-64 38-67 44-72M15-59C22-54 30-55 36-60" stroke="#f4ffc0" strokeOpacity="0.45" strokeWidth="0.8" fill="none" />
        {!old && <path d="M0-50C-5-60-3-72 2-78 7-70 6-60 0-50Z" fill="#d9f57c" />}
        <g className="kd-s-torpaq__dew" style={vars({ '--i': i })}>
          <circle cx="-31" cy="-61" r="3.2" fill="#fff" fillOpacity="0.55" /><circle cx="-32" cy="-62.2" r="1.2" fill="#fff" />
          <circle cx="33" cy="-63" r="2.7" fill="#fff" fillOpacity="0.55" /><circle cx="32.2" cy="-64" r="1" fill="#fff" />
        </g>
      </g>
    </g>
    {/* the front of the mound: crumbs of earth pushed aside, lit on top, hiding the foot of the stem */}
    <path d="M-25 5C-22-1-14-3-9-3.4-5-6 1-5.6 4-3 10-4.4 19-2 24 3 27 6 24 8.4 18 8.4H-18C-25 8.4-28 8-25 5Z" fill={url('clod')} />
    <path d="M-15-1.6C-11-3.6-8-3-6-1.4M3-1.8C7-3.4 12-2.6 15-.4M-21 4C-18 1.8-14 1.8-12 3.4M-3 3C1 .8 6 1.4 8 3.6" stroke="#eda35c" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </g>
);

export function Torpaq() {
  return (
    <Frame day="torpaq">
      <defs>
        <radialGradient id={`${ID}-dawn`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform={`translate(${VX} 132) scale(340 170)`}><stop offset="0" stopColor="#fff0b8" stopOpacity="0.98" /><stop offset="0.2" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="0.5" stopColor="#ff9f5a" stopOpacity="0.42" /><stop offset="1" stopColor="#f0705a" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-sun`}><stop offset="0" stopColor="#fffdf0" /><stop offset="0.7" stopColor="#ffefb0" /><stop offset="1" stopColor="#ffd873" /></radialGradient>
        <radialGradient id={`${ID}-ray`} gradientUnits="userSpaceOnUse" cx={VX} cy="132" r="260"><stop offset="0.12" stopColor="#fff3c0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-h1`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9705a" /><stop offset="1" stopColor="#f5b27a" /></linearGradient>
        <linearGradient id={`${ID}-h2`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4638" /><stop offset="1" stopColor="#d98752" /></linearGradient>
        <linearGradient id={`${ID}-soil`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a85a2c" /><stop offset="0.3" stopColor="#6e331b" /><stop offset="1" stopColor="#2e120b" /></linearGradient>
        <linearGradient id={`${ID}-lit`} gradientUnits="userSpaceOnUse" x1="0" y1={VY} x2="0" y2="285"><stop offset="0" stopColor="#ffcf86" /><stop offset="0.25" stopColor="#d98646" /><stop offset="0.7" stopColor="#8c4722" /><stop offset="1" stopColor="#5c2a16" /></linearGradient>
        <linearGradient id={`${ID}-dark`} gradientUnits="userSpaceOnUse" x1="0" y1={VY} x2="0" y2="285"><stop offset="0" stopColor="#8a4526" /><stop offset="0.3" stopColor="#4a1f12" /><stop offset="1" stopColor="#1e0a07" /></linearGradient>
        <linearGradient id={`${ID}-clod`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b0662f" /><stop offset="0.5" stopColor="#5f2c17" /><stop offset="1" stopColor="#2c110a" /></linearGradient>
        <linearGradient id={`${ID}-stem`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b6e35a" /><stop offset="0.8" stopColor="#7fb64a" /><stop offset="1" stopColor="#5c8a36" /></linearGradient>
        <linearGradient id={`${ID}-leafL`} x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4f9c2e" /><stop offset="0.5" stopColor="#8fd143" /><stop offset="1" stopColor="#d3f274" /></linearGradient>
        <linearGradient id={`${ID}-leafR`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#5aa832" /><stop offset="0.5" stopColor="#a2dd4c" /><stop offset="1" stopColor="#e6f98c" /></linearGradient>
        <radialGradient id={`${ID}-haze`}><stop offset="0" stopColor="#ffe3b8" stopOpacity="0.6" /><stop offset="0.6" stopColor="#ffdcae" stopOpacity="0.2" /><stop offset="1" stopColor="#ffdcae" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-mist`} x1="0" x2="1"><stop offset="0" stopColor="#ffe3b8" stopOpacity="0" /><stop offset="0.5" stopColor="#ffe3b8" stopOpacity="0.6" /><stop offset="1" stopColor="#ffe3b8" stopOpacity="0" /></linearGradient>
      </defs>

      {/* dawn: the glow, the rays, the sun, thin clouds */}
      <rect x="40" y="0" width="600" height="280" fill={url('dawn')} />
      <g className="kd-s-torpaq__rays" fill={url('ray')}>
        {range(15).map((i) => { const a = Math.PI + ((i + 0.5) / 15) * Math.PI; const w = 0.035 + rnd(i, 1) * 0.04; return <path key={i} d={`M${VX} 132L${r1(VX + Math.cos(a - w) * 280)} ${r1(132 + Math.sin(a - w) * 280)}L${r1(VX + Math.cos(a + w) * 280)} ${r1(132 + Math.sin(a + w) * 280)}Z`} />; })}
      </g>
      <circle cx={VX} cy="128" r="36" fill={url('sun')} />
      <g fill={url('mist')}>
        {([[176, 62, 210, 11, 4], [440, 42, 210, 11, 9], [110, 104, 200, 8, 13], [474, 90, 180, 8, 18]] as const).map(([x, y, w, h, k]) => <path key={k} d={wisp(x, y, w, h, k)} />)}
      </g>

      {/* hills with trees along the field's edge, and morning mist */}
      <path d="M-330 158C-180 150-40 128 80 130 160 118 230 128 310 138 360 142 420 142 470 134 530 120 570 112 620 110V176H-330Z" fill={url('h1')} />
      <path d="M-330 164C-160 160 20 150 130 146 220 140 300 148 400 149 480 150 550 140 620 134V180H-330Z" fill={url('h2')} />
      <path d={range(26).map((i) => { const x = 118 + i * 8 + rnd(i, 5) * 5; const r = 3 + rnd(i, 6) * 5; return `M${r1(x - r)} 151a${r1(r)} ${r1(r * 1.2)} 0 0 1 ${r1(r * 2)} 0Z`; }).concat(range(18).map((i) => { const x = 478 + i * 8 + rnd(i, 7) * 5; const r = 3 + rnd(i, 8) * 6; return `M${r1(x - r)} 151a${r1(r)} ${r1(r * 1.2)} 0 0 1 ${r1(r * 2)} 0Z`; })).join('')} fill="#5b2a26" />

      {/* the field */}
      <path d="M-330 166C-200 158-60 151 60 150H640V290H-330Z" fill={url('soil')} />
      {rows.map((k) => (
        <g key={k}>
          <path d={band(k, k + 0.52)} fill={url('lit')} fillOpacity={k < -8 ? 0.35 : 0.95} />
          <path d={band(k + 0.52, k + 1)} fill={url('dark')} fillOpacity={k < -8 ? 0.35 : 0.95} />
        </g>
      ))}
      {/* crumbs of earth: dark under, lit on top */}
      {[['#2a100a', 0], ['#c0763c', 1]].map(([fill, up]) => (
        <path
          key={fill}
          d={range(190).map((i) => { const t = Math.pow(rnd(i, 11), 0.7); const y = VY + 8 + t * 130; const x = 40 + rnd(i, 12) * 580; const w = 0.8 + t * 4.4 * (0.5 + rnd(i, 13)); return `M${r1(x - w)} ${r1(y - +up * w * 0.4)}a${r1(w)} ${r1(w * 0.62)} 0 1 1 ${r1(w * 2)} 0Z`; }).join('')}
          fill={String(fill)} fillOpacity={up ? 0.55 : 0.7}
        />
      ))}
      {/* rows of young shoots, smaller towards the horizon */}
      {[0, 1].map((p) => (
        <path
          key={p}
          d={rows.filter((k) => k > -9).flatMap((k) => range(9).map((j) => {
            const t = Math.pow((j + 1) / 10, 1.7);
            const y = VY + 6 + t * 128;
            const x = fx(k + 0.26, y) + (rnd(j, k + 40) - 0.5) * 3 * t;
            /* gaps in the row, and none beside the buttons */
            if (rnd(j, k + 60) < 0.12 || x < 150) return '';
            const s = (1.4 + t * 15) * (0.72 + rnd(j, k + 50) * 0.5);
            const d = p ? 1 : -1;
            const up = s * (0.95 + rnd(j, k + 70 + p) * 0.5);
            return `M${r1(x)} ${r1(y)}C${r1(x)} ${r1(y - up * 0.7)} ${r1(x + d * s * 0.3)} ${r1(y - up * 0.95)} ${r1(x + d * s * 0.95)} ${r1(y - up * 1.15)} ${r1(x + d * s * 0.95)} ${r1(y - up * 0.5)} ${r1(x + d * s * 0.4)} ${r1(y - up * 0.3)} ${r1(x)} ${r1(y)}Z`;
          })).join('')}
          fill={p ? '#b9e65a' : '#6fb53a'}
        />
      ))}
      <ellipse className="kd-s-torpaq__mist" cx="380" cy="153" rx="300" ry="13" fill={url('haze')} />

      <Shoot x={262} y={268} s={0.86} a={-5} i={0} />
      <Shoot x={536} y={264} s={0.78} a={5} i={1} old />
      <Shoot x={408} y={271} s={1.36} a={1} i={2} />

      {/* light caught in the air */}
      {range(14).map((i) => <circle key={i} className="kd-s-torpaq__mote" style={vars({ '--i': i })} cx={r1(190 + rnd(i, 31) * 400)} cy={r1(70 + rnd(i, 32) * 130)} r={r1(0.9 + rnd(i, 33) * 1.3)} fill="#fff4c4" fillOpacity="0.9" />)}
    </Frame>
  );
}
