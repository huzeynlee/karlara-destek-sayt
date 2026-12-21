'use client';

/*
 * New Year theme of the admin panel, every year from 25 December to 5 January on the editor's own clock:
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

/** The editor's clock (also used by SpecialDay) */
export function clientToday() {
  return new Date(Date.now() + previewOffset());
}

/** The year being welcomed, or null outside 25 December to 5 January */
export function newYearOf(d: Date): number | null {
  const m = d.getMonth();
  const date = d.getDate();
  if (m === 11 && date >= 25) return d.getFullYear() + 1;
  if (m === 0 && date <= 5) return d.getFullYear();
  return null;
}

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
  const [on, setOn] = useState(false);
  useEffect(() => {
    const year = newYearOf(clientToday());
    if (!year) return;
    document.documentElement.dataset.kdNewyear = String(year);
    setOn(true);
  }, []);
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

  useEffect(() => {
    const first = clientToday();
    if (!newYearOf(first)) return;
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
  }, []);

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
