'use client';

/*
 * One post or story in the month's plan (Planner): its day, format, topic, title and the first two lines of the
 * text. The status button moves it one step on (idea, in progress, ready, posted, and from there back to idea,
 * so a wrong click can be undone by clicking round). "Copy text" takes the caption with its hashtags.
 * With `row` it is one line of the week's list (Week): no text, and "today" or "tomorrow" said in words.
 */
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, SquarePen, TriangleAlert } from 'lucide-react';
import type { Lang } from '../calendar/types.ts';
import { countdown, dateText, formats, monthShort, pillars, statuses, statusOrder, weekdayOf, weekdays, weekdayShort, type Card, type Mark } from './labels.tsx';

const copy = {
  az: { next: 'növbəti', copy: 'Mətni kopyala', copied: 'Kopyalandı', fill: 'Kopyalandı. Paylaşmazdan əvvəl [mötərizədəki] yerləri doldurun.', edit: 'Düzəlt', late: 'vaxtı keçib', noCopy: 'Kopyalanmadı: mətni açıb oradan götürün.' },
  en: { next: 'next', copy: 'Copy text', copied: 'Copied', fill: 'Copied. Fill in the [brackets] before posting.', edit: 'Edit', late: 'overdue', noCopy: 'Not copied: open the post and take the text there.' },
  ru: { next: 'далее', copy: 'Скопировать', copied: 'Скопировано', fill: 'Скопировано. Перед публикацией заполните [скобки].', edit: 'Изменить', late: 'срок прошёл', noCopy: 'Не скопировано: откройте пост и возьмите текст там.' },
} as const;

/** The clipboard needs https and a permission; on a plain http address (the local network) the older way still works */
async function toClipboard(text: string) {
  try {
    return await navigator.clipboard.writeText(text);
  } catch {
    // try the older way
  }
  const back = document.activeElement;
  const area = Object.assign(document.createElement('textarea'), { value: text });
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.append(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (back instanceof HTMLElement) back.focus({ preventScroll: true });
  if (!ok) throw new Error('copy');
}

export function PostCard({ lang, card, mark, today, editHref, problem, onStep, row }: {
  lang: Lang;
  card: Card;
  mark?: Mark;
  today: string;
  editHref: string;
  problem?: string;
  onStep: () => void;
  /** One line of a list; what stands under the day's number there */
  row?: 'weekday' | 'month';
}) {
  const t = copy[lang];
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyText = async () => {
    let said: { text: string; bad?: boolean };
    try {
      await toClipboard([card.caption, card.hashtags].filter(Boolean).join('\n\n'));
      said = { text: /\[[^\]]+\]/.test(card.caption) ? t.fill : t.copied };
    } catch {
      said = { text: t.noCopy, bad: true };
    }
    setNote(said);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNote(null), said.text === t.copied ? 2500 : 7000);
  };

  const step = statusOrder.indexOf(card.status);
  const next = statusOrder[(step + 1) % statusOrder.length];
  const State = statuses[card.status].icon;
  const Kind = formats[card.format].icon;
  const weekday = weekdayOf(card.day);
  const topic = mark?.name ?? (card.pillar ? pillars[card.pillar][lang] : '');
  const late = card.day < today && card.status !== 'posted';
  const said = problem ? { text: problem, bad: true } : note;
  const near = row ? [0, 1].find((n) => card.day === new Date(Date.parse(`${today}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10)) : undefined;

  return (
    <article className="kd-post" id={row ? undefined : `kd-post-${card.id}`} tabIndex={-1} data-status={card.status} data-row={row} aria-label={card.title}>
      <time className="kd-post__day" dateTime={card.day} data-today={card.day === today ? '' : undefined} data-tone={mark?.tone}>
        <b aria-hidden>{Number(card.day.slice(8))}</b>
        <small aria-hidden>{row === 'month' ? monthShort(lang)[Number(card.day.slice(5, 7)) - 1] : weekdayShort(lang)[weekday]}</small>
        <span className="kd-sm-hidden">
          {dateText(lang, card.day)}, {weekdays(lang)[weekday]}
        </span>
      </time>
      <div className="kd-post__body">
        <p className="kd-post__meta">
          {near !== undefined && <strong>{countdown(lang, near)}</strong>}
          <span>
            <Kind size={14} aria-hidden /> {formats[card.format].name[lang]}
          </span>
          {topic && <span>{topic}</span>}
          <span>{card.time}</span>
          {late && <span className="kd-post__late">{t.late}</span>}
        </p>
        <h4>
          <a href={editHref}>{card.title}</a>
        </h4>
        {card.caption && !row && <p className="kd-post__text">{card.caption}</p>}
        <div className="kd-post__foot">
          <button type="button" className="kd-status kd-status--button" data-status={card.status} onClick={onStep} title={`${t.next}: ${statuses[next].name[lang]}`}>
            <State size={15} aria-hidden /> {statuses[card.status].name[lang]}
            <span className="kd-status__steps" aria-hidden>
              {statusOrder.map((s, i) => (
                <i key={s} data-on={i <= step ? '' : undefined} />
              ))}
            </span>
            <span className="kd-sm-hidden">
              , {t.next}: {statuses[next].name[lang]}. {card.title}
            </span>
          </button>
          {card.caption && (
            <button type="button" className="kd-sm-icon" onClick={copyText} aria-label={`${t.copy}: ${card.title}`} title={t.copy}>
              {note && !note.bad ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            </button>
          )}
          <a className="kd-sm-icon" href={editHref} aria-label={`${t.edit}: ${card.title}`} title={t.edit}>
            <SquarePen size={18} aria-hidden />
          </a>
        </div>
        <p className="kd-post__note" role="status" data-bad={said?.bad ? '' : undefined}>
          {said?.bad && <TriangleAlert size={14} aria-hidden />}
          {said?.text}
        </p>
      </div>
    </article>
  );
}
