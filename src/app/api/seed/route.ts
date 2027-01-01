/**
 * Copies the built-in content (src/content, with its English and Russian translations) into Payload CMS:
 * news, projects, activities, events, partners, platforms, questions, board, history and the
 * site information (names, mission, values, contact channels, the About timeline copy).
 *
 * Open /api/seed in the browser while signed in to the admin panel as an administrator and press the button.
 * Safe to repeat: items that already exist are left alone (matched by slug; lists without a slug are
 * copied only while their collection is empty; the site information only while it is empty), so edits
 * made in the admin panel stay. POST only does the work; the sign-in cookie is SameSite=Lax, so another
 * site cannot trigger it. Photos are read from the site's own /media files, uploaded once each (matched by
 * their site path, kept in the hidden media field seedSrc).
 */
import { revalidatePath } from 'next/cache';
import { getPayload, type Payload } from 'payload';
import config from '@payload-config';
import { builtInContent } from '@/lib/content';
import { builtInTexts } from '@/i18n/dictionaries';
import { defaultLocale, locales } from '@/i18n/config';
import type { Locale, Media, Source } from '@/content/types';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

type Built = ReturnType<typeof builtInContent>;
type Report = { created: Record<string, number>; skipped: Record<string, number>; images: number; restored: number; errors: string[] };
// `quiet` is copied into every call ({ ...ctx.quiet }), never passed as one shared object: the storage
// plugin keeps the uploaded file in the call's context, and a shared object let the first photo's file
// stand in for every later one, so only that first photo reached Vercel Blob.
type Ctx = { payload: Payload; origin: string; report: Report; quiet: { skipRevalidate: true } };

const html = (body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="az"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Məzmunun köçürülməsi</title>
<body style="font:16px/1.6 system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1.25rem;color:#102B55">${body}</body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
  );

async function admin(req: Request) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: req.headers });
  return { payload, ok: user?.collection === 'users' && (user as { role?: string }).role === 'admin' };
}

export async function GET(req: Request) {
  const { ok, payload } = await admin(req);
  if (!ok) return html(`<p>Bu səhifə yalnız administrator üçündür. Əvvəl <a href="${payload.config.routes.admin}">admin panelə</a> daxil olun.</p>`, 403);
  return html(`<h1>Başlanğıc məzmunu admin panelə köçür</h1>
<p>Saytın indiki bütün məzmunu (xəbərlər, layihələr, fəaliyyətlər, tərəfdaşlar, platformalar, idarə heyəti, tarixçə, suallar, sayt məlumatları, sayt yazıları və şəkillər; AZ, EN, RU) admin paneldəki bazaya köçürüləcək. Artıq orada olan elementlərə toxunulmur, yəni təkrar basmaq təhlükəsizdir.</p>
<form method="post"><button style="font:inherit;padding:.7rem 1.4rem;border-radius:999px;border:0;background:#1769AA;color:#fff;cursor:pointer">Köçür</button></form>`);
}

// ---- Helpers ----
const others = locales.map((l) => l.code).filter((c) => c !== defaultLocale);
const built = (l: Locale) => builtInContent(l);
const lines = (a: string[] | undefined) => (a ?? []).map((text) => ({ text }));
const src = (s: Source | undefined) => (s ? { label: s.label, url: s.url, accessed: s.accessed } : undefined);
const count = (r: Record<string, number>, k: string) => (r[k] = (r[k] ?? 0) + 1);
/** YYYY-MM-DD as a calendar date at noon UTC (the same day in Baku and in the admin panel) */
const at = (d: string | undefined) => (d ? `${d}T12:00:00.000Z` : null);

