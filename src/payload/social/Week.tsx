'use client';

/*
 * "Bu həftə", first on the social media page: what goes out from Monday to Sunday, one line each, with the same
 * buttons as in the month below (Planner keeps the statuses, so both always agree). Two quiet links open next
 * week and what was missed in the last month; the page always starts on this week.
 */
import { useState } from 'react';
import type { Lang } from '../calendar/types.ts';
import { dateText, type Card, type Mark } from './labels.tsx';
import { PostCard } from './PostCard.tsx';

type View = 'now' | 'next' | 'late';
const copy = {
  az: { now: 'Bu həftə', next: 'Gələn həftə', late: 'Vaxtı keçib', noneNow: 'Bu həftə üçün heç nə planlaşdırılmayıb.', noneNext: 'Gələn həftə üçün heç nə planlaşdırılmayıb.', noneLate: 'Vaxtı keçən heç nə qalmayıb.' },
  en: { now: 'This week', next: 'Next week', late: 'Overdue', noneNow: 'Nothing is planned for this week.', noneNext: 'Nothing is planned for next week.', noneLate: 'Nothing is overdue any more.' },
  ru: { now: 'Эта неделя', next: 'Следующая неделя', late: 'Срок прошёл', noneNow: 'На эту неделю ничего не запланировано.', noneNext: 'На следующую неделю ничего не запланировано.', noneLate: 'Просроченного больше нет.' },
} as const;

export type WeekDays = { from: string; to: string; nextFrom: string; nextTo: string };

export function Week({ lang, days, today, cards, markOf, editHref, failed, onStep }: {
  lang: Lang;
  days: WeekDays;
  today: string;
  /** From a month before this week to the end of the next one, in order */
  cards: Card[];
  markOf: (c: Card) => Mark | undefined;
  editHref: (c: Card) => string;
  failed: Record<string, string>;
  onStep: (c: Card) => void;
}) {
  const t = copy[lang];
  const [view, setView] = useState<View>('now');
  /** Posted while "overdue" is open: they stay in sight until it is closed, so a wrong click can be undone */
  const [done, setDone] = useState<string[]>([]);
  const isLate = (c: Card) => c.day < days.from && c.status !== 'posted';
  const lists: Record<View, Card[]> = {
    now: cards.filter((c) => c.day >= days.from && c.day <= days.to),
    next: cards.filter((c) => c.day >= days.nextFrom),
    late: cards.filter((c) => isLate(c) || (c.day < days.from && done.includes(String(c.id)))),
  };
  const list = lists[view];
  const links: { to: View; text: string }[] = (
    [
      { to: 'late', text: `${t.late}: ${cards.filter(isLate).length}` },
      { to: 'now', text: t.now },
      { to: 'next', text: `${t.next}: ${lists.next.length}` },
    ] as const
  ).filter((l) => l.to !== view && (l.to !== 'late' || cards.some(isLate)));

  const open = (to: View) => {
    setView(to);
    setDone([]);
  };
  const step = (c: Card) => {
    if (view === 'late') setDone((d) => [...d, String(c.id)]);
    onStep(c);
  };

  return (
    <section className="kd-week" aria-labelledby="kd-week-title">
      <div className="kd-week__top">
        <h2 id="kd-week-title" aria-live="polite">
          {t[view]} {view !== 'late' && <small>{view === 'now' ? dateText(lang, days.from, days.to) : dateText(lang, days.nextFrom, days.nextTo)}</small>}
        </h2>
        <p>
          {links.map((l) => (
            <button key={l.to} type="button" className="kd-sm-link" data-warn={l.to === 'late' ? '' : undefined} onClick={() => open(l.to)}>
              {l.text}
            </button>
          ))}
        </p>
      </div>
      {list.length ? (
        <ul>
          {list.map((c) => (
            <li key={c.id}>
              <PostCard lang={lang} card={c} mark={markOf(c)} today={today} editHref={editHref(c)} problem={failed[c.id]} onStep={() => step(c)} row={view === 'late' ? 'month' : 'weekday'} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="kd-week__none">{view === 'now' ? t.noneNow : view === 'next' ? t.noneNext : t.noneLate}</p>
      )}
    </section>
  );
}
