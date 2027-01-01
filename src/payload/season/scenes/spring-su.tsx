/*
 * Water Tuesday (Su çərşənbəsi): a moonlit stream coming down from the hills. A clay jug lies on a mossy rock
 * and pours back into it; rings spread where the water falls, and the first snowdrops stand on the bank.
 */
import { along, Frame, line, r1, range, rnd, taper, tuft, vars, type Pt } from './spring-parts.tsx';

const ID = 'kd-s-su';
const url = (n: string) => `url(#${ID}-${n})`;

const jug = 'M-19-122C-17-112-12-108-12-98-13-84-45-80-45-50-45-26-30-14-22-5-20 3-10 5 0 5S20 3 22-5C30-14 45-26 45-50 45-80 13-84 12-98 12-108 17-112 19-122Z';
const river =
  'M319 131C300 141 262 146 284 157 306 168 236 182 160 196 40 218-160 226-330 236V290H474C506 268 476 244 440 232 396 217 412 196 398 182 386 169 346 162 350 148 352 140 343 135 342 131Z';

/** The moon's path on the water: thin lenses of light, wider and further apart as they come closer */
const glints = range(44).map((i) => {
  const t = Math.pow(i / 43, 1.25);
  const y = 134 + t * 142;
  const w = 3 + t * 30 * (0.5 + rnd(i, 1));
  return { x: 331 - Math.sin(t * 5) * 12 - t * 22 + (rnd(i, 2) - 0.5) * (8 + t * 92), y, w, h: 0.5 + t * 1.5, k: i % 4, o: 0.9 - t * 0.35 };
});
const lens = (x: number, y: number, w: number, h: number) => `M${r1(x - w)} ${r1(y)}Q${r1(x)} ${r1(y - h * 1.6)} ${r1(x + w)} ${r1(y)}Q${r1(x)} ${r1(y + h * 1.6)} ${r1(x - w)} ${r1(y)}Z`;

/** Willow strands hanging into the picture, each a thin line with its first narrow leaves */
const strands: Pt[][] = [
  [[604, -6], [598, 40], [602, 92], [592, 142]],
  [[586, -6], [580, 30], [584, 66], [577, 102]],
  [[568, -6], [560, 22], [563, 48], [556, 74]],
  [[548, -6], [538, 16], [540, 38], [532, 56]],
  [[524, -6], [514, 10], [513, 24], [506, 38]],
  [[500, -6], [490, 4], [488, 14], [482, 22]],
];

