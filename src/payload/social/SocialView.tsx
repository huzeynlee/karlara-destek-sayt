import { redirect } from 'next/navigation';
import type { AdminViewServerProps } from 'payload';
import { DefaultTemplate } from '@payloadcms/next/templates';
import { Gutter, SetStepNav } from '@payloadcms/ui';
import { CalendarClock, List, Palette, Plus } from 'lucide-react';
import type { Lang } from '../calendar/types.ts';
import { langOf } from '../components/sections';
import { AddPlan } from './AddPlan.tsx';
import { addDays, bakuDate, bakuDay, bakuTime, daysBetween, findPosts, mondayOf, plannedIn, readCalendar, upcomingDays, type PostRow } from './calendar.ts';
import { DayPost } from './DayPost.tsx';
import { YEARS_AHEAD } from './endpoints.ts';
import { countdown, dateText, pillars, plural, type Card, type Mark } from './labels.tsx';
import { Planner } from './Planner.tsx';
import type { Pillar } from './types.ts';

/**
 * "Sosial media" (payload.config admin.components.views, at /sosial-media in the panel): this week's posts (Week),
 * the special days coming up, each with its post and story, and the plan of the year by month (Planner). The posts themselves are
 * documents of the collection social-posts and open in Payload's own form. Payload draws nothing around a custom
 * view and lets anyone reach it, so the page takes the panel's frame itself and sends visitors to sign in.
 * Year and month are in the address: ?il=2027&ay=3. Styles: app/(payload)/styles/social.scss.
 */
const copy = {
  az: {
    title: 'Sosial media',
    lead: 'Instagram üçün post və story planı. Hər ayın ideyaları mətni ilə hazırdır: seçin, öz faktlarınızı yazın, paylaşın.',
    add: (y: number) => `İllik planı əlavə et (${y})`,
    rest: (n: number) => `Qalan ${n} ideyanı əlavə et`,
    newPost: 'Yeni post',
    list: 'Siyahı kimi bax',
    soon: 'Yaxınlaşan günlər',
    calendar: 'Təqvim',
    theme: 'Temaya bax',
    check: 'Tarixi dəqiqləşdirin',
  },
  en: {
    title: 'Social media',
    lead: 'The plan of posts and stories for Instagram. Every month’s ideas come with a caption: pick one, add your own facts, post it.',
    add: (y: number) => `Add the yearly plan (${y})`,
    rest: (n: number) => `Add the ${n} idea${n === 1 ? '' : 's'} left`,
    newPost: 'New post',
    list: 'View as a list',
    soon: 'Coming up',
    calendar: 'Calendar',
    theme: 'See the theme',
    check: 'Confirm the date',
  },
  ru: {
    title: 'Соцсети',
    lead: 'План постов и сторис для Instagram. Идеи на каждый месяц уже с текстом: выберите, добавьте свои факты и публикуйте.',
    add: (y: number) => `Добавить план на год (${y})`,
    rest: (n: number) => `Добавить ещё ${n} ${plural(n, 'идею', 'идеи', 'идей')}`,
    newPost: 'Новый пост',
    list: 'Показать списком',
    soon: 'Скоро',
    calendar: 'Календарь',
    theme: 'Посмотреть тему',
    check: 'Уточните дату',
  },
} satisfies Record<Lang, unknown>;

/** Posts missed longer ago than this no longer stand in the week's list */
const LATE_DAYS = 30;
const fields = { title: true, caption: true, hashtags: true, date: true, format: true, status: true, pillar: true, occasion: true };
const between = (from: string, before: string) => ({ and: [{ date: { greater_than_equal: bakuDate(from) } }, { date: { less_than: bakuDate(before) } }] });
const cardOf = (p: PostRow): Card => ({
  id: p.id,
  title: p.title ?? '',
  caption: p.caption ?? '',
  hashtags: p.hashtags ?? '',
  day: bakuDay(p.date),
  time: bakuTime(p.date),
  format: p.format,
  status: p.status,
  pillar: p.pillar && p.pillar in pillars ? (p.pillar as Pillar) : '',
  occasion: p.occasion ?? '',
});

/** A whole number from the address, kept inside its limits */
const numberIn = (value: unknown, low: number, high: number, otherwise: number) => {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return value !== undefined && Number.isInteger(n) ? Math.min(high, Math.max(low, n)) : otherwise;
};