/** Whether a media document's file can be served (it is in Vercel Blob, or on disk locally) */
async function stored(ctx: Ctx, filename: string | null | undefined) {
  if (!filename) return false;
  // GET, not HEAD: Payload's file route answers HEAD with 404 even for a stored file
  // The body is read to the end (photos are small): a cancelled body kept the connection busy and the
  // next requests waited for it.
  const res = await fetch(new URL(`/api/media/file/${encodeURIComponent(filename)}`, ctx.origin), { cache: 'no-store' });
  await res.arrayBuffer();
  return res.ok;
}

/** A site photo's file, fetched from the site itself (public/…) */
async function source(ctx: Ctx, src: string) {
  const res = await fetch(new URL(src, ctx.origin));
  if (!res.ok) {
    ctx.report.errors.push(`Şəkil tapılmadı: ${src}`);
    return undefined;
  }
  const data = Buffer.from(await res.arrayBuffer());
  const name = decodeURIComponent(src.split('/').pop() || '');
  return { data, name, mimetype: res.headers.get('content-type') || 'image/jpeg', size: data.length };
}

/** Uploads a site photo once (by file name); alt text and context in every language */
async function mediaId(ctx: Ctx, m: Media | undefined, inLocale: (l: Locale) => Media | undefined) {
  if (!m) return undefined;
  const { payload } = ctx;
  const found = await payload.find({ collection: 'media', where: { seedSrc: { equals: m.src } }, limit: 1, depth: 0 });
  if (found.docs[0]) return found.docs[0].id as number;
  const file = await source(ctx, m.src);
  if (!file) return undefined;
  const doc = await payload.create({
    collection: 'media',
    locale: defaultLocale,
    data: { alt: m.alt, context: m.context, focus: m.focus, source: m.source, seedSrc: m.src },
    file,
    context: { ...ctx.quiet },
  });
  for (const l of others) {
    const t = inLocale(l);
    if (t) await payload.update({ collection: 'media', id: doc.id, locale: l, data: { alt: t.alt, context: t.context }, context: { ...ctx.quiet } });
  }
  ctx.report.images++;
  return doc.id as number;
}

/**
 * Sends the file again for every copied photo whose file the storage lacks: an earlier run could create
 * the document without uploading it. The document, its texts and the pages that use it stay as they are.
 */
async function restoreFiles(ctx: Ctx) {
  const { docs } = await ctx.payload.find({ collection: 'media', where: { seedSrc: { exists: true } }, pagination: false, depth: 0 });
  for (const doc of docs) {
    if (!doc.seedSrc || (await stored(ctx, doc.filename))) continue;
    const file = await source(ctx, doc.seedSrc);
    if (!file) continue;
    try {
      await ctx.payload.update({ collection: 'media', id: doc.id, data: {}, file, context: { ...ctx.quiet } });
      ctx.report.restored++;
    } catch (error) {
      ctx.report.errors.push(`Şəkil yenidən yüklənmədi: ${doc.seedSrc}: ${(error as Error).message}`);
    }
  }
}

type Slugged = { slug: string };
type CollectionSlug = 'news' | 'projects' | 'activities' | 'partners' | 'platforms' | 'events' | 'team' | 'history' | 'faq';
/** Lists whose order is chosen by hand (an "order" field); the others sort by date */
const ordered = new Set<CollectionSlug>(['projects', 'activities', 'partners', 'platforms', 'team', 'faq']);

/**
 * Copies one list. `pick` returns the list in a language; items are matched across languages by slug
 * (or by position for lists without one). `toData` builds the document for one language; `media`
 * resolves the photo fields once, from the Azerbaijani item.
 */
