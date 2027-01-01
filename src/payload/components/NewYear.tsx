'use client';

/*
 * New Year theme of the admin panel, every year from 20 December to 5 January on the editor's own clock:
 * a winter-night welcome card with a garland of lights and the coming year, gentle snow on the dashboard,
 * and a greeting line. Nothing to switch on or off: it starts and ends by itself each year.
 *   NewYearSeason: marks <html data-kd-newyear> and draws the snow (mounted by ThemeToggle, on every page;
 *                  the snow itself shows on the dashboard only, custom.scss)
 *   NewYearGreeting: the line in the welcome card (mounted by Welcome)
 * On 31 December a live countdown to midnight, and a line for the Day of Solidarity of World Azerbaijanis
 * (also 31 December). At midnight, and whenever the dashboard opens on 1 January, fireworks over the card.
 * Preview in development: add ?kd-tarix=2026-12-31 (any date) or ?kd-tarix=2026-12-31T23:59:40 (date and
 * time; the clock then runs on from there) to the address.
 * Motion: transform and opacity only; with reduced motion the snow and the twinkling stop.
 * Styles: custom.scss (.kd-ny, .kd-snow, html[data-kd-newyear]).
 */
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/** Preview offset: in development ?kd-tarix=YYYY-MM-DD[THH:MM[:SS]] moves the clock; read once per page */
let offset: number | null = null;
function previewOffset() {
  if (offset !== null) return offset;
  offset = 0;
  if (process.env.NODE_ENV === 'development') {
    const demo = new URLSearchParams(window.location.search).get('kd-tarix');
    const m = demo?.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (m) {
      const [y, mo, d, h = '0', mi = '0', se = '0'] = m.slice(1);
      offset = new Date(+y, +mo - 1, +d, +h, +mi, +se).getTime() - Date.now();
    }
  }
  return offset;
}

/** The editor's clock (also used by season/Season) */
export function clientToday() {
  return new Date(Date.now() + previewOffset());
}

/** The year being welcomed, or null outside 20 December to 5 January */
export function newYearOf(d: Date): number | null {
  const m = d.getMonth();
  const date = d.getDate();
  if (m === 11 && date >= 20) return d.getFullYear() + 1;
  if (m === 0 && date <= 5) return d.getFullYear();
  return null;
}

/** Another day's look is being previewed (?kd-tema=…, season/Season.tsx): the New Year steps aside */
const usePreviewing = () => useSearchParams().has('kd-tema');

const az = (n: number, unit: string) => `${n} ${unit}`;
const text = {
  az: {
    before: 'Yeni iliniz mübarək! Qarşıdan gələn il hamımıza sağlamlıq və uğur gətirsin.',
    after: 'Yeni iliniz mübarək! Yeni ildə hamımıza sağlamlıq və uğur arzulayırıq.',
    left: (h: number, m: number, s: number) =>
      `Yeni ilə ${h ? `${az(h, 'saat')} ${az(m, 'dəqiqə')}` : m ? `${az(m, 'dəqiqə')} ${az(s, 'saniyə')}` : az(s, 'saniyə')} qaldı`,
    solidarity: '31 dekabr həm də Dünya Azərbaycanlılarının Həmrəyliyi Günüdür.',
  },
  en: {
    before: 'Happy New Year! May the coming year bring us all health and success.',
    after: 'Happy New Year! Wishing us all health and success this year.',
    left: (h: number, m: number, s: number) => `${h ? `${h} h ${m} min` : m ? `${m} min ${s} s` : `${s} s`} to the New Year`,
    solidarity: '31 December is also the Day of Solidarity of World Azerbaijanis.',
  },
  ru: {
    before: 'С наступающим Новым годом! Пусть он принесёт всем здоровье и успех.',
    after: 'С Новым годом! Желаем всем здоровья и успехов в новом году.',
    left: (h: number, m: number, s: number) => `До Нового года ${h ? `${h} ч ${m} мин` : m ? `${m} мин ${s} с` : `${s} с`}`,
    solidarity: '31 декабря также День солидарности азербайджанцев мира.',
  },
};

const FLAKES = 28;

