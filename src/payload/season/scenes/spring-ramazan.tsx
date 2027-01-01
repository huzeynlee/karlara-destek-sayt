/*
 * Ramazan: a calm night over the old city of Baku. A thin crescent, lanterns with coloured glass hanging into the
 * picture, and below them the old skyline lit from the ground: the Maiden Tower, a low dome with its portal, a
 * round minaret of the Shirvan kind with one balcony, and the fortress wall with its gate.
 */
import { Frame, r1, range, rnd, vars } from './spring-parts.tsx';

const ID = 'kd-s-ramazan';
const url = (n: string) => `url(#${ID}-${n})`;

const spark = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
/** A low pointed dome on its drum: centre x, foot y, half width, height */
const dome = (x: number, y: number, w: number, h: number) =>
  `M${x - w} ${y}C${r1(x - w * 1.04)} ${r1(y - h * 0.5)} ${r1(x - w * 0.42)} ${r1(y - h * 0.82)} ${x} ${y - h}C${r1(x + w * 0.42)} ${r1(y - h * 0.82)} ${r1(x + w * 1.04)} ${r1(y - h * 0.5)} ${x + w} ${y}Z`;
/** A pointed arch: centre x, sill y, half width, height */
const arch = (x: number, y: number, w: number, h: number) =>
  `M${x - w} ${y}V${r1(y - h * 0.55)}C${x - w} ${r1(y - h * 0.8)} ${r1(x - w * 0.4)} ${r1(y - h * 0.92)} ${x} ${y - h}C${r1(x + w * 0.4)} ${r1(y - h * 0.92)} ${x + w} ${r1(y - h * 0.8)} ${x + w} ${r1(y - h * 0.55)}V${y}Z`;
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

