import type { Payload, PayloadRequest } from 'payload';
import { dayByKey, days, occurrence } from '../calendar/days.ts';
import type { Occurrence, SpecialDay } from '../calendar/types.ts';
import type { DateFix } from '../season/Season.tsx';
import { plan, planDate } from './plan/index.ts';
import type { Format, PlanItem } from './types.ts';

/**
 * The special days and the yearly plan as the panel should see them: calendar/days.ts and social/plan, with the
 * corrections from the "Təqvim" global on top (exact dates of Ramazan and Qurban, the Association's own days).
 * Used by the social media page, its endpoints, the dashboard's reminder and globals/Calendar; Season takes the fixes.
 * Server only: the plan holds a year of captions, which the browser does not need.
 *
 * A calendar day is a YYYY-MM-DD string in Baku time everywhere here. Baku has been UTC+4 all year since 2016.
 */

export type OwnDay = { id: string; name: string; date: string; yearly: boolean; note: string };
export type CalendarData = { fixes: DateFix[]; own: OwnDay[] };
export type Status = 'idea' | 'making' | 'ready' | 'posted';

/** Today, or the day of a stored date, in Baku */
export const bakuDay = (d: Date | string) => new Date(d).toLocaleDateString('sv-SE', { timeZone: 'Asia/Baku' });
export const bakuTime = (d: Date | string) => new Date(d).toLocaleTimeString('sv-SE', { timeZone: 'Asia/Baku', hour: '2-digit', minute: '2-digit' });
/** A Baku day and time as the UTC date the database keeps */
export const bakuDate = (day: string, time = '00:00') => new Date(`${day}T${time}:00+04:00`).toISOString();
export const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
/** The Monday of a day's week */
export const mondayOf = (day: string) => addDays(day, -((new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7));
export const daysFrom = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
/** True for a real day only ("2027-02-30" is not one) */
export const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && addDays(v, 0) === v;
const yearOf = (day: string) => Number(day.slice(0, 4));

/** With a request: as its user. Without: as the server (dashboard cards, like components/Overview). */
const as = (req?: PayloadRequest) => (req ? { req, overrideAccess: false } : { overrideAccess: true });

/** A "Təqvim" document as dates. Rows an editor left half filled are skipped; of two dates for one holiday in one year the later row counts. */
export function calendarOf(doc: unknown): CalendarData {
  type Row = Record<string, unknown>;
  const { moving, own: ownRows } = (doc ?? {}) as { moving?: Row[] | null; own?: Row[] | null };
  const day = (v: unknown) => (typeof v === 'string' && v ? bakuDay(v) : '');
  const fixes = (moving ?? [])
    .flatMap((r) => {
      const start = day(r.start);
      const end = day(r.end);
      return typeof r.day === 'string' && start ? [{ day: r.day, start, end: end >= start ? end : start }] : [];
    })
    .filter((f, i, all) => !all.some((g, j) => j > i && g.day === f.day && yearOf(g.start) === yearOf(f.start)));
  const own = (ownRows ?? []).flatMap((r) => {
    const date = day(r.date);
    return typeof r.name === 'string' && r.name.trim() && date
      ? [{ id: String(r.id), name: r.name.trim(), date, yearly: r.yearly !== false, note: typeof r.note === 'string' ? r.note.trim() : '' }]
      : [];
  });
  return { fixes, own };
}

/** The "Təqvim" global */
export const readCalendar = async (payload: Payload, req?: PayloadRequest): Promise<CalendarData> => calendarOf(await payload.findGlobal({ slug: 'calendar', depth: 0, ...as(req) } as never));

/** The corrected date of a moving day in one year */
const fixOf = (key: string, year: number, cal: CalendarData) => cal.fixes.find((f) => f.day === key && yearOf(f.start) === year);
/** True while a moving day still has only the calculated date */
export const unconfirmed = (o: Occurrence, cal: CalendarData) => Boolean(o.day.moving) && !fixOf(o.day.key, yearOf(o.start), cal);

function ownOccurrence(own: OwnDay, year: number): Occurrence | null {
  const first = yearOf(own.date);
  if (own.yearly ? year < first : year !== first) return null;
  // 29 February in an ordinary year: the 28th
  const date = isDay(`${year}${own.date.slice(4)}`) ? `${year}${own.date.slice(4)}` : `${year}-02-28`;
  const text = { az: own.name, en: own.name, ru: own.name };
  const note = { az: own.note, en: own.note, ru: own.note };
  const day: SpecialDay = { key: `own-${own.id}`, rule: { kind: 'fixed', month: Number(date.slice(5, 7)), day: Number(date.slice(8)) }, tone: 'awareness', name: text, greeting: text, about: note, themed: false, sources: [] };
  return { day, start: date, end: date };
}

/** A day of the calendar in one year, corrected */
function corrected(day: SpecialDay, year: number, cal: CalendarData): Occurrence | null {
  const fix = fixOf(day.key, year, cal);
  return fix ? { day, start: fix.start, end: fix.end } : occurrence(day, year);
}

/** Every special day that touches these dates, corrected and with the Association's own, in order */
export function daysBetween(from: string, to: string, cal: CalendarData): Occurrence[] {
  const out: Occurrence[] = [];
  for (let year = yearOf(from) - 1; year <= yearOf(to) + 1; year++) {
    for (const day of days) {
      const o = corrected(day, year, cal);
      if (o) out.push(o);
    }
    for (const own of cal.own) {
      const o = ownOccurrence(own, year);
      if (o) out.push(o);
    }
  }
  return out.filter((o) => o.end >= from && o.start <= to).sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
}

/** A plan item on its day; `planKey` marks its copy in the panel, so it is never added twice */
export type Planned = { item: PlanItem; date: string; planKey: string };

const onDay = (item: PlanItem, year: number, cal: CalendarData): Planned | null => {
  const fix = item.occasion ? fixOf(item.occasion, year, cal) : undefined;
  const date = fix ? addDays(fix.start, item.offset ?? 0) : planDate(item, year);
  return date ? { item, date, planKey: `${year}-${item.key}` } : null;
};

/**
 * The plan's items that fall in one month. By their real date, not the month they are written under: Ramazan
 * moves from March to February, and a reminder before 1 January belongs to December of the year before.
 */
export function plannedIn(year: number, month: number, cal: CalendarData): Planned[] {
  const prefix = `${year}-${String(month).padStart(2, '0')}-`;
  return [year - 1, year, year + 1]
    .flatMap((y) => plan.map((item) => onDay(item, y, cal)))
    .filter((p): p is Planned => Boolean(p?.date.startsWith(prefix)))
    .sort((a, b) => a.date.localeCompare(b.date));
}

const isStory = (format: unknown) => format === 'story';
/** Posts for a day are looked for from 40 days before it (teasers) to 30 after (thanks) */
export const around = (o: Occurrence) => ({ from: addDays(o.start, -40), to: addDays(o.end, 30) });
const distance = (date: string, o: Occurrence) => (date < o.start ? daysFrom(date, o.start) : date > o.end ? daysFrom(o.end, date) : 0);

/** The plan's item for a special day: the one on the day itself first, then the nearest; the asked format wins a tie */
export function plannedFor(o: Occurrence, format: Format, cal: CalendarData): Planned | undefined {
  const { from, to } = around(o);
  const year = yearOf(o.start);
  return plan
    .filter((i) => i.occasion === o.day.key && isStory(i.format) === isStory(format))
    .flatMap((i) => [year - 1, year, year + 1].map((y) => onDay(i, y, cal)))
    .filter((p): p is Planned => p !== null && p.date >= from && p.date <= to)
    .sort((a, b) => distance(a.date, o) - distance(b.date, o) || Number(b.item.format === format) - Number(a.item.format === format))[0];
}

export type PostRow = { id: string | number; title?: string; caption?: string | null; hashtags?: string | null; date: string; format: Format; status: Status; pillar?: string | null; occasion?: string | null; planKey?: string | null };

/** payload.find on the plan, every match at once, typed loosely (like components/Overview) */
export async function findPosts(payload: Payload, args: Record<string, unknown>, req?: PayloadRequest): Promise<PostRow[]> {
  const found = (await payload.find({ collection: 'social-posts', depth: 0, pagination: false, sort: 'date', ...args, ...as(req) } as never)) as unknown as { docs: PostRow[] };
  return found.docs;
}

/** The post (or story) that stands for a special day: on the day itself, else the nearest one */
export function postOf(o: Occurrence, story: boolean, posts: PostRow[]): PostRow | undefined {
  const { from, to } = around(o);
  return posts
    .filter((p) => p.occasion === o.day.key && isStory(p.format) === story)
    .map((p) => ({ p, day: bakuDay(p.date) }))
    .filter(({ day }) => day >= from && day <= to)
    .sort((a, b) => distance(a.day, o) - distance(b.day, o))[0]?.p;
}

export type Upcoming = { o: Occurrence; left: number; idea: string; check: boolean; post?: PostRow; story?: PostRow };

/**
 * After a correction in "Təqvim": the posts of that day go with it. Only those still standing on its old date (or
 * where the plan had put them around it): one moved by hand to another day stays there, and so does what is posted.
 * The hour does not change. Runs in the save itself (globals/Calendar afterChange), so both are kept or neither.
 */
export async function followDays(req: PayloadRequest, was: CalendarData, now: CalendarData) {
  const keys = [...days.filter((d) => d.moving).map((d) => d.key), ...was.own.map((o) => `own-${o.id}`)];
  const on = (key: string, year: number, cal: CalendarData) => {
    const own = cal.own.find((o) => `own-${o.id}` === key);
    const day = dayByKey(key);
    return own ? ownOccurrence(own, year) : day ? corrected(day, year, cal) : null;
  };
  const moved = (key: string, planKey: unknown, day: string): string | undefined => {
    for (const year of [yearOf(day) - 1, yearOf(day), yearOf(day) + 1]) {
      const item = plan.find((i) => planKey === `${year}-${i.key}`);
      if (item && onDay(item, year, was)?.date === day) return onDay(item, year, now)?.date;
      const from = on(key, year, was);
      const to = on(key, year, now);
      if (from && to && from.start <= day && day <= from.end) return addDays(day, daysFrom(from.start, to.start));
    }
  };
  const posts = await findPosts(req.payload, { where: { and: [{ occasion: { in: keys } }, { status: { not_equals: 'posted' } }] }, select: { date: true, occasion: true, planKey: true }, req });
  for (const p of posts) {
    const day = bakuDay(p.date);
    const to = moved(p.occasion ?? '', p.planKey, day);
    if (to && to !== day) await req.payload.update({ collection: 'social-posts', id: p.id, data: { date: bakuDate(to, bakuTime(p.date)) }, depth: 0, req } as never);
  }
}

/** The next special days from today (a day that is still going on counts), each with its post, story and idea */
export async function upcomingDays(payload: Payload, cal: CalendarData, opts: { within: number; limit: number; req?: PayloadRequest }): Promise<Upcoming[]> {
  const today = bakuDay(new Date());
  const next = daysBetween(today, addDays(today, opts.within), cal).slice(0, opts.limit);
  if (!next.length) return [];
  const posts = await findPosts(payload, { where: { occasion: { in: next.map((o) => o.day.key) } }, select: { title: true, date: true, format: true, status: true, occasion: true } }, opts.req);
  return next.map((o) => ({
    o,
    left: Math.max(0, daysFrom(today, o.start)),
    idea: plannedFor(o, 'post', cal)?.item.title ?? '',
    check: unconfirmed(o, cal),
    post: postOf(o, false, posts),
    story: postOf(o, true, posts),
  }));
}