async function copyList<T>(
  ctx: Ctx,
  collection: CollectionSlug,
  pick: (b: Built) => T[],
  toData: (item: T, media: Record<string, unknown>) => Record<string, unknown>,
  media?: (item: T, i: number) => Promise<Record<string, unknown>>,
) {
  const { payload } = ctx;
  const base = pick(built(defaultLocale));
  const bySlug = base.length > 0 && typeof (base[0] as Partial<Slugged>).slug === 'string';
  if (!bySlug && (await payload.count({ collection })).totalDocs > 0) {
    ctx.report.skipped[collection] = base.length;
    return;
  }
  for (const [i, item] of base.entries()) {
    const slug = bySlug ? (item as Slugged).slug : undefined;
    try {
      if (slug) {
        const exists = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0 });
        if (exists.docs[0]) {
          count(ctx.report.skipped, collection);
          continue;
        }
      }
      const m = media ? await media(item, i) : {};
      const doc = await payload.create({ collection, locale: defaultLocale, data: { ...toData(item, m), ...(ordered.has(collection) ? { order: i + 1 } : {}) } as never, context: { ...ctx.quiet } });
      for (const l of others) {
        const list = pick(built(l));
        const t = slug ? list.find((x) => (x as Slugged).slug === slug) : list[i];
        if (t) await payload.update({ collection, id: doc.id, locale: l, data: toData(t, m) as never, context: { ...ctx.quiet } });
      }
      count(ctx.report.created, collection);
    } catch (error) {
      const e = error as Error & { cause?: { message?: string; detail?: string }; data?: { errors?: { message?: string; path?: string }[] } };
      const detail = e.data?.errors?.map((x) => `${x.path}: ${x.message}`).join('; ');
      ctx.report.errors.push(`${collection} ${slug ?? i + 1}: ${detail || e.cause?.message || e.message}`);
    }
  }
}

/** Media of the same item in another language, matched by slug or position */
const sameItem = <T,>(pick: (b: Built) => T[], key: (x: T) => string, item: T) => (l: Locale) => pick(built(l)).find((x) => key(x) === key(item));

