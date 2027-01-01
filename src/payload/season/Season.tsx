'use client';

/*
 * The dashboard's look on holidays and special days (the New Year has its own, components/NewYear): on the day
 * the welcome card takes a scene drawn for it, a line greets or remembers, and a light layer may move behind
 * the page. It starts and ends by itself from calendar/days.ts; moving days follow the dates corrected in the
 * panel (Təqvim). Solemn days are quiet: dark colours, no greeting words, nothing that moves behind the page.
 * Preview: add ?kd-tema=novruz (any day key) to the dashboard's address, in production too (the social media
 * page links there); in development also ?kd-tarix=2027-03-20.
 * Each family of scenes is its own small file, loaded only on its day. Motion is transform and opacity only,
 * and stops with reduced motion. Styles: app/(payload)/styles/season*.scss.
 */
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { dayByKey, daysOn } from '../calendar/days.ts';
import type { Lang, SpecialDay } from '../calendar/types.ts';
import { clientToday, newYearOf } from '../components/NewYear';
import { loadTheme } from './registry.ts';
import type { Theme } from './types.ts';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export type DateFix = { day: string; start: string; end: string };

/** The themed day to show now: the one asked for in the address, else today's */
function today(fixes: DateFix[], asked: string | null): SpecialDay | null {
  if (asked) return dayByKey(asked) ?? null;
  const now = clientToday();
  if (newYearOf(now)) return null;
  const date = iso(now);
  const fixed = fixes.find((f) => f.start <= date && date <= f.end);
  if (fixed) return dayByKey(fixed.day) ?? null;
  const year = date.slice(0, 4);
  // A day whose date was corrected for this year no longer counts on its old date
  return daysOn(date).find((o) => o.day.themed && !fixes.some((f) => f.day === o.day.key && f.start.startsWith(year)))?.day ?? null;
}

export function Season({ lang, fixes = [] }: { lang: Lang; fixes?: DateFix[] }) {
  const asked = useSearchParams().get('kd-tema');
  const [day, setDay] = useState<SpecialDay | null>(null);
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const found = today(fixes, asked);
    setDay(found);
    setTheme(null);
    if (!found) return;
    let alive = true;
    const root = document.documentElement;
    root.dataset.kdSeason = found.key;
    root.dataset.kdTone = found.tone;
    loadTheme(found.key).then((t) => alive && setTheme(t ?? null));
    return () => {
      alive = false;
      delete root.dataset.kdSeason;
      delete root.dataset.kdTone;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chosen once per visit to the dashboard, and again when a preview opens or ends
  }, [asked]);

  if (!day) return null;
  const Scene = theme?.Scene;
  const Ambient = day.tone === 'solemn' ? undefined : theme?.Ambient;
  return (
    <>
      <span className="kd-season__scene" aria-hidden>
        {Scene && <Scene />}
      </span>
      {Ambient &&
        createPortal(
          <div className="kd-season__ambient" aria-hidden>
            <Ambient />
          </div>,
          document.body,
        )}
      <p className="kd-season">
        {theme && <span aria-hidden>{theme.icon}</span>} {day.greeting[lang]}
      </p>
    </>
  );
}