const Snowdrop = ({ x, y, h, a }: { x: number; y: number; h: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M-7 0C-9-${h * 0.4}-8-${h * 0.6}-12-${h * 0.8}-5-${h * 0.6}-3-${h * 0.3}-2 0ZM6 0C8-${h * 0.4} 9-${h * 0.5} 13-${h * 0.66} 6-${h * 0.55} 3-${h * 0.3} 2 0Z`} fill="#2f8f6a" />
    <path d={`M0 0C-1-${h * 0.6} 0-${h} 7-${h} 11-${h} 12-${h - 4} 12-${h - 7}`} stroke="#6cc79a" strokeWidth="1.5" fill="none" />
    <g transform={`translate(12 ${-h + 6})`}>
      <path d="M0 0C-7 3-8 11-6 16-2 13 0 8 0 0ZM0 0C7 3 8 11 6 16 2 13 0 8 0 0Z" fill="#dff3ff" />
      <path d="M0 0C-4 5-4 13 0 18 4 13 4 5 0 0Z" fill="#fff" />
      <circle r="2.4" fill="#7fd0a0" />
    </g>
  </g>
);

export function Su() {
  return (
    <Frame day="su">
      <defs>
        <radialGradient id={`${ID}-halo`}><stop offset="0" stopColor="#eaf8ff" stopOpacity="0.7" /><stop offset="0.25" stopColor="#a8dcf5" stopOpacity="0.32" /><stop offset="0.6" stopColor="#6fc0e6" stopOpacity="0.1" /><stop offset="1" stopColor="#6fc0e6" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-moon`} cx="0.4" cy="0.36" r="0.7"><stop offset="0" stopColor="#fffdf2" /><stop offset="0.6" stopColor="#f0efdc" /><stop offset="1" stopColor="#c9d6da" /></radialGradient>
        <linearGradient id={`${ID}-far`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86a8" /><stop offset="1" stopColor="#5fa9c2" /></linearGradient>
        <linearGradient id={`${ID}-mid`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c5577" /><stop offset="1" stopColor="#2f7996" /></linearGradient>
        <linearGradient id={`${ID}-bank`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14566a" /><stop offset="0.5" stopColor="#0a3446" /><stop offset="1" stopColor="#051d2c" /></linearGradient>
        <linearGradient id={`${ID}-water`} gradientUnits="userSpaceOnUse" x1="0" y1="130" x2="0" y2="280"><stop offset="0" stopColor="#d5f2fb" /><stop offset="0.22" stopColor="#6ec0da" /><stop offset="0.6" stopColor="#1f7fa4" /><stop offset="1" stopColor="#0c4c70" /></linearGradient>
        <radialGradient id={`${ID}-shine`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(316 214) scale(150 90)"><stop offset="0" stopColor="#d9f6ff" stopOpacity="0.55" /><stop offset="1" stopColor="#d9f6ff" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-clay`} x1="0" x2="1"><stop offset="0" stopColor="#5b2413" /><stop offset="0.3" stopColor="#a34c25" /><stop offset="0.62" stopColor="#e39256" /><stop offset="0.8" stopColor="#f6bb84" /><stop offset="1" stopColor="#b9602f" /></linearGradient>
        <linearGradient id={`${ID}-pour`} gradientUnits="userSpaceOnUse" x1="0" y1="138" x2="0" y2="232"><stop offset="0" stopColor="#c8efff" stopOpacity="0.95" /><stop offset="0.6" stopColor="#8fd8f5" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0.95" /></linearGradient>
        <linearGradient id={`${ID}-rock`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#7fa6b4" /><stop offset="0.35" stopColor="#41687a" /><stop offset="1" stopColor="#112b3b" /></linearGradient>
        <radialGradient id={`${ID}-mare`}><stop offset="0" stopColor="#93a9b6" stopOpacity="0.55" /><stop offset="0.55" stopColor="#9fb3bd" stopOpacity="0.34" /><stop offset="1" stopColor="#a9bac2" stopOpacity="0" /></radialGradient>
        <clipPath id={`${ID}-disc`}><circle cx="330" cy="58" r="33" /></clipPath>
        <clipPath id={`${ID}-jug`}><path d={jug} /></clipPath>
      </defs>

      {/* sky: stars, the moon */}
      {range(34).map((i) => (
        <circle key={i} className={i % 3 === 0 ? 'kd-s-su__star' : undefined} style={vars({ '--i': i })} cx={r1(70 + rnd(i, 1) * 520)} cy={r1(6 + rnd(i, 2) * 92)} r={r1(0.5 + rnd(i, 3) * 1.1)} fill="#e6f6ff" fillOpacity={r1(0.4 + rnd(i, 4) * 0.6)} />
      ))}
      <circle className="kd-s-su__halo" cx="330" cy="58" r="128" fill={url('halo')} />
      <circle cx="330" cy="58" r="33" fill={url('moon')} />
      {/* its dark plains, uneven on purpose: spots in a row would read as a face */}
      <g clipPath={url('disc')} fill={url('mare')}>
        {([[317, 46, 17, 13, -30], [309, 60, 11, 12, 10], [330, 41, 11, 8, 20], [343, 55, 10, 8, 30], [350, 66, 8, 7, 0], [326, 68, 9, 6, -10], [338, 79, 7, 4, 10]] as const).map(([x, y, a, b, t], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} transform={`rotate(${t} ${x} ${y})`} />)}
      </g>
      <g fill="#fff"><circle cx="322" cy="83" r="1.7" fillOpacity="0.7" /><circle cx="352" cy="44" r="1.2" fillOpacity="0.6" /><circle cx="306" cy="74" r="1.1" fillOpacity="0.6" /><circle cx="333" cy="55" r="1.1" fillOpacity="0.5" /></g>
      <circle cx="330" cy="58" r="32.4" fill="none" stroke="#fffef4" strokeOpacity="0.7" strokeWidth="1" />

      {/* hills in three depths, a thin mist between them */}
      <path d="M-330 156C-180 152-60 132 20 124 80 122 120 122 160 110 210 97 244 116 290 118 330 120 372 92 424 88 470 84 520 110 620 96V160H-330Z" fill={url('far')} fillOpacity="0.55" />
      <path d="M-330 164C-200 156-40 138 20 140 70 142 110 138 150 130 214 119 262 128 312 133 352 130 384 118 440 112 500 105 560 122 620 116V190H-330Z" fill={url('mid')} />
      <path d="M60 146C160 138 240 128 330 131 430 126 520 132 620 128V144C520 140 420 146 330 142 240 146 160 148 60 146Z" fill="#cdeefa" fillOpacity="0.2" />
      <path d="M-330 168C-180 150-20 164 130 148 220 138 270 134 322 131H342C410 134 470 130 620 142V290H-330Z" fill={url('bank')} />

      {/* the stream with the moon on it */}
      <path d={river} fill={url('water')} />
      <path d={river} fill={url('shine')} />
      <path d="M319 131C300 141 262 146 284 157 306 168 236 182 160 196 40 218-160 226-330 236M342 131C343 135 352 140 350 148 346 162 386 169 398 182 412 196 396 217 440 232 476 244 506 268 474 290" fill="none" stroke="#d6f4ff" strokeOpacity="0.45" strokeWidth="1.2" />
      {[0, 1, 2, 3].map((k) => (
        <path key={k} className="kd-s-su__glint" style={vars({ '--i': k })} d={glints.filter((g) => g.k === k).map((g) => lens(g.x, g.y, g.w, g.h)).join('')} fill="#f4fcff" fillOpacity="0.85" />
      ))}
      <path d={range(9).map((i) => lens(60 + i * 24 + rnd(i, 6) * 20, 226 + rnd(i, 7) * 46, 18 + rnd(i, 8) * 26, 0.8)).join('')} fill="#9fdcf2" fillOpacity="0.4" />

      {/* reeds in the near corner */}
      <g className="kd-s-su__reeds">
        {range(11).map((i) => {
          const x = 134 + i * 9 + rnd(i, 21) * 6;
          const top: Pt = [x + (rnd(i, 22) - 0.35) * 34, 196 - rnd(i, 23) * 42];
          return (
            <g key={i}>
              <path d={taper([[x, 286], [x + 1, 240], top], (t) => 2.6 - t * 1.8, 10)} fill="#06222f" />
              {i % 3 === 1 && <ellipse cx={r1(top[0])} cy={r1(top[1] + 6)} rx="3" ry="11" transform={`rotate(8 ${r1(top[0])} ${r1(top[1])})`} fill="#123243" stroke="#8fc9de" strokeOpacity="0.5" strokeWidth="0.7" />}
              <path d={taper([[x + 2, 286], [x + 8, 250], [x + 22 + rnd(i, 24) * 12, 214 + rnd(i, 25) * 22]], (t) => 4 - t * 3.8, 10)} fill="#0a3040" />
            </g>
          );
        })}
      </g>

      {/* rings where the water falls */}
      <g transform="translate(419 236)">
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} className="kd-s-su__ring" style={vars({ '--i': i })} rx={18 + i * 17} ry={4.6 + i * 4.4} fill="none" stroke="#eafaff" strokeWidth={1.8 - i * 0.25} strokeOpacity={0.9 - i * 0.18} />
        ))}
      </g>

      {/* rocks with moss, and the jug resting on them */}
      <path d="M440 290C434 262 448 240 470 236 480 214 512 206 538 210 566 206 600 214 620 222V290Z" fill={url('rock')} />
      <path d="M470 236C480 214 512 206 538 210 566 206 600 214 620 222V232C596 224 566 220 540 222 512 220 490 226 478 240 464 244 452 250 445 262 446 246 456 238 470 236Z" fill="#3f8f76" />
      <path d="M474 232C486 214 512 207 538 211 562 207 592 212 618 221" stroke="#b8f0da" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
      <path d="M500 246C512 252 520 264 518 284M560 236C556 250 566 262 590 268" stroke="#0b2231" strokeOpacity="0.6" strokeWidth="1.6" fill="none" />
      <ellipse cx="520" cy="216" rx="52" ry="8" fill="#04161f" fillOpacity="0.55" />
      <g transform="translate(566 190) rotate(-66)">
        <path d="M12-104C38-122 62-98 41-66" fill="none" stroke="#6e2e17" strokeWidth="10" strokeLinecap="round" />
        <path d="M13-106C38-123 59-99 42-69" fill="none" stroke="#f0aa72" strokeWidth="4" strokeLinecap="round" />
        <path d={jug} fill={url('clay')} />
        <g clipPath={url('jug')} fill="none">
          <path d="M-50-74C-20-62 20-62 50-74M-50-69C-20-57 20-57 50-69M-50-34C-20-22 20-22 50-34M-26-7C-10-2 10-2 26-7" stroke="#ffe0b8" strokeOpacity="0.75" strokeWidth="1.7" />
          <path d={range(11).map((i) => { const u = (i - 5) / 5; const y = -53 + (1 - u * u) * 9; return `M${r1(u * 44 - 4.4)} ${r1(y)}l4.4-7 4.4 7-4.4 7Z`; }).join('')} stroke="#ffe0b8" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M-14-106C-4-102 6-102 14-106M-13-100C-4-96 6-96 13-100" stroke="#ffe0b8" strokeOpacity="0.6" strokeWidth="1.3" />
        </g>
        {/* moonlight along the shoulder, the blue of the night on the shaded belly */}
        <path d={taper([[12.4, -99], [15, -89], [28, -79], [41, -66], [44.4, -48], [41, -30]], (t) => Math.sin(Math.pow(t, 0.8) * Math.PI) * 2.6 + 0.2, 24)} fill="#eefaff" fillOpacity="0.92" />
        <path d={taper([[-34, -75], [-40.4, -58], [-39.6, -38], [-30, -21], [-19, -8]], (t) => Math.sin(t * Math.PI) * 2.6, 20)} fill="#7cc4e2" fillOpacity="0.38" />
        <ellipse cy="-122" rx="19" ry="6" fill="#f0a76c" />
        <ellipse cy="-122.6" rx="15" ry="4.2" fill="#3a140a" />
        <ellipse cx="-3" cy="-122" rx="11" ry="3" fill="#a9e4fa" />
      </g>
      <g>
        <path d={taper([[459, 139], [448, 147], [433, 166], [423, 200], [419, 236]], (t) => 5 + Math.min(1, t * 7) * 9 - Math.sin(t * Math.PI) * 4 + t * 4, 30)} fill={url('pour')} />
        <path className="kd-s-su__run" d="M446 150C437 160 430 176 425 202L421 232M441 157C431 172 424 192 419 230M436 162C427 178 420 202 415 232" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="16 9 5 11" />
        <ellipse cx="419" cy="235" rx="18" ry="4.4" fill="#f4fdff" fillOpacity="0.85" />
        {range(11).map((i) => (
          <circle key={i} className="kd-s-su__drop" style={vars({ '--i': i, '--dx': `${r1((rnd(i, 31) - 0.5) * 26)}px` })} cx={r1(419 + (rnd(i, 32) - 0.5) * 44)} cy={r1(229 - rnd(i, 33) * 22)} r={r1(1 + rnd(i, 34) * 1.5)} fill="#f2fcff" />
        ))}
      </g>

      {/* grass at the foot of the rock, where the snowdrops stand */}
      <path d={range(13).map((i) => tuft(446 + i * 13 + rnd(i, 61) * 6, 286, 13 + rnd(i, 62) * 13, 6, (rnd(i, 63) - 0.5) * 0.3, 2.2, i)).join('')} fill="#14564f" />
      <path d={range(10).map((i) => tuft(452 + i * 17 + rnd(i, 64) * 6, 288, 11 + rnd(i, 65) * 10, 5, (rnd(i, 66) - 0.5) * 0.3, 1.9, i + 30)).join('')} fill="#3a9a78" />
      <Snowdrop x={458} y={278} h={34} a={-8} />
      <Snowdrop x={488} y={284} h={50} a={2} />
      <Snowdrop x={546} y={280} h={34} a={4} />
      <Snowdrop x={572} y={286} h={52} a={-3} />

      {/* willow */}
      <g className="kd-s-su__willow">
        {strands.map((s, k) => (
          <g key={k}>
            <path d={line(s, 14)} fill="none" stroke="#5f8f4f" strokeWidth="1.1" />
            <path
              d={along(s, 10 + (5 - k) * 3).slice(1).map(([x, y], i) => { const d = i % 2 ? 1 : -1; const l = 13 + rnd(i, k + 40) * 6; return `M${r1(x)} ${r1(y)}q${r1(d * 5.4)} ${r1(l * 0.42)} ${r1(d * 3.6)} ${r1(l)}q${r1(-d * 3.8)} ${r1(-l * 0.45)} ${r1(-d * 3.6)} ${r1(-l)}Z`; }).join('')}
              fill={k % 2 ? '#8fcf6e' : '#b9ea8c'}
            />
          </g>
        ))}
      </g>
    </Frame>
  );
}