async function seed(ctx: Ctx) {
  await restoreFiles(ctx);
  // News
  await copyList(
    ctx,
    'news',
    (b) => b.news,
    (n, m) => ({
      // copied news are published at once (News has drafts)
      _status: 'published', title: n.title, slug: n.slug, date: at(n.date), category: n.category, featured: n.featured ?? false, status: n.status,
      excerpt: n.excerpt, body: n.body.join('\n\n'), relatedProject: n.relatedProject, sources: n.sources, origin: n.origin, ...m,
    }),
    async (n) => {
      const other = sameItem((b) => b.news, (x) => x.slug, n);
      const gallery: number[] = [];
      for (const [i, g] of n.gallery.entries()) {
        const id = await mediaId(ctx, g, (l) => other(l)?.gallery[i]);
        if (id) gallery.push(id);
      }
      return { cover: await mediaId(ctx, n.cover, (l) => other(l)?.cover), gallery };
    },
  );

  // Partners, before the projects that choose from them
  await copyList(ctx, 'partners', (b) => b.partners, (p) => ({
    name: p.name, summary: p.summary, short: p.short, highlights: p.highlights, url: p.url, slug: p.slug, group: p.group,
    onHome: p.onHome ?? false, status: p.status, sources: p.sources,
  }));

  // Projects
  await copyList(
    ctx,
    'projects',
    (b) => b.projects,
    (p, m) => ({
      title: p.title, subtitle: p.subtitle, summary: p.summary, body: p.body.join('\n\n'), period: p.period, role: p.role,
      partners: lines(p.partners), externalUrl: p.externalUrl, slug: p.slug, projectStatus: p.projectStatus, flagship: p.flagship ?? false,
      status: p.status, sources: p.sources,
      milestones: p.milestones.map((x) => ({ date: at(x.date), dateLabel: x.dateLabel, title: x.title, text: x.text, source: src(x.source) })),
      facts: p.facts.map((f) => ({ value: f.value, label: f.label, source: src(f.source) })),
      ...m,
    }),
    async (p) => {
      const other = sameItem((b) => b.projects, (x) => x.slug, p);
      const gallery: number[] = [];
      for (const [i, g] of p.gallery.entries()) {
        const id = await mediaId(ctx, g, (l) => other(l)?.gallery[i]);
        if (id) gallery.push(id);
      }
      const listed = await ctx.payload.find({ collection: 'partners', depth: 0, pagination: false });
      const partnerOrgs = (p.partnerOrgs ?? []).flatMap((slug) => listed.docs.find((d) => d.slug === slug)?.id ?? []);
      return { cover: await mediaId(ctx, p.cover, (l) => other(l)?.cover), gallery, partnerOrgs };
    },
  );

  // Activities
  await copyList(
    ctx,
    'activities',
    (b) => b.activities,
    (a, m) => ({
      title: a.title, summary: a.summary, body: a.body.join('\n\n'), offers: lines(a.offers), audience: lines(a.audience),
      relatedProjects: a.relatedProjects.map((slug) => ({ slug })), relatedNews: (a.relatedNews ?? []).map((slug) => ({ slug })),
      cta: a.cta, slug: a.slug, status: a.status, sources: a.sources, ...m,
    }),
    async (a) => {
      const other = sameItem((b) => b.activities, (x) => x.slug, a);
      const gallery: number[] = [];
      for (const [i, g] of (a.gallery ?? []).entries()) {
        const id = await mediaId(ctx, g, (l) => other(l)?.gallery?.[i]);
        if (id) gallery.push(id);
      }
      return { cover: await mediaId(ctx, a.cover, (l) => other(l)?.cover), gallery };
    },
  );

  // Events
  await copyList(ctx, 'events', (b) => b.events, (e) => ({
    title: e.title, date: at(e.date), place: e.place, organizer: e.organizer, text: e.text, newsSlug: e.newsSlug, slug: e.slug, sources: e.sources,
  }));

  // Platforms
  await copyList(ctx, 'platforms', (b) => b.platforms, (p) => ({
    name: p.name, tagline: p.tagline, summary: p.summary, relation: p.relation, features: lines(p.features), people: p.people ?? [],
    url: p.url, linkLabel: p.linkLabel, secondaryLink: p.secondaryLink, slug: p.slug, theme: p.theme, status: p.status, sources: p.sources,
  }));

  // Questions on /qosul, leadership and history (no slug: matched by position)
  await copyList(ctx, 'faq', (b) => b.involvementFaq, (f) => ({ q: f.q, a: f.a, sources: f.sources ?? [] }));
  await copyList(
    ctx,
    'team',
    (b) => b.team,
    (p, m) => ({ name: p.name, role: p.role, note: p.note, startHere: p.startHere ?? false, status: p.status, sources: p.sources, ...m }),
    async (p, i) => ({ photo: await mediaId(ctx, p.photo, (l) => built(l).team[i]?.photo) }),
  );
  await copyList(ctx, 'history', (b) => b.history, (h) => ({ title: h.title, text: h.text, date: at(h.date), dateLabel: h.dateLabel, source: src(h.source) }));

  // Site information (only while it is empty); the page photos below need its required fields first
  const current = await ctx.payload.findGlobal({ slug: 'site', depth: 0 });
  if (current?.legalName) ctx.report.skipped.site = 1;
  else {
  for (const l of [defaultLocale, ...others]) {
    const b = built(l);
    const s = b.site;
    await ctx.payload.updateGlobal({
      slug: 'site',
      locale: l,
      data: {
        legalName: s.legalName, name: s.name, shortName: s.shortName, englishName: s.englishName, message: s.message, mission: s.mission,
        narrative: s.narrative, vision: s.vision, socialLine: s.socialLine, focusAreas: lines([...s.focusAreas]),
        values: s.values.map((v) => ({ title: v.title, text: v.text })),
        socials: s.socials.map((x) => ({ label: x.label, handle: x.handle, href: x.href })),
        contactChannels: b.contactChannels.map((c) => ({ kind: c.kind, label: c.label, value: c.value, href: c.href, owner: c.owner, status: c.status, sources: c.sources })),
        historyIntro: { ...b.historyIntro },
      },
      context: { ...ctx.quiet },
    });
  }
  count(ctx.report.created, 'site');
  }

  // Site texts (menus, buttons, headings…): every key the code has, added when missing, never overwritten
  const have = new Set(
    (await ctx.payload.find({ collection: 'texts', limit: 5000, pagination: false, depth: 0, select: { key: true } })).docs.map((d) => d.key),
  );
  for (const item of builtInTexts()) {
    if (have.has(item.key)) {
      count(ctx.report.skipped, 'texts');
      continue;
    }
    try {
      const doc = await ctx.payload.create({ collection: 'texts', locale: defaultLocale, data: { key: item.key, group: item.group as never, text: item.text.az }, context: { ...ctx.quiet } });
      for (const l of others) if (item.text[l]) await ctx.payload.update({ collection: 'texts', id: doc.id, locale: l, data: { text: item.text[l] }, context: { ...ctx.quiet } });
      count(ctx.report.created, 'texts');
    } catch (error) {
      ctx.report.errors.push(`texts ${item.key}: ${(error as Error).message}`);
    }
  }

  // Page photos (Site information → Page photos), only while none is chosen
  const withPhotos = await ctx.payload.findGlobal({ slug: 'site', depth: 0 });
  if (!withPhotos?.heroLarge) {
    type M = Built['media']['M'];
    type NM = Built['media']['NM'];
    const m = (k: keyof M) => mediaId(ctx, built(defaultLocale).media.M[k], (l) => built(l).media.M[k]);
    const nm = (k: keyof NM) => mediaId(ctx, built(defaultLocale).media.NM[k], (l) => built(l).media.NM[k]);
    await ctx.payload.updateGlobal({
      slug: 'site',
      data: {
        heroLarge: await m('festivalApplause'),
        heroSmall: await m('festivalBlueDance'),
        aboutPhoto: await m('festivalStage'),
        joinPhoto: await m('festivalEnsemble'),
        projectsFlagship: await nm('jd2024Award'),
        flagshipHero: await nm('jdHall'),
      },
      context: { ...ctx.quiet },
    });
    count(ctx.report.created, 'photos');
  }

}

