'use client';

/*
 * Small calendar beside the month's plan (Planner): a full dot for each feed post, a ring for each story, and
 * the special days tinted. A day with something on it is a button that goes to its first card.
 */
import type { Lang } from '../calendar/types.ts';
import { dateText, monthNames, weekdayOf, weekdays, weekdayShort, type Card, type Mark } from './labels.tsx';

const copy = {
  az: { feed: 'paylaşım', stories: 'story', days: 'Bu ayın günləri' },
  en: { feed: 'feed', stories: 'story', days: 'Days this month' },
  ru: { feed: 'лента', stories: 'сторис', days: 'Дни этого месяца' },
} as const;

export function MonthCalendar({ lang, year, month, today, cards, marks, onPick }: { lang: Lang; year: number; month: number; today: string; cards: Card[]; marks: Mark[]; onPick: (day: string) => void }) {
  const t = copy[lang];
  const prefix = `${year}-${String(month).padStart(2, '0')}-`;
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const blank = weekdayOf(`${prefix}01`);
  const cells = [...Array<null>(blank).fill(null), ...Array.from({ length }, (_, i) => `${prefix}${String(i + 1).padStart(2, '0')}`)];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => Array.from({ length: 7 }, (_, d) => cells[w * 7 + d] ?? null));
  const here = marks.filter((m) => m.end >= `${prefix}01` && m.start <= `${prefix}${length}`);

  return (
    <div className="kd-cal">
      <table>
        <caption className="kd-sm-hidden">
          {monthNames(lang)[month - 1]} {year}
        </caption>
        <thead>
          <tr>
            {weekdayShort(lang).map((d, i) => (
              <th key={d} scope="col" abbr={weekdays(lang)[i]}>
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, d) => {
                if (!day) return <td key={d} />;
                const on = cards.filter((c) => c.day === day);
                const stories = on.filter((c) => c.format === 'story').length;
                const feed = on.length - stories;
                const special = here.filter((m) => m.start <= day && day <= m.end);
                const inside = (
                  <>
                    <span className="kd-cal__n">{Number(day.slice(8))}</span>
                    <span className="kd-cal__dots" aria-hidden>
                      {Array.from({ length: Math.min(feed, 3) }, (_, i) => (
                        <i key={`f${i}`} />
                      ))}
                      {Array.from({ length: Math.min(stories, 3) }, (_, i) => (
                        <i key={`s${i}`} data-story="" />
                      ))}
                    </span>
                  </>
                );
                const shared = { className: 'kd-cal__day', 'data-today': day === today ? '' : undefined, 'data-tone': special[0]?.tone, title: special.map((m) => m.name).join(', ') || undefined };
                const counts = [feed && `${feed} ${t.feed}`, stories && `${stories} ${t.stories}`, ...special.map((m) => m.name)].filter(Boolean).join(', ');
                return (
                  <td key={d} aria-current={day === today ? 'date' : undefined}>
                    {on.length ? (
                      <button type="button" {...shared} aria-label={`${dateText(lang, day)}: ${counts}`} onClick={() => onPick(day)}>
                        {inside}
                      </button>
                    ) : (
                      <span {...shared}>{inside}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="kd-cal__legend" aria-hidden>
        <span>
          <i /> {t.feed}
        </span>
        <span>
          <i data-story="" /> {t.stories}
        </span>
      </p>
      {here.length > 0 && (
        <ul className="kd-cal__days" aria-label={t.days}>
          {here.map((m) => (
            <li key={`${m.key}-${m.start}`} data-tone={m.tone}>
              <b>{dateText(lang, m.start, m.end)}</b> {m.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