export async function SocialView({ initPageResult, params, searchParams, viewActions }: AdminViewServerProps) {
  const { locale, permissions, req, visibleEntities } = initPageResult;
  const { payload, i18n, user } = req;
  const { routes } = payload.config;
  const base = routes.admin === '/' ? '' : routes.admin;
  const own = payload.config.admin.routes;
  if (!user) {
    // Back to the same month after signing in
    const asked = ['il', 'ay'].flatMap((k) => (/^\d{1,4}$/.test(String(searchParams?.[k])) ? [`${k}=${searchParams?.[k]}`] : [])).join('&');
    redirect(`${base}${own.login}?redirect=${encodeURIComponent(`${base}/sosial-media${asked && `?${asked}`}`)}`);
  }
  if (!permissions.canAccessAdmin) redirect(`${base}${own.unauthorized}`);

  const lang = langOf(i18n.language);
  const t = copy[lang];
  const today = bakuDay(new Date());
  const thisYear = Number(today.slice(0, 4));
  const [cal, [oldest]] = await Promise.all([readCalendar(payload, req), findPosts(payload, { limit: 1, select: { date: true } }, req)]);
  const years: [number, number] = [Math.min(thisYear, oldest ? Number(bakuDay(oldest.date).slice(0, 4)) : thisYear), thisYear + YEARS_AHEAD];
  const year = numberIn(searchParams?.il, years[0], years[1], thisYear);
  const month = numberIn(searchParams?.ay, 1, 12, Number(today.slice(5, 7)));

  const monday = mondayOf(today);
  const week = { from: monday, to: addDays(monday, 6), nextFrom: addDays(monday, 7), nextTo: addDays(monday, 13) };

  // Only what can still be added: ideas from today on (endpoints.ts)
  const planned = year < thisYear ? [] : Array.from({ length: 12 }, (_, i) => plannedIn(year, i + 1, cal).filter((p) => p.date >= today));
  const keys = planned.flat().map((p) => p.planKey);
  const [soon, posts, near, copied] = await Promise.all([
    upcomingDays(payload, cal, { within: 370, limit: 6, req }),
    findPosts(payload, { where: between(`${year}-01-01`, `${year + 1}-01-01`), select: fields }, req),
    findPosts(payload, { where: between(addDays(monday, -LATE_DAYS), addDays(monday, 14)), select: fields }, req),
    keys.length ? findPosts(payload, { where: { planKey: { in: keys } }, select: { planKey: true } }, req) : [],
  ]);

  const have = new Set(copied.map((p) => p.planKey));
  const missing = Array.from({ length: 12 }, (_, i) => (planned[i] ?? []).filter((p) => !have.has(p.planKey)).length);
  const left = missing.reduce((a, b) => a + b, 0);
  // For the year on screen and for the weeks, which may be in another one (a few days twice do no harm in a lookup, but would in the calendar)
  const marked = new Map([...daysBetween(`${year}-01-01`, `${year}-12-31`, cal), ...daysBetween(addDays(monday, -60), addDays(monday, 60), cal)].map((o) => [`${o.day.key}-${o.start}`, o]));
  const marks: Mark[] = [...marked.values()].sort((a, b) => a.start.localeCompare(b.start)).map((o) => ({ key: o.day.key, name: o.day.name[lang], tone: o.day.tone, start: o.start, end: o.end }));

  return (
    <DefaultTemplate
      i18n={i18n}
      locale={locale}
      params={params}
      payload={payload}
      permissions={permissions}
      req={req}
      searchParams={searchParams}
      user={user}
      viewActions={viewActions}
      visibleEntities={{ collections: visibleEntities.collections, globals: visibleEntities.globals }}
    >
      <SetStepNav nav={[{ label: t.title }]} />
      <Gutter className="kd-sm">
        <header className="kd-sm__head">
          <div>
            <h1>{t.title}</h1>
            <p>{t.lead}</p>
          </div>
          <div className="kd-sm__actions">
            {(left > 0 || have.size > 0) && <AddPlan key={year} lang={lang} year={year} months={Array.from({ length: 12 }, (_, i) => i + 1).slice(year === thisYear ? Number(today.slice(5, 7)) - 1 : 0)} label={have.size ? t.rest(left) : t.add(year)} left={left} look={have.size ? 'second' : 'main'} />}
            <a className="kd-sm-btn" href={`${base}/collections/social-posts/create`}>
              <Plus size={18} aria-hidden /> {t.newPost}
            </a>
            <a className="kd-sm-link" href={`${base}/collections/social-posts`}>
              <List size={16} aria-hidden /> {t.list}
            </a>
          </div>
        </header>

        <Planner lang={lang} year={year} years={years} today={today} initialMonth={month} cards={posts.map(cardOf)} marks={marks} missing={missing} week={oldest ? week : null} weekCards={near.map(cardOf)}>
          {soon.length > 0 && (
            <section className="kd-soon" aria-labelledby="kd-soon-title">
              <div className="kd-soon__top">
                <h2 id="kd-soon-title">{t.soon}</h2>
                <a className="kd-sm-link" href={`${base}/globals/calendar`}>
                  <CalendarClock size={16} aria-hidden /> {t.calendar}
                </a>
              </div>
              <ul>
                {soon.map(({ o, left: days, idea, check, post, story }) => {
                  const name = o.day.name[lang];
                  const line = idea || o.day.about[lang];
                  return (
                    <li key={`${o.day.key}-${o.start}`} className="kd-soon__card" data-tone={o.day.tone}>
                      <p className="kd-soon__when">
                        <b>{countdown(lang, days, o.start < today)}</b>
                        <span>{dateText(lang, o.start, o.end)}</span>
                      </p>
                      <h3>{name}</h3>
                      {line && <p className="kd-soon__idea">{line}</p>}
                      <div className="kd-soon__posts">
                        <DayPost lang={lang} kind="post" day={o.day.key} name={name} date={o.start} post={post ? { id: post.id, status: post.status } : null} />
                        <DayPost lang={lang} kind="story" day={o.day.key} name={name} date={o.start} post={story ? { id: story.id, status: story.status } : null} />
                      </div>
                      {(o.day.themed || check) && (
                        <p className="kd-soon__more">
                          {o.day.themed && (
                            <a className="kd-sm-link" href={`${routes.admin}?kd-tema=${o.day.key}`} aria-label={`${t.theme}: ${name}`}>
                              <Palette size={16} aria-hidden /> {t.theme}
                            </a>
                          )}
                          {check && (
                            <a className="kd-sm-link" data-warn="" href={`${base}/globals/calendar`} aria-label={`${t.check}: ${name}`}>
                              <CalendarClock size={16} aria-hidden /> {t.check}
                            </a>
                          )}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </Planner>
      </Gutter>
    </DefaultTemplate>
  );
}
