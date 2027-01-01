import type { Endpoint, PayloadRequest } from 'payload';
import { around, bakuDate, bakuDay, daysBetween, findPosts, isDay, plannedFor, plannedIn, postOf, readCalendar, type Planned } from './calendar.ts';
import type { Format } from './types.ts';

/**
 * Two calls of the social media page, on /api/social-posts (collections/SocialPosts.ts):
 *   POST /add-plan { year, month }        copies that month of the yearly plan (social/plan) into the panel, from today on
 *   POST /for-day  { day, date, format }  one post or story for a special day, opened for editing afterwards
 * Both are for signed-in users, work as that user, and are safe to repeat: what is already there stays as it is.
 * A month at a time keeps each request short (a year is over a hundred documents).
 */
const formats: Format[] = ['post', 'carousel', 'reel', 'story'];
/** The plan can be added from this year to three years ahead */
export const YEARS_AHEAD = 3;
/** Stories go out in the morning, feed posts at noon (Baku) */
const hour = (format: Format) => (format === 'story' ? '10:00' : '12:00');

const fail = (status: number, error: string) => Response.json({ error }, { status });

async function bodyOf(req: PayloadRequest): Promise<Record<string, unknown>> {
  try {
    const data: unknown = await req.json?.();
    return data && typeof data === 'object' ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

async function create(req: PayloadRequest, data: Record<string, unknown>) {
  const doc = (await req.payload.create({ collection: 'social-posts', data, depth: 0, req, overrideAccess: false } as never)) as unknown as { id: string | number };
  return doc.id;
}

const fromPlan = ({ item, date, planKey }: Planned) => ({
  title: item.title,
  caption: item.caption,
  hashtags: item.hashtags?.map((h) => `#${h.replace(/^#/, '')}`).join(' '),
  visual: item.visual,
  steps: item.steps?.map((text) => ({ text })),
  date: bakuDate(date, hour(item.format)),
  format: item.format,
  status: 'idea',
  pillar: item.pillar,
  occasion: item.occasion,
  planKey,
});

/** Creates a post with a planKey. Two people (or two clicks) at once: the unique planKey stops the second copy, and null says so. */
async function createOnce(req: PayloadRequest, data: Record<string, unknown> & { planKey: string }) {
  try {
    return await create(req, data);
  } catch (error) {
    if ((await withKeys(req, [data.planKey])).length) return null;
    throw error;
  }
}

const withKeys = (req: PayloadRequest, keys: string[]) => findPosts(req.payload, { where: { planKey: { in: keys } }, select: { planKey: true } }, req);

export const socialEndpoints: Endpoint[] = [
  {
    path: '/add-plan',
    method: 'post',
    handler: async (req) => {
      if (!req.user) return fail(401, 'signed-out');
      const { year, month } = await bodyOf(req);
      const thisYear = Number(bakuDay(new Date()).slice(0, 4));
      if (!Number.isInteger(year) || (year as number) < thisYear || (year as number) > thisYear + YEARS_AHEAD) return fail(400, 'year');
      if (!Number.isInteger(month) || (month as number) < 1 || (month as number) > 12) return fail(400, 'month');

      // A plan added in June starts in June: ideas for days already gone would only stand there as overdue
      const today = bakuDay(new Date());
      const wanted = plannedIn(year as number, month as number, await readCalendar(req.payload, req)).filter((p) => p.date >= today);
      const have = new Set(wanted.length ? (await withKeys(req, wanted.map((p) => p.planKey))).map((d) => d.planKey) : []);
      let added = 0;
      // One after another: they share the request
      for (const p of wanted) {
        if (have.has(p.planKey)) continue;
        try {
          if ((await createOnce(req, fromPlan(p))) !== null) added++;
        } catch (error) {
          req.payload.logger.error({ err: error, msg: `Social plan: could not add ${p.planKey}` });
          return fail(500, 'create');
        }
      }
      return Response.json({ added, skipped: wanted.length - added });
    },
  },
  {
    path: '/for-day',
    method: 'post',
    handler: async (req) => {
      if (!req.user) return fail(401, 'signed-out');
      const { day, date, format: asked } = await bodyOf(req);
      if (typeof day !== 'string' || !isDay(date)) return fail(400, 'day');
      const format = formats.find((f) => f === asked);
      if (!format) return fail(400, 'format');
      const cal = await readCalendar(req.payload, req);
      const o = daysBetween(date, date, cal).find((x) => x.day.key === day);
      if (!o) return fail(400, 'day');

      // Already there (a second click, or a colleague was faster): open that one
      const { from, to } = around(o);
      const near = await findPosts(req.payload, { where: { and: [{ occasion: { equals: day } }, { date: { greater_than_equal: bakuDate(from) } }, { date: { less_than: bakuDate(to, '23:59') } }] }, select: { date: true, format: true, status: true, occasion: true } }, req);
      const planned = plannedFor(o, format, cal);
      const kind = format === 'story' ? 'story' : 'post';
      const data = planned
        ? fromPlan(planned)
        : {
            title: `${o.day.name.az}: ${kind}`,
            // The note of the Association's own day is its post idea
            visual: day.startsWith('own-') ? o.day.about.az : undefined,
            date: bakuDate(o.start, hour(format)),
            format,
            status: 'idea',
            pillar: 'ozel-gun',
            occasion: day,
            planKey: `${o.start.slice(0, 4)}-${day}-${kind}`,
          };
      const existing = postOf(o, format === 'story', near) ?? (await withKeys(req, [data.planKey]))[0];
      if (existing) return Response.json({ id: existing.id, created: false });

      const id = await createOnce(req, data);
      return Response.json(id === null ? { id: (await withKeys(req, [data.planKey]))[0].id, created: false } : { id, created: true });
    },
  },
];