/** A hanging lantern: chain length, size, glass colour */
function Lantern({ x, l, s, glass, i }: { x: number; l: number; s: number; glass: string; i: number }) {
  return (
    <g transform={`translate(${x} -6)`}>
      <g className="kd-s-ramazan__lantern" style={vars({ '--i': i })}>
        <path d={`M0 0V${l}`} stroke="#e9bd6a" strokeWidth="1.3" strokeDasharray="3.4 1.8" />
        <g transform={`translate(0 ${l}) scale(${s})`}>
          <circle className="kd-s-ramazan__glow" style={vars({ '--i': i })} cy="44" r="74" fill={url('glow')} />
          <circle cy="2" r="4" fill="none" stroke={url('brass')} strokeWidth="2" />
          <path d="M-3 6H3C4 11 9 13 13 18 15 21 17 22 18 25H-18C-17 22-15 21-13 18-9 13-4 11-3 6Z" fill={url('brass')} />
          <path d="M-20 25H20V29.5H-20Z" fill={url('brass')} />
          <path d="M-16.5 29.5H16.5L22 54 12 72H-12L-22 54Z" fill={url(glass)} />
          <path d="M-16.5 29.5H16.5L22 54 12 72H-12L-22 54Z" fill={url('candle')} />
          {/* ribs and the cut pattern of the metal */}
          <path d="M-16.5 29.5-22 54-12 72M16.5 29.5 22 54 12 72M-6 29.5-7.6 54-4.4 72M6 29.5 7.6 54 4.4 72M-22 54H22" fill="none" stroke="#a5702a" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M0 34 4 42 0 50-4 42ZM-12 35-9 42-13 50-16 43ZM12 35 9 42 13 50 16 43ZM0 57 3.4 62.5 0 68-3.4 62.5ZM-12 57-8.6 61-9.6 67-13 62ZM12 57 8.6 61 9.6 67 13 62Z" fill="none" stroke="#ffe7b0" strokeOpacity="0.85" strokeWidth="1" />
          <path d="M-13 72H13L9 77H-9Z" fill={url('brass')} />
          <path d="M-3 77H3C3 82 1.4 84 0 90-1.4 84-3 82-3 77Z" fill={url('brass')} />
          <path d="M-14 20C-8 14-5 12-3 8" stroke="#fff6d8" strokeOpacity="0.8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

/** None inside the moon's own disc: its dark side hides them */
const stars = range(52).filter((i) => Math.hypot(60 + rnd(i, 11) * 540 - 262, 6 + rnd(i, 12) * 150 - 72) > 48);
/** Small warm windows; the far ones are only points */
const windows = range(30).map((i) => ({ x: 130 + rnd(i, 1) * 480, y: 206 + rnd(i, 2) * 30, k: i }));

export function Ramazan() {
  return (
    <Frame day="ramazan">
      <defs>
        <radialGradient id={`${ID}-halo`}><stop offset="0" stopColor="#ffeab0" stopOpacity="0.5" /><stop offset="0.35" stopColor="#d9b8ff" stopOpacity="0.2" /><stop offset="1" stopColor="#a58cff" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-moon`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.5" stopColor="#ffe7a2" /><stop offset="1" stopColor="#f0b95a" /></linearGradient>
        <radialGradient id={`${ID}-glow`}><stop offset="0" stopColor="#ffd27a" stopOpacity="0.6" /><stop offset="0.4" stopColor="#ffae50" stopOpacity="0.2" /><stop offset="1" stopColor="#ff9a40" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${ID}-candle`} cx="0.5" cy="0.6" r="0.55"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffe08a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffc860" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${ID}-brass`} x1="0" x2="1"><stop offset="0" stopColor="#8a5520" /><stop offset="0.3" stopColor="#f5cf7e" /><stop offset="0.55" stopColor="#c98d3c" /><stop offset="0.75" stopColor="#ffe3a0" /><stop offset="1" stopColor="#7c481a" /></linearGradient>
        {[['amber', '#ffb13c', '#d9641c'], ['teal', '#39c9c0', '#136c8c'], ['rose', '#ff7d9a', '#a42a6c']].map(([n, a, b]) => (
          <linearGradient key={n} id={`${ID}-${n}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={b} /><stop offset="0.5" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        ))}
        <linearGradient id={`${ID}-far`} gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="280"><stop offset="0" stopColor="#4b3f98" /><stop offset="1" stopColor="#7a5fae" /></linearGradient>
        {/* stone lit from the ground */}
        <linearGradient id={`${ID}-stone`} gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="262"><stop offset="0" stopColor="#2b2168" /><stop offset="0.45" stopColor="#523a82" /><stop offset="0.8" stopColor="#a8697c" /><stop offset="1" stopColor="#f0ae72" /></linearGradient>
        <linearGradient id={`${ID}-round`} x1="0" x2="1"><stop offset="0" stopColor="#0f0a35" stopOpacity="0.65" /><stop offset="0.4" stopColor="#ffdca0" stopOpacity="0.16" /><stop offset="1" stopColor="#0f0a35" stopOpacity="0.72" /></linearGradient>
        <linearGradient id={`${ID}-dome`} x1="0" x2="1"><stop offset="0" stopColor="#231a5e" /><stop offset="0.38" stopColor="#7c62bc" /><stop offset="1" stopColor="#1c1450" /></linearGradient>
        <linearGradient id={`${ID}-warm`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb650" /><stop offset="1" stopColor="#ffe7a0" /></linearGradient>
        <linearGradient id={`${ID}-wall`} gradientUnits="userSpaceOnUse" x1="0" y1="244" x2="0" y2="282"><stop offset="0" stopColor="#1a1248" /><stop offset="1" stopColor="#0b0728" /></linearGradient>
      </defs>

      {/* stars and the crescent */}
      {stars.map((i) => (
        <circle key={i} className={i % 3 === 0 ? 'kd-s-ramazan__star' : undefined} style={vars({ '--i': i })} cx={r1(60 + rnd(i, 11) * 540)} cy={r1(6 + rnd(i, 12) * 150)} r={r1(0.5 + rnd(i, 13) * 1)} fill="#f3eaff" fillOpacity={r1(0.35 + rnd(i, 14) * 0.6)} />
      ))}
      {([[150, 118, 6], [322, 26, 5], [500, 44, 6], [214, 132, 4.5], [398, 112, 4]] as const).map(([x, y, r], i) => <path key={i} className="kd-s-ramazan__star" style={vars({ '--i': i * 2 })} d={spark(x, y, r)} fill="#fff4d0" />)}
      <circle className="kd-s-ramazan__halo" cx="286" cy="74" r="124" fill={url('halo')} />
      <g transform="rotate(-24 262 72)">
        <path d="M262 34A38 38 0 1 0 262 110 46 46 0 0 1 262 34Z" transform="matrix(-1 0 0 1 524 0)" fill={url('moon')} />
      </g>

      {/* the far city climbing the hill */}
      <path
        d={`M-330 262C-200 250-20 246 100 236V230H120V222H138V232H150V214H166V226H180V216H196V222H210V206H226V214H330V208H350V216H362V200H380V210H470V204H486V212H520V198H536V208H552V192H574V204H590V196H620V290H-330Z ${dome(188, 216, 10, 13)} ${dome(543, 198, 9, 12)} ${box(524, 158, 6, 44)} ${dome(527, 158, 4, 7)} ${box(522.6, 166, 8.8, 2.4)} ${dome(338, 208, 9, 11)} ${box(158, 176, 5.4, 44)} ${dome(160.7, 176, 3.6, 6)} ${box(156.6, 184, 8.2, 2.2)}`}
        fill={url('far')} fillOpacity="0.62"
      />
      <path d={windows.map(({ x, y }) => box(r1(x), r1(y), 2.2, 3.2)).join('')} fill="#ffd27c" fillOpacity="0.85" />

      {/* the Maiden Tower: a round body with its solid wing, ringed with courses of stone */}
      <path d="M292 152C302 150 312 153 314 158V262H286V152Z" fill={url('stone')} />
      <path d="M292 152C302 150 312 153 314 158V262H286V152Z" fill="#0f0a35" fillOpacity="0.45" />
      <path d="M230 150C244 142 284 142 298 150V262H230Z" fill={url('stone')} />
      <path d={range(15).map((i) => `M230 ${156 + i * 5.2}C246 ${150 + i * 5.2} 282 ${150 + i * 5.2} 298 ${156 + i * 5.2}`).join('')} stroke="#150e42" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <path d="M230 150C244 142 284 142 298 150V262H230Z" fill={url('round')} />
      <path d={`${arch(256, 180, 2.6, 9)}${arch(274, 200, 2.6, 9)}${arch(252, 222, 2.6, 9)}`} fill={url('warm')} />
      <path d="M230 150C244 142 284 142 298 150" stroke="#cdb6ff" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />

      {/* the mosque: side rooms, portal with a pointed arch, drum and dome */}
      <path d={box(346, 214, 142, 48)} fill={url('stone')} />
      <path d={dome(364, 214, 14, 17)} fill={url('dome')} />
      <path d={dome(470, 214, 14, 17)} fill={url('dome')} />
      <path d={`${box(384, 184, 66, 32)}`} fill={url('stone')} />
      <path d={`${box(384, 184, 66, 32)}`} fill={url('round')} />
      <path d={range(7).map((i) => arch(390 + i * 9, 206, 2.3, 13)).join('')} fill={url('warm')} fillOpacity="0.9" />
      <path d={dome(417, 184, 36, 52)} fill={url('dome')} />
      <path d="M393 176C394 158 408 150 417 136M441 176C440 158 426 150 417 136" stroke="#d9c6ff" strokeOpacity="0.35" strokeWidth="1" fill="none" />
      <path d="M384.6 172C386 158 403 146 417 132" stroke="#e6d6ff" strokeOpacity="0.8" strokeWidth="1.3" fill="none" />
      <path d="M416 133 417 118 418 133Z" fill="#f3cd80" /><circle cx="417" cy="127" r="2" fill="#f3cd80" />
      <path d={box(392, 208, 50, 54)} fill={url('stone')} />
      <path d={`${box(392, 208, 50, 54)}`} fill="#1a1150" fillOpacity="0.25" />
      <path d={arch(417, 262, 16, 46)} fill="#1a1046" />
      <path d={arch(417, 262, 12.5, 40)} fill={url('warm')} />
      <path d={arch(417, 262, 6, 25)} fill="#5c2a4a" fillOpacity="0.75" />
      <path d="M395 211.5H439V215H395Z" fill="none" stroke="#ffe0ae" strokeOpacity="0.5" strokeWidth="0.9" />
      <path d={[356, 370, 458, 472].map((x) => arch(x, 250, 4, 19)).join('')} fill={url('warm')} fillOpacity="0.92" />
      <path d="M346 214H384M450 214H488" stroke="#cdb6ff" strokeOpacity="0.45" strokeWidth="1" />

      {/* the minaret: a plain round shaft, a balcony on carved corbels, a short top with a small dome */}
      <path d="M498 128H516V262H498Z" fill={url('stone')} />
      <path d="M498 128H516V262H498Z" fill={url('round')} />
      <path d="M501.5 92H512.5V122H501.5Z" fill={url('stone')} /><path d="M501.5 92H512.5V122H501.5Z" fill={url('round')} />
      <path d={dome(507, 92, 7, 12)} fill={url('dome')} />
      <path d="M506.5 81 507 72 507.5 81Z" fill="#f3cd80" /><circle cx="507" cy="77.4" r="1.3" fill="#f3cd80" />
      <path d="M492 116H522V121H492Z" fill="#6b4f94" /><path d="M492 116H522" stroke="#e6d6ff" strokeOpacity="0.75" strokeWidth="1" />
      <path d="M492 121H522L516 132H498Z" fill="#3a2b78" />
      <path d="M494 121 497 126 500 121 503.5 126 507 121 510.5 126 514 121 517 126 520 121M499 127 502 131 505 127 509 131 512 127 515 131" stroke="#d9b8a0" strokeOpacity="0.7" strokeWidth="0.9" fill="none" />
      <path d={arch(507, 114, 2.4, 11)} fill={url('warm')} />
      <path d="M498 150H516M498 153H516" stroke="#ffe0ae" strokeOpacity="0.35" strokeWidth="0.9" />

      {/* the fortress wall with its gate, closest to us */}
      <path
        d={`M-330 262C-200 258 0 254 120 252V246H620V290H-330Z ${range(37).map((i) => `M${122 + i * 13.6} 247V241C${122 + i * 13.6} 236.6 ${131 + i * 13.6} 236.6 ${131 + i * 13.6} 241V247Z`).join('')} M524 290V230C524 226 528 224 532 224H584C588 224 592 226 592 230V290Z ${range(5).map((i) => `M${526 + i * 13.6} 226V219C${526 + i * 13.6} 214 ${535 + i * 13.6} 214 ${535 + i * 13.6} 219V226Z`).join('')}`}
        fill={url('wall')}
      />
      <ellipse cx="558" cy="275" rx="46" ry="7" fill={url('glow')} />
      <path d={arch(558, 273, 14, 37)} fill={url('warm')} />
      <path d={arch(558, 273, 14, 37)} fill="none" stroke="#7a589c" strokeWidth="2.6" />
      <path d="M546 273V256M552 273V240M558 273V237M564 273V240M570 273V256" stroke="#a8642c" strokeOpacity="0.5" strokeWidth="1" />
      <path d="M120 250H523M593 250H620" stroke="#8a72c8" strokeOpacity="0.5" strokeWidth="1" />
      <path d={range(40).map((i) => `M${r1(130 + rnd(i, 31) * 400)} ${r1(256 + rnd(i, 32) * 20)}h${r1(5 + rnd(i, 33) * 9)}`).join('')} stroke="#4a3a88" strokeOpacity="0.55" strokeWidth="1" />

      <Lantern x={352} l={40} s={0.78} glass="teal" i={0} />
      <Lantern x={458} l={16} s={0.72} glass="rose" i={1} />
      <Lantern x={560} l={54} s={1.08} glass="amber" i={2} />
    </Frame>
  );
}