const names: Record<string, string> = {
  news: 'Xəbərlər', projects: 'Layihələr', activities: 'Fəaliyyətlər', events: 'Tədbirlər', partners: 'Tərəfdaşlar',
  platforms: 'Platformalar', faq: 'Suallar', team: 'İdarə heyəti', history: 'Tarixçə', site: 'Sayt məlumatları', photos: 'Səhifə şəkilləri', texts: 'Sayt yazıları',
};

export async function POST(req: Request) {
  const { payload, ok } = await admin(req);
  if (!ok) return html('<p>Bu əməliyyat yalnız administrator üçündür.</p>', 403);
  const report: Report = { created: {}, skipped: {}, images: 0, restored: 0, errors: [] };
  await seed({ payload, origin: new URL(req.url).origin, report, quiet: { skipRevalidate: true } });
  revalidatePath('/', 'layout');
  const rows = Object.keys(names)
    .map((k) => `<li>${names[k]}: yeni ${report.created[k] ?? 0}${report.skipped[k] ? `, toxunulmayan ${report.skipped[k]}` : ''}</li>`)
    .join('');
  return html(`<h1>Hazırdır</h1>
<ul>${rows}<li>Yüklənən şəkil: ${report.images}</li>${report.restored ? `<li>Yenidən yüklənən şəkil: ${report.restored}</li>` : ''}</ul>
${report.errors.length ? `<p>Problemlər:</p><ul>${report.errors.map((e) => `<li>${e.replace(/</g, '&lt;')}</li>`).join('')}</ul>` : '<p>Problem yoxdur.</p>'}
<p><a href="${payload.config.routes.admin}">Admin panelə qayıt</a> · <a href="/">Saytı aç</a></p>`);
}
