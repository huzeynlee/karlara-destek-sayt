/**
 * Reading Payload CMS (src/payload.config.ts) for src/lib/content.ts.
 *
 * Every function returns null when the CMS cannot be used, and the getters then fall back to the
 * built-in content in src/content. That covers three states, so merging the backend never breaks the site:
 *   1. no DATABASE_URI (Payload is not even loaded),
 *   2. a database that is connected but still empty (before the seed script ran),
 *   3. a database error (logged, the page still renders).
 * The results are mapped to the same types as the built-in content (src/content/types.ts).
 */
import 'server-only';
import { cache } from 'react';
import type { Payload } from 'payload';
import type { Activity, ContactChannel, Course, EventItem, FaqItem, Locale, Media, Milestone, NewsItem, PartnerOrg, Person, Platform, Project, Source } from '@/content/types';
import type {
  Activity as ActivityDoc,
  Event as EventDoc,
  Course as CourseDoc,
  Faq as FaqDoc,
  History as HistoryDoc,
  Media as MediaDoc,
  News as NewsDoc,
  Partner as PartnerDoc,
  Platform as PlatformDoc,
  Project as ProjectDoc,
  Site as SiteDoc,
  Team as TeamDoc,
} from '@/payload-types';
import { locales } from '@/i18n/config';

/** DATABASE_URI, or DATABASE_URL as Vercel's Neon integration names it (the same rule as payload.config.ts) */
export const cmsEnabled = () => Boolean(process.env.DATABASE_URI || process.env.DATABASE_URL);

/** A calendar day from the admin panel as YYYY-MM-DD, read in Baku time so a day never shifts at midnight */
const day = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString('sv-SE', { timeZone: 'Asia/Baku' }) : '');

let client: Promise<Payload> | null = null;
function payload() {
  client ??= (async () => {
    const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
    return getPayload({ config });
  })();
  return client;
}

function toSource(s: { label?: string | null; url?: string | null; accessed?: string | null } | null | undefined): Source | undefined {
  return s?.label && s.url ? { label: s.label, url: s.url, accessed: s.accessed ?? '' } : undefined;
}

function toMedia(m: number | MediaDoc | null | undefined): Media | undefined {
  if (!m || typeof m === 'number' || !m.url) return undefined;
  return {
    src: m.url,
    width: m.width ?? 1600,
    height: m.height ?? 1000,
    alt: m.alt ?? '',
    source: toSource(m.source),
    focus: m.focus ?? undefined,
    context: m.context ?? undefined,
  };
}