export function NewYearSeason() {
  const previewing = usePreviewing();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const year = newYearOf(clientToday());
    if (!year || previewing) return setOn(false);
    document.documentElement.dataset.kdNewyear = String(year);
    setOn(true);
    return () => {
      delete document.documentElement.dataset.kdNewyear;
    };
  }, [previewing]);
  if (!on) return null;
  return createPortal(
    <div className="kd-snow" aria-hidden>
      {Array.from({ length: FLAKES }, (_, i) => (
        <i key={i} style={{ '--i': i, '--x': `${(i * 37) % 100}%`, '--s': `${4 + ((i * 7) % 6)}px`, '--d': `${9 + ((i * 5) % 8)}s` } as React.CSSProperties} />
      ))}
    </div>,
    document.body,
  );
}

export function NewYearGreeting({ lang }: { lang: keyof typeof text }) {
  const [now, setNow] = useState<Date | null>(null);
  const [fireworks, setFireworks] = useState(0);
  const previewing = usePreviewing();

  useEffect(() => {
    const first = clientToday();
    setFireworks(0);
    if (!newYearOf(first) || previewing) return setNow(null);
    setNow(first);
    // Opened on 1 January: fireworks once on arrival
    if (first.getMonth() === 0 && first.getDate() === 1) setFireworks(1);
    // On 31 December the countdown ticks every second; at midnight it turns into fireworks
    if (first.getMonth() !== 11 || first.getDate() !== 31) return;
    const tick = window.setInterval(() => {
      const d = clientToday();
      setNow(d);
      if (d.getMonth() === 0) {
        setFireworks((n) => n + 1);
        window.clearInterval(tick);
      }
    }, 1000);
    return () => window.clearInterval(tick);
  }, [previewing]);

  if (!now) return null;
  const year = newYearOf(now)!;
  const t = text[lang];
  const eve = now.getMonth() === 11 && now.getDate() === 31;
  const left = Math.max(0, Math.ceil((new Date(now.getFullYear() + 1, 0, 1).getTime() - now.getTime()) / 1000));

  return (
    <>
      <span className="kd-ny__garland" aria-hidden>
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </span>
      <span className="kd-ny__year" aria-hidden>
        {year}
      </span>
      <span className="kd-ny__sky" aria-hidden>
        <span className="kd-ny__moon" />
        <Sleigh />
      </span>
      {fireworks > 0 && (
        <span className="kd-ny__fireworks" key={fireworks} aria-hidden>
          {[0, 1, 2, 3, 4].map((b) => (
            <span key={b} className="kd-ny__burst" style={{ '--b': b } as React.CSSProperties}>
              {Array.from({ length: 14 }, (_, i) => (
                <i key={i} style={{ '--a': `${i * (360 / 14)}deg` } as React.CSSProperties} />
              ))}
            </span>
          ))}
        </span>
      )}
      <p className="kd-ny">
        <span aria-hidden>🎄</span> {now.getMonth() === 11 ? t.before : t.after}
      </p>
      {eve && (
        <>
          {/* Visible ticking text, read out once a minute at most: aria-live stays off the seconds */}
          <p className="kd-ny__countdown">
            <span aria-hidden>⏳</span> {t.left(Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60)}
          </p>
          <p className="kd-ny__note">{t.solidarity}</p>
        </>
      )}
    </>
  );
}

/**
 * One reindeer in flight, facing right, in an 80 x 50 box: body, neck and head with ear and muzzle, a short
 * tail, branched antlers and jointed legs. Two gaits (stretched and gathered), so the team does not move as one.
 */
function Reindeer({ x, y, gait }: { x: number; y: number; gait: 0 | 1 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M12 24C14 18 26 17 36 18 42 18 48 17 52 19 56 21 58 27 56 32 52 36 44 36 36 35 28 35 18 35 14 31 11 29 11 26 12 24Z" />
      <path d="M47 21C51 15 55 10 59 7 61 5 64 4 66 6L74 8C77 9 77.5 12 74.5 12.5L67 13.5C64 15.5 61 21 58 28Z" />
      <path d="M61 7 55 3.5 60 9Z" />
      <path d="M13 22C10 19 7 18 5 17 6 21 9 24 12 26Z" />
      <path
        d="M62 6C60 1 58-3 55-6M58.6-1 54.5-1.5M56.5-4.2 57-8.5M64.5 5C65.5 0 66.5-3 69.5-6.5M66.3-1.2 70.5-1.6M67.8-4.3 66.8-8.6"
        fill="none"
        strokeWidth="1.7"
      />
      {gait === 0 ? (
        <path d="M53 30 61 36 71 36.5M50 32 54 40 49 45.5M17 29 9 34 1 33.5M22 33 18 41 24 45.5" fill="none" strokeWidth="2.6" />
      ) : (
        <path d="M53 30 60 39 68 42M49 32 57 37 65 36M17 30 11 38 4 41M22 33 13 36 6 34" fill="none" strokeWidth="2.6" />
      )}
      {/* collar with a bell */}
      <path d="M54 19.5 59.5 26" fill="none" strokeWidth="3.4" />
      <circle cx="58" cy="29" r="2" />
    </g>
  );
}

