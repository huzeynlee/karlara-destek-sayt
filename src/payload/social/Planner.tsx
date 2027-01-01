'use client';

/*
 * The plan on the social media page (SocialView): this week (Week), then the special days ahead (`children`), then
 * the year: a year switch, twelve month tabs with how much is ready, and the chosen month in two lanes (feed posts
 * and stories; on a phone one at a time) beside a small calendar. Filters by status and topic stay when the month
 * or year changes. A status change saves through the REST API without a reload; the card stays in sight even when
 * it no longer fits the filter, until the filter is changed.
 * Year, month, filters and lane are read from the address (?il=2027&ay=3&status=idea&movzu=is&hisse=stories), so Back,
 * also from a post's form, returns to the same view.
 */
import { useEffect, useMemo, useRef, useState, useTransition, type KeyboardEvent, type ReactNode } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useConfig } from '@payloadcms/ui';
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type { Lang } from '../calendar/types.ts';
import { AddPlan } from './AddPlan.tsx';
import type { Status } from './calendar.ts';
import { monthNames, monthShort, pillars, problem, statuses, statusOrder, type Card, type Mark } from './labels.tsx';
import { MonthCalendar } from './MonthCalendar.tsx';
import { PostCard } from './PostCard.tsx';
import type { Pillar } from './types.ts';
import { Week, type WeekDays } from './Week.tsx';

const copy = {
  az: {
    title: 'Aylıq plan', earlier: 'Əvvəlki il', later: 'Növbəti il', months: 'Aylar', feed: 'Paylaşımlar', stories: 'Story-lər', status: 'Vəziyyət', topic: 'Mövzu', all: 'Hamısı', allTopics: 'Bütün mövzular',
    done: (n: number) => `${n} hazır və ya paylaşılıb`,
    sum: (f: number, s: number) => `${f} paylaşım, ${s} story`,
    empty: (m: string) => `${m} hələ boşdur`,
    emptyPlan: (n: number) => `İllik planda bu ay üçün ${n} ideya var: mətni, görüntüsü və heşteqləri ilə. Əlavə edin, sonra istədiyiniz kimi dəyişin.`,
    emptyNone: 'Bu ay üçün hələ heç nə planlaşdırılmayıb.',
    add: 'Bu ay üçün planı əlavə et', newPost: 'Yeni post', noFeed: 'Bu ay paylaşım yoxdur.', noStories: 'Bu ay story yoxdur.', noMatch: 'Bu filtrə uyğun heç nə yoxdur.', clear: 'Filtri təmizlə',
    missing: (n: number) => `Plandakı ${n} ideya bu aya əlavə olunmayıb: əlavə et`,
    saved: (title: string, s: string) => `${title}: ${s}`,
  },
  en: {
    title: 'Monthly plan', earlier: 'Previous year', later: 'Next year', months: 'Months', feed: 'Feed', stories: 'Stories', status: 'Status', topic: 'Topic', all: 'All', allTopics: 'All topics',
    done: (n: number) => `${n} ready or posted`,
    sum: (f: number, s: number) => `${f} feed, ${s} ${s === 1 ? 'story' : 'stories'}`,
    empty: (m: string) => `${m} is still empty`,
    emptyPlan: (n: number) => `The yearly plan has ${n} ideas for this month, with captions, visuals and hashtags. Add them, then change whatever you like.`,
    emptyNone: 'Nothing is planned for this month yet.',
    add: 'Add this month’s plan', newPost: 'New post', noFeed: 'No feed posts this month.', noStories: 'No stories this month.', noMatch: 'Nothing matches this filter.', clear: 'Clear the filter',
    missing: (n: number) => `${n} idea${n === 1 ? '' : 's'} from the plan not added to this month: add`,
    saved: (title: string, s: string) => `${title}: ${s}`,
  },
  ru: {
    title: 'План по месяцам', earlier: 'Предыдущий год', later: 'Следующий год', months: 'Месяцы', feed: 'Лента', stories: 'Сторис', status: 'Статус', topic: 'Тема', all: 'Все', allTopics: 'Все темы',
    done: (n: number) => `готово или опубликовано: ${n}`,
    sum: (f: number, s: number) => `лента: ${f}, сторис: ${s}`,
    empty: (m: string) => `${m}: пока пусто`,
    emptyPlan: (n: number) => `Идей в годовом плане на этот месяц: ${n}, с текстами, визуалом и хештегами. Добавьте их и меняйте как угодно.`,
    emptyNone: 'На этот месяц пока ничего не запланировано.',
    add: 'Добавить план на этот месяц', newPost: 'Новый пост', noFeed: 'В этом месяце нет постов.', noStories: 'В этом месяце нет сторис.', noMatch: 'По этому фильтру ничего нет.', clear: 'Сбросить фильтр',
    missing: (n: number) => `Не добавлено идей из плана: ${n}. Добавить`,
    saved: (title: string, s: string) => `${title}: ${s}`,
  },
};