function toNews(d: NewsDoc): NewsItem {
  return {
    slug: d.slug ?? '',
    // A draft may still have empty required fields: never fail on them
    title: d.title ?? '',
    date: day(d.date),
    category: d.category,
    excerpt: d.excerpt ?? '',
    body: (d.body ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    cover: toMedia(d.cover),
    gallery: (d.gallery ?? []).map(toMedia).filter((m): m is Media => Boolean(m)),
    featured: d.featured ?? undefined,
    relatedProject: d.relatedProject || undefined,
    sources: (d.sources ?? []).map(toSource).filter((s): s is Source => Boolean(s)),
    origin: d.origin ?? undefined,
    status: d.status,
  };
}

const byDateDesc = (a: NewsItem, b: NewsItem) => b.date.localeCompare(a.date);

/** Draft view (app/api/draft, signed-in editors only); false outside a request (build, static params) */
async function inDraftView() {
  try {
    const { draftMode } = await import('next/headers');
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

/**
 * All published news in the locale (untranslated fields fall back to Azerbaijani), newest first; items
 * without a date last. Published means: status "published" and no publish time in the future (scheduled
 * items appear once their time has passed; the news pages refresh every 10 minutes). In draft view: every
 * item, with its latest draft.
 */
export const cmsNews = cache(async (locale: Locale): Promise<NewsItem[] | null> => {
  if (!cmsEnabled()) return null;
  try {
    const p = await payload();
    const draft = await inDraftView();
    const where = draft
      ? undefined
      : { and: [{ _status: { equals: 'published' } }, { or: [{ publishAt: { exists: false } }, { publishAt: { less_than_equal: new Date().toISOString() } }] }] };
    const { docs } = await p.find({ collection: 'news', locale, fallbackLocale: 'az', depth: 1, limit: 1000, pagination: false, draft, where: where as never });
    // Nothing published yet in a filled collection is a real empty list, not a reason to show the built-in news
    if (docs.length === 0) return (await p.count({ collection: 'news' })).totalDocs > 0 ? [] : null;
    return docs.map(toNews).sort(byDateDesc);
  } catch (error) {
    console.error('[cms] news: falling back to the built-in content', error);
    return null;
  }
});

// ---- Shared mapping helpers ----
type Group = { label?: string | null; url?: string | null; accessed?: string | null } | null | undefined;
const paras = (s: string | null | undefined) => (s ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const linesOf = (a: { text?: string | null }[] | null | undefined) => (a ?? []).map((r) => r.text ?? '').filter(Boolean);
const sources = (a: Group[] | null | undefined) => (a ?? []).map(toSource).filter((s): s is Source => Boolean(s));
/** A citation the site always shows (timelines, facts): never undefined */
const source = (g: Group): Source => toSource(g) ?? { label: '', url: '', accessed: '' };
const medias = (a: (number | MediaDoc)[] | null | undefined) => (a ?? []).map(toMedia).filter((m): m is Media => Boolean(m));

/** Every document of a collection in the locale (Azerbaijani where untranslated); null when there are none or on error */
async function all<T>(collection: 'projects' | 'activities' | 'courses' | 'partners' | 'platforms' | 'team' | 'history' | 'events' | 'faq', locale: Locale, sort: string): Promise<T[] | null> {
  if (!cmsEnabled()) return null;
  try {
    const p = await payload();
    const { docs } = await p.find({ collection, locale, fallbackLocale: 'az', depth: 1, limit: 1000, pagination: false, sort });
    return docs.length ? (docs as T[]) : null;
  } catch (error) {
    console.error(`[cms] ${collection}: falling back to the built-in content`, error);
    return null;
  }
}

/**
 * Every partner, the hidden ones too: only for the two readers below, which keep those off the site. When the
 * last partner was deleted in a filled panel the list is really empty, not a reason to bring the built-in names back.
 */
const partnerRows = cache(async (locale: Locale): Promise<PartnerDoc[] | null> => {
  const rows = await all<PartnerDoc>('partners', locale, 'order');
  if (rows || !cmsEnabled()) return rows;
  try {
    const p = await payload();
    const [partners, projects] = await Promise.all([p.count({ collection: 'partners' }), p.count({ collection: 'projects' })]);
    return partners.totalDocs === 0 && projects.totalDocs > 0 ? [] : null;
  } catch {
    return null; // already logged by all()
  }
});

/**
 * A project's partners: the addresses of listed ones (the page takes name, logo and link from cmsPartners) and
 * the other names. A typed name that is in the list, in any language (a name typed only in Azerbaijani shows on
 * the other pages too), counts as chosen from it, so a hidden partner does not slip through as plain text.
 */
function projectPartners(d: ProjectDoc, listed: PartnerDoc[]) {
  const hidden = new Set(listed.filter((p) => p.hidden).map((p) => p.slug));
  const slugOf = new Map(listed.map((p) => [p.name?.trim(), p.slug ?? '']));
  const typed = linesOf(d.partners).map((name) => name.trim());
  const chosen = (d.partnerOrgs ?? []).map((p) => (typeof p === 'object' && p?.slug) || '');
  return {
    partnerOrgs: [...new Set([...chosen, ...typed.map((name) => slugOf.get(name) ?? '')])].filter((slug) => slug && !hidden.has(slug)),
    partners: typed.filter((name) => name && !slugOf.has(name)),
  };
}

export const cmsProjects = cache(async (locale: Locale): Promise<Project[] | null> => {
  const [rows, ...listed] = await Promise.all([all<ProjectDoc>('projects', locale, 'order'), ...locales.map((l) => partnerRows(l.code))]);
  return rows?.map((d) => ({
    slug: d.slug ?? '',
    title: d.title,
    subtitle: d.subtitle,
    summary: d.summary,
    body: paras(d.body),
    period: d.period,
    projectStatus: d.projectStatus,
    flagship: d.flagship ?? undefined,
    role: d.role,
    ...projectPartners(d, listed.flatMap((l) => l ?? [])),
    cover: toMedia(d.cover) as Media,
    gallery: medias(d.gallery),
    milestones: (d.milestones ?? []).map((m) => ({ date: day(m.date), dateLabel: m.dateLabel, title: m.title, text: m.text, source: source(m.source) })),
    facts: (d.facts ?? []).map((f) => ({ value: f.value, label: f.label, source: source(f.source) })),
    externalUrl: d.externalUrl || undefined,
    status: d.status,
    sources: sources(d.sources),
  })) ?? null;
});

export const cmsActivities = cache(async (locale: Locale): Promise<Activity[] | null> =>
  (await all<ActivityDoc>('activities', locale, 'order'))?.map((d) => ({
    slug: d.slug ?? '',
    title: d.title,
    summary: d.summary,
    body: paras(d.body),
    offers: linesOf(d.offers),
    audience: linesOf(d.audience),
    cover: toMedia(d.cover) as Media,
    gallery: medias(d.gallery),
    relatedProjects: (d.relatedProjects ?? []).map((r) => r.slug),
    relatedNews: (d.relatedNews ?? []).map((r) => r.slug),
    cta: { label: d.cta.label, href: d.cta.href },
    status: d.status,
    sources: sources(d.sources),
  })) ?? null,
);

/** Partners without the hidden ones ("Saytda gizlət"): no page, count or JSON-LD ever sees those */
export const cmsPartners = cache(async (locale: Locale): Promise<PartnerOrg[] | null> =>
  (await partnerRows(locale))?.filter((d) => !d.hidden).map((d) => ({
    slug: d.slug ?? '',
    name: d.name,
    group: d.group,
    url: d.url || undefined,
    summary: d.summary,
    short: d.short || undefined,
    // An unticked box may be stored as empty: here that means no (the panel's switch shows it as off)
    onHome: Boolean(d.onHome),
    onAbout: d.onAbout ?? true,
    logo: toMedia(d.logo),
    highlights: (d.highlights ?? []).map((h) => ({ dateLabel: h.dateLabel, text: h.text })),
    status: d.status,
    sources: sources(d.sources),
  })) ?? null,
);

export const cmsPlatforms = cache(async (locale: Locale): Promise<Platform[] | null> =>
  (await all<PlatformDoc>('platforms', locale, 'order'))?.map((d) => ({
    slug: d.slug ?? '',
    name: d.name,
    theme: d.theme,
    url: d.url,
    tagline: d.tagline,
    summary: d.summary,
    relation: d.relation,
    features: linesOf(d.features),
    people: (d.people ?? []).map((p) => ({ name: p.name, role: p.role })),
    linkLabel: d.linkLabel,
    secondaryLink: d.secondaryLink?.label && d.secondaryLink.url ? { label: d.secondaryLink.label, url: d.secondaryLink.url } : undefined,
    status: d.status,
    sources: sources(d.sources),
  })) ?? null,
);

export const cmsTeam = cache(async (locale: Locale): Promise<Person[] | null> =>
  (await all<TeamDoc>('team', locale, 'order'))?.map((d) => ({ name: d.name, role: d.role, note: d.note || undefined, photo: toMedia(d.photo), startHere: d.startHere || undefined, status: d.status, sources: sources(d.sources) })) ?? null,
);

export const cmsHistory = cache(async (locale: Locale): Promise<Milestone[] | null> =>
  (await all<HistoryDoc>('history', locale, 'date'))?.map((d) => ({ date: day(d.date), dateLabel: d.dateLabel, title: d.title, text: d.text, source: source(d.source) })) ?? null,
);

export const cmsEvents = cache(async (locale: Locale): Promise<EventItem[] | null> =>
  (await all<EventDoc>('events', locale, '-date'))?.map((d) => ({
    slug: d.slug ?? '',
    title: d.title,
    date: day(d.date),
    place: d.place,
    organizer: d.organizer,
    text: d.text,
    newsSlug: d.newsSlug || undefined,
    sources: sources(d.sources),
  })) ?? null,
);

/** Course groups; whatsapp '' means the site's WhatsApp number (filled in by lib/content) */
export const cmsCourses = cache(async (locale: Locale): Promise<Course[] | null> =>
  (await all<CourseDoc>('courses', locale, 'start'))?.map((d) => ({
    slug: d.slug ?? '',
    title: d.title,
    level: d.level,
    format: d.format,
    place: d.place,
    start: day(d.start),
    deadline: day(d.deadline),
    schedule: d.schedule,
    duration: d.duration,
    seatsTotal: d.seatsTotal,
    seatsLeft: d.seatsLeft,
    price: d.price,
    summary: d.summary,
    learn: linesOf(d.learn),
    whatsapp: d.whatsapp ?? '',
  })) ?? null,
);

export const cmsFaq = cache(async (locale: Locale): Promise<FaqItem[] | null> =>
  (await all<FaqDoc>('faq', locale, 'order'))?.map((d) => ({ q: d.q, a: d.a, sources: d.sources?.length ? sources(d.sources) : undefined })) ?? null,
);

/** Site information; null until it has been filled in (the legal name is required there) */
export const cmsSite = cache(async (locale: Locale): Promise<SiteDoc | null> => {
  if (!cmsEnabled()) return null;
  try {
    const p = await payload();
    const doc = await p.findGlobal({ slug: 'site', locale, fallbackLocale: 'az', depth: 1 });
    return doc?.legalName ? doc : null;
  } catch (error) {
    console.error('[cms] site: falling back to the built-in content', error);
    return null;
  }
});

export function siteChannels(d: SiteDoc): ContactChannel[] {
  return (d.contactChannels ?? []).map((c) => ({
    kind: c.kind,
    label: c.label,
    value: c.value,
    href: c.href,
    owner: c.owner,
    status: c.status,
    sources: sources(c.sources),
  }));
}

/** Site information over the built-in object: only the fields the admin panel holds are replaced */
export function mergeSite<T extends object>(base: T, d: SiteDoc): T {
  return {
    ...base,
    legalName: d.legalName,
    name: d.name,
    shortName: d.shortName,
    englishName: d.englishName || (base as { englishName?: string }).englishName,
    message: d.message,
    mission: d.mission,
    narrative: d.narrative,
    vision: d.vision,
    socialLine: d.socialLine,
    focusAreas: d.focusAreas?.length ? linesOf(d.focusAreas) : (base as { focusAreas?: unknown }).focusAreas,
    values: d.values?.length ? d.values.map((v) => ({ title: v.title, text: v.text })) : (base as { values?: unknown }).values,
    socials: d.socials?.length ? d.socials.map((s) => ({ label: s.label, handle: s.handle, href: s.href })) : (base as { socials?: unknown }).socials,
  } as T;
}

/** Stores a form submission in the admin panel (Müraciətlər). Returns false when the CMS is off or the write fails. */
export async function cmsSaveSubmission(data: {
  kind: 'konullu' | 'terefdas' | 'istirak' | 'elaqe';
  locale: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  choice: string;
  signLevel: string;
  message: string;
  consent: boolean;
  course: string;
}): Promise<boolean> {
  if (!cmsEnabled()) return false;
  try {
    const p = await payload();
    await p.create({ collection: 'submissions', overrideAccess: true, data });
    return true;
  } catch (error) {
    console.error('[cms] submission not stored', error);
    return false;
  }
}

/** Page photos chosen in Site information (each undefined when not chosen) */
export function pagePhotos(d: SiteDoc) {
  return {
    heroLarge: toMedia(d.heroLarge),
    heroSmall: toMedia(d.heroSmall),
    aboutPhoto: toMedia(d.aboutPhoto),
    projectsFlagship: toMedia(d.projectsFlagship),
    flagshipHero: toMedia(d.flagshipHero),
    joinPhoto: toMedia(d.joinPhoto),
  };
}

/** Site texts edited in the admin panel (collection "texts"): key → wording per language; null when none */
export const cmsTexts = cache(async (): Promise<Record<string, Partial<Record<Locale, string>>> | null> => {
  if (!cmsEnabled()) return null;
  try {
    const p = await payload();
    const { docs } = await p.find({ collection: 'texts', locale: 'all', depth: 0, limit: 5000, pagination: false });
    if (!docs.length) return null;
    const out: Record<string, Partial<Record<Locale, string>>> = {};
    for (const d of docs) {
      const text = (d as unknown as { text?: Partial<Record<Locale, string | null>> }).text ?? {};
      const entry: Partial<Record<Locale, string>> = {};
      for (const [l, v] of Object.entries(text)) if (typeof v === 'string' && v.trim()) entry[l as Locale] = v;
      if (Object.keys(entry).length) out[d.key] = entry;
    }
    return out;
  } catch (error) {
    console.error('[cms] texts: using the built-in texts', error);
    return null;
  }
});