const team: Array<[number, number, 0 | 1]> = [
  [140, 30, 0],
  [214, 18, 1],
  [288, 28, 0],
  [362, 14, 1],
];

/**
 * Santa's sleigh with four reindeer, as a dark silhouette crossing the moon of the winter card, flying left so the
 * sleigh is on the moon and the team leads out into the sky (drawn facing right, mirrored by the group). Drawn here
 * (no image file): Santa in his hat and coat, beard and raised arm on the reins, a full sack with presents,
 * a sleigh with curled scrolls and runners, the team in two gaits. A folk figure of the season; no sign
 * language and no person of the Association.
 */
function Sleigh() {
  return (
    <svg className="kd-ny__sleigh" viewBox="0 -12 450 112" focusable="false">
      <g transform="matrix(-1 0 0 1 450 0)" fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.6">
        {/* reins, from Santa's hand past each pair of antlers to the leader */}
        <path d={`M93 26 ${team.map(([x, y]) => `${x + 57} ${y + 25}`).join(' ')}`} fill="none" strokeWidth="1" />
        {team.map(([x, y, gait]) => (
          <Reindeer key={x} x={x} y={y} gait={gait} />
        ))}
        {/* the sack, full, with a present and a candy cane looking out */}
        <path d="M20 46C12 32 17 18 31 15 37 14 42 18 41 23 47 27 48 37 46 46Z" />
        <path d="M24 16 26 5 37 7 35 18Z" />
        <path d="M25 9.5 36 11.5M30.5 6 29.5 17" fill="none" stroke="var(--kd-ny-card, #1a3768)" strokeWidth="1.2" />
        <path d="M40 18C39 9 45 6 49 10" fill="none" strokeWidth="2.6" />
        {/* Santa: coat with a belt, beard, head, hat with its bobble trailing back, arm raised to the reins */}
        <path d="M49 46C45 32 50 22 61 21 72 20 79 28 77 46Z" />
        <path d="M50 37 77 36" fill="none" stroke="var(--kd-ny-card, #1a3768)" strokeWidth="1.4" />
        <circle cx="64" cy="14" r="6.2" />
        <path d="M59 15C58 23 63 29 70 25 73 21 72 16 69 15Z" />
        <path d="M56.5 11.5H71.5V9H56.5Z" strokeWidth="1.4" />
        <path d="M57 9.5C58 3.5 64 1.5 70 5 66 3 58 3 51 7.5L49.5 11Z" />
        <circle cx="48.5" cy="11.5" r="2.8" />
        <path d="M71 30C78 28 85 27 91 25.5" fill="none" strokeWidth="4.4" />
        <circle cx="92.5" cy="25.5" r="3" />
        {/* the sleigh: body with a scrolled back and a curled front, two struts and the runner */}
        <path d="M10 54C10 46 16 42 24 44H98C106 44 110 48 110 54V61C110 69 102 73 94 73H30C18 73 10 66 10 54Z" />
        <path d="M24 44C18 31 5 31 5 41 5 47 12 49 15 45" fill="none" strokeWidth="3.2" />
        <path d="M110 54C118 52 122 46 118 41.5 115 38.5 110.5 41 112.5 44.5" fill="none" strokeWidth="3.2" />
        <path d="M18 60C30 64 80 64 104 60" fill="none" stroke="var(--kd-ny-card, #1a3768)" strokeWidth="1.2" />
        <path d="M32 73 30 84M62 73V85M92 73 94 84" fill="none" strokeWidth="2.6" />
        <path d="M8 84C20 88 92 88 114 84 126 82 132 74 128 68 125 64 119.5 66 121.5 70" fill="none" strokeWidth="3.4" />
      </g>
    </svg>
  );
}