type Lane = 'feed' | 'stories';
const laneOf = (c: Card): Lane => (c.format === 'story' ? 'stories' : 'feed');
const isDone = (c: Card) => c.status === 'ready' || c.status === 'posted';

export function Planner({ lang, year, years, today, initialMonth, cards: loaded, marks, missing, week, weekCards, children }: {
  lang: Lang;
  year: number;
  /** First and last year of the switch */
  years: [number, number];
  today: string;
  /** The month to show when the address names none */
  initialMonth: number;
  cards: Card[];
  marks: Mark[];
  /** Ideas of the yearly plan not in the panel yet, January first */
  missing: number[];
  /** This week and the next; null while the panel has no posts at all */
  week: WeekDays | null;
  /** Posts for Week, whatever year is open below */
  weekCards: Card[];
  children?: ReactNode;
}) {
  const t = copy[lang];
  const { config } = useConfig();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  /** The year being opened, while the page for it loads */
  const goal = useRef(year);
  /** The view just asked for: shown at once, while the router catches up with the address */
  const [ahead, setAhead] = useState<{ of: unknown; query: string } | null>(null);
  const query = useMemo(() => new URLSearchParams(ahead?.of === params ? ahead.query : params.toString()), [ahead, params]);
  const asked = Number(query.get('ay'));
  const month = Number.isInteger(asked) && asked >= 1 && asked <= 12 ? asked : initialMonth;
  const status = statusOrder.find((s) => s === query.get('status')) ?? '';
  const topic = (Object.keys(pillars) as Pillar[]).find((p) => p === query.get('movzu')) ?? '';
  const lane: Lane = query.get('hisse') === 'stories' ? 'stories' : 'feed';
  /** Statuses changed here, over what the server sent */
  const [changed, setChanged] = useState<Record<string, Status>>({});
  /** Cards that stay shown although their new status does not fit the filter */
  const [kept, setKept] = useState<string[]>([]);
  const [failed, setFailed] = useState<Record<string, string>>({});
  const [said, setSaid] = useState('');
  const [target, setTarget] = useState<{ id: string } | null>(null);
  const saving = useRef(new Set<string>());
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);

  const withChanges = (list: Card[]) => list.map((c) => (changed[c.id] ? { ...c, status: changed[c.id] } : c));
  // eslint-disable-next-line react-hooks/exhaustive-deps -- withChanges depends on `changed` only
  const cards = useMemo(() => withChanges(loaded), [loaded, changed]);
  const byMonth = useMemo(() => Array.from({ length: 12 }, (_, i) => cards.filter((c) => Number(c.day.slice(5, 7)) === i + 1)), [cards]);
  const here = byMonth[month - 1];
  const fits = (c: Card) => (!status || c.status === status || kept.includes(String(c.id))) && (!topic || c.pillar === topic);
  const shown = here.filter(fits);
  const markOf = (c: Card) => {
    const same = marks.filter((m) => m.key === c.occasion);
    return same.find((m) => m.start <= c.day && c.day <= m.end) ?? same.find((m) => m.start >= c.day) ?? same.at(-1);
  };

  // Once fresh data has them, the statuses changed here are let go: a colleague's later change must show
  useEffect(() => {
    setChanged((c) => {
      const rest = Object.entries(c).filter(([id, s]) => saving.current.has(id) || [...loaded, ...weekCards].some((x) => String(x.id) === id && x.status !== s));
      return rest.length === Object.keys(c).length ? c : Object.fromEntries(rest);
    });
  }, [loaded, weekCards]);

  // A day picked in the calendar: its card, once the right lane is on screen
  useEffect(() => {
    if (!target) return;
    const el = document.getElementById(`kd-post-${target.id}`);
    if (!el?.offsetParent) return;
    setTarget(null);
    el.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.focus({ preventScroll: true });
  }, [target, query]);

  /** The address of this view with some of it changed; an empty value leaves the address */
  const address = (next: Record<string, string | number>) => {
    const q = new URLSearchParams(window.location.search);
    const all: Record<string, string | number> = { il: year, ay: month, ...next };
    for (const [k, v] of Object.entries(all)) {
      if (v === '') q.delete(k);
      else q.set(k, String(v));
    }
    return `${pathname}?${q}`;
  };
  const show = (next: Record<string, string | number>) => {
    const url = address(next);
    setAhead({ of: params, query: url.split('?')[1] });
    window.history.replaceState(null, '', url);
  };
  const openYear = (y: number, m = month) => {
    goal.current = y;
    setKept([]);
    startTransition(() => router.push(address({ il: y, ay: m }), { scroll: false }));
  };
  const openMonth = (m: number) => {
    if (pending) return openYear(goal.current, m); // the year is still on its way: take the month along
    setKept([]);
    show({ ay: m });
  };
  const filter = (next: { status?: Status | ''; topic?: Pillar | '' }, more: Record<string, string> = {}) => {
    setKept([]);
    show({ ...(next.status !== undefined && { status: next.status }), ...(next.topic !== undefined && { movzu: next.topic }), ...more });
  };

  const onTabKey = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return; // Alt+Left is the browser's Back
    const to = { ArrowRight: month + 1, ArrowLeft: month - 1, Home: 1, End: 12 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const m = ((to + 11) % 12) + 1;
    openMonth(m);
    tabs.current[m - 1]?.focus();
  };

  const pick = (day: string) => {
    const onDay = here.filter((c) => c.day === day);
    const visible = onDay.filter(fits);
    const card = (visible.length ? visible : onDay).sort((a, b) => Number(laneOf(b) === lane) - Number(laneOf(a) === lane))[0];
    if (!card) return;
    if (visible.length) show({ hisse: laneOf(card) });
    else filter({ status: '', topic: '' }, { hisse: laneOf(card) });
    setTarget({ id: String(card.id) });
  };

  const step = async (card: Card) => {
    const id = String(card.id);
    if (saving.current.has(id)) return; // a double click is one step
    saving.current.add(id);
    const next = statusOrder[(statusOrder.indexOf(card.status) + 1) % statusOrder.length];
    setChanged((c) => ({ ...c, [id]: next }));
    setKept((k) => (k.includes(id) ? k : [...k, id]));
    setFailed(({ [id]: _, ...rest }) => rest);
    let code = 0;
    try {
      const res = await fetch(`${config.routes.api}/social-posts/${id}?depth=0`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      });
      code = res.status;
      if (!res.ok) throw new Error(String(code));
      setSaid(t.saved(card.title, statuses[next].name[lang]));
      // The special days above show the state of their posts
      if (card.occasion) router.refresh();
    } catch {
      setChanged((c) => ({ ...c, [id]: card.status }));
      setFailed((f) => ({ ...f, [id]: problem(lang, code) }));
    } finally {
      saving.current.delete(id);
    }
  };

  // The button that added the month leaves with the empty state: the month itself takes the focus
  const added = (text: string) => {
    setSaid(text);
    panel.current?.focus({ preventScroll: true });
  };

  const create = `${config.routes.admin}/collections/social-posts/create`;
  const editHref = (c: Card) => `${config.routes.admin}/collections/social-posts/${c.id}`;
  const left = missing[month - 1] ?? 0;
  const lanes: { key: Lane; name: string; none: string }[] = [
    { key: 'feed', name: t.feed, none: t.noFeed },
    { key: 'stories', name: t.stories, none: t.noStories },
  ];
  const inLane = (key: Lane, list: Card[]) => list.filter((c) => laneOf(c) === key);
  // Each filter counts what it would show together with the other one
  const inTopic = here.filter((c) => !topic || c.pillar === topic);
  const inStatus = here.filter((c) => !status || c.status === status);

  return (
    <>
      {week && <Week lang={lang} days={week} today={today} cards={withChanges(weekCards)} markOf={markOf} editHref={editHref} failed={failed} onStep={step} />}
      {children}
      <section className="kd-plan" aria-labelledby="kd-plan-title" data-pending={pending ? '' : undefined}>
        <div className="kd-plan__top">
          <h2 id="kd-plan-title">{t.title}</h2>
          <div className="kd-plan__year">
            <button type="button" className="kd-sm-icon" aria-label={t.earlier} disabled={year <= years[0]} onClick={() => openYear(year - 1)}>
              <ChevronLeft size={20} aria-hidden />
            </button>
            <strong aria-live="polite">{year}</strong>
            <button type="button" className="kd-sm-icon" aria-label={t.later} disabled={year >= years[1]} onClick={() => openYear(year + 1)}>
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        </div>

        <div className="kd-months" role="tablist" aria-label={t.months} onKeyDown={onTabKey}>
          {byMonth.map((list, i) => {
            const done = list.filter(isDone).length;
            return (
              <button
                key={i}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`kd-tab-${i + 1}`}
                aria-selected={month === i + 1}
                aria-controls="kd-plan-month"
                aria-label={`${monthNames(lang)[i]}: ${t.sum(inLane('feed', list).length, inLane('stories', list).length)}${done ? `, ${t.done(done)}` : ''}`}
                tabIndex={month === i + 1 ? 0 : -1}
                data-now={today.startsWith(`${year}-${String(i + 1).padStart(2, '0')}`) ? '' : undefined}
                data-empty={list.length ? undefined : ''}
                onClick={() => openMonth(i + 1)}
              >
                <span className="kd-months__long">{monthNames(lang)[i]}</span>
                <span className="kd-months__short">{monthShort(lang)[i]}</span>
                <small>{list.length}</small>
                <span className="kd-months__bar">
                  <span style={{ transform: `scaleX(${list.length ? done / list.length : 0})` }} />
                </span>
              </button>
            );
          })}
        </div>

        <div id="kd-plan-month" ref={panel} role="tabpanel" tabIndex={-1} aria-labelledby={`kd-tab-${month}`} className="kd-plan__month">
          {here.length === 0 ? (
            <div className="kd-plan__empty">
              <CalendarDays size={40} strokeWidth={1.5} aria-hidden />
              <h3>{t.empty(monthNames(lang)[month - 1])}</h3>
              <p>{left ? t.emptyPlan(left) : t.emptyNone}</p>
              {left ? (
                <AddPlan key={`${year}-${month}`} lang={lang} year={year} months={[month]} label={t.add} left={left} onDone={added} />
              ) : (
                <a className="kd-sm-btn" href={create}>
                  <Plus size={18} aria-hidden /> {t.newPost}
                </a>
              )}
            </div>
          ) : (
            <>
              <div className="kd-filter">
                <div className="kd-filter__chips" role="group" aria-label={t.status}>
                  <button type="button" aria-pressed={!status} onClick={() => filter({ status: '' })}>
                    {t.all} <small>{inTopic.length}</small>
                  </button>
                  {statusOrder.map((s) => {
                    const Icon = statuses[s].icon;
                    return (
                      <button key={s} type="button" aria-pressed={status === s} data-status={s} onClick={() => filter({ status: status === s ? '' : s })}>
                        <Icon size={15} aria-hidden /> {statuses[s].name[lang]} <small>{inTopic.filter((c) => c.status === s).length}</small>
                      </button>
                    );
                  })}
                </div>
                <label className="kd-filter__topic">
                  <span>{t.topic}</span>
                  <select value={topic} onChange={(e) => filter({ topic: e.target.value as Pillar | '' })}>
                    <option value="">{t.allTopics}</option>
                    {(Object.keys(pillars) as Pillar[]).map((p) => (
                      <option key={p} value={p}>
                        {pillars[p][lang]} ({inStatus.filter((c) => c.pillar === p).length})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="kd-plan__grid" data-lane={lane}>
                <MonthCalendar lang={lang} year={year} month={month} today={today} cards={here} marks={marks} onPick={pick} />
                <div className="kd-plan__switch" role="group" aria-label={`${t.feed}, ${t.stories}`}>
                  {lanes.map((l) => (
                    <button key={l.key} type="button" aria-pressed={lane === l.key} onClick={() => show({ hisse: l.key === 'feed' ? '' : l.key })}>
                      {l.name} <small>{inLane(l.key, shown).length}</small>
                    </button>
                  ))}
                </div>
                {lanes.map((l) => {
                  const list = inLane(l.key, shown);
                  return (
                    <section key={l.key} className="kd-lane" data-key={l.key} aria-labelledby={`kd-lane-${l.key}`}>
                      <h3 id={`kd-lane-${l.key}`}>
                        {l.name} <small>{list.length}</small>
                      </h3>
                      {list.length ? (
                        <ul>
                          {list.map((c) => (
                            <li key={c.id}>
                              <PostCard lang={lang} card={c} mark={markOf(c)} today={today} editHref={editHref(c)} problem={failed[c.id]} onStep={() => step(c)} />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="kd-lane__none">
                          {inLane(l.key, here).length ? (
                            <>
                              {t.noMatch}{' '}
                              <button type="button" className="kd-sm-link" onClick={() => filter({ status: '', topic: '' })}>
                                {t.clear}
                              </button>
                            </>
                          ) : (
                            l.none
                          )}
                        </p>
                      )}
                    </section>
                  );
                })}
              </div>
              {left > 0 && <AddPlan key={`${year}-${month}`} lang={lang} year={year} months={[month]} label={t.missing(left)} left={left} look="quiet" onDone={added} />}
            </>
          )}
        </div>
        <p className="kd-sm-hidden" role="status">
          {said}
        </p>
      </section>
    </>
  );
}
