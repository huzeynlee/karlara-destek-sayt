import Image from 'next/image';
import Link from '@/i18n/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check, GraduationCap } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SourceList } from '@/components/ui/SourceList';
import { NewsCard } from '@/components/ui/NewsCard';
import { Gallery } from '@/components/ui/Gallery';
import { RevealText } from '@/components/motion/RevealText';
import { PrintField } from '@/components/motion/PrintField';
import { contentVariants, getActivities, getActivity, getNews, getNewsForProject, getOpenCourses, getProject } from '@/lib/content';
import { defaultLocale } from '@/i18n/config';
import { formatDate, isExternal } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';
import { fill } from '@/i18n';
import { StableT } from '@/components/ui/StableT';
import { Stable } from '@/components/ui/Stable';
import { getT, resolveLocale } from '@/i18n/server';

type Params = { params: Promise<{ locale: string; slug: string }> };

/** Activities whose page points to the sign language courses (/dersler). Təlim is vocational training for deaf people since 2026-12-18. */
const teachesSignLanguage = new Set(['isaret-dili']);

export async function generateStaticParams() {
  return (await getActivities(defaultLocale)).map((a) => ({ slug: a.slug }));
}

// Rebuilt every 10 minutes, so a scheduled news item (News.publishAt) appears soon after its time
export const revalidate = 600;

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params);
  const a = await getActivity(locale, (await params).slug);
  if (!a) return {};
  return pageMetadata({
    title: a.title,
    description: a.summary,
    path: `/fealiyyetimiz/${a.slug}`,
    image: a.cover.src,
  });
}

/**
 * Activity page (redesigned 2026-12-18, user: "too large and empty"): a compact hero with the photo beside
 * the text, offers as cards next to the description, the courses card on the sign language activities,
 * related projects with their latest news, and the other activities as photo cards.
 */
export default async function ActivityPage({ params }: Params) {
  const locale = await resolveLocale(params);
  const a = await getActivity(locale, (await params).slug);
  if (!a) notFound();
  const [all, ...projects] = await Promise.all([getActivities(locale), ...a.relatedProjects.map((s) => getProject(locale, s))]);
  const related = projects.filter((p): p is NonNullable<typeof p> => !!p);
  const [allNews, ...newsLists] = await Promise.all([getNews(locale), ...related.map((p) => getNewsForProject(locale, p.slug))]);
  const picked = (a.relatedNews ?? []).map((s) => allNews.find((n) => n.slug === s)).filter((n): n is NonNullable<typeof n> => !!n);
  // News chosen for the activity first (in their order), then the latest news of its projects
  const news = [...picked, ...newsLists.flat().sort((x, y) => y.date.localeCompare(x.date))].filter((n, i, list) => list.findIndex((x) => x.slug === n.slug) === i).slice(0, 3);
  const ctaVariants = await contentVariants(
    (l) => getActivity(l, a.slug),
    (x) => x?.cta.label,
  );
  const others = all.filter((x) => x.slug !== a.slug);
  const external = isExternal(a.cta.href);
  const t = getT();
  const nextCourse = teachesSignLanguage.has(a.slug) ? (await getOpenCourses(locale))[0] : undefined;

  return (
    <>
      <section className="relative isolate overflow-hidden pb-12 pt-[calc(var(--header-h)+2.5rem)] md:pb-16">
        <PrintField variant="corner" className="absolute inset-0 -z-10 opacity-70" delay={0.2} />
        <div className="wrap">
          <Breadcrumbs
            items={[
              {
                href: '/fealiyyetimiz',
                label: t.activities.title,
                k: 'activities.title',
              },
              { label: a.title },
            ]}
          />
          {/* From 820px: text left (title above, actions below), photo right over both rows. Phones and small tablets: title, photo, actions. */}
          <div className="mt-8 grid-12 gap-y-8 md:grid-rows-[auto_1fr] md:gap-y-0">
            <div className="col-span-4 md:col-span-4 md:row-start-1 md:self-end lg:col-span-6">
              <RevealText as="h1" text={a.title} immediate className="font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)] font-extrabold leading-[1.02] tracking-display text-navy" />
              <p className="mt-6 max-w-[44ch] text-lead text-ink-soft">{a.summary}</p>
            </div>
            <figure className="col-span-4 md:col-span-4 md:col-start-5 md:row-span-2 md:row-start-1 md:self-center lg:col-span-6 lg:col-start-7">
              <div className="kd-photo relative aspect-[4/3] overflow-hidden rounded-xl bg-ice sm:aspect-[16/9] md:aspect-[4/3]">
                <Image src={a.cover.src} alt={a.cover.alt} fill priority sizes="(min-width: 1080px) 640px, 100vw" className="object-cover" style={{ objectPosition: a.cover.focus }} />
                {a.cover.context && (
                  <figcaption className="kd-caption absolute bottom-3 left-3 right-3 w-fit max-w-[calc(100%-1.5rem)] rounded-pill bg-navy/70 px-3 py-1.5 text-[0.8125rem] text-white backdrop-blur-md">
                    {t.common.photo}: {a.cover.context}
                  </figcaption>
                )}
              </div>
            </figure>
            <div className="col-span-4 md:col-span-4 md:row-start-2 md:self-start lg:col-span-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8">
                {external ? (
                  <a href={a.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-7">
                    <Stable text={a.cta.label} variants={ctaVariants} /> <ArrowUpRight size={18} aria-hidden />
                    <span className="sr-only">{t.common.newWindow}</span>
                  </a>
                ) : (
                  <Link href={a.cta.href} className="btn btn-primary px-7">
                    <Stable text={a.cta.label} variants={ctaVariants} /> <ArrowRight size={18} aria-hidden className="btn-icon" />
                  </Link>
                )}
                {/* No second button when the main action already leads to the contact page. */}
                {a.cta.href !== '/elaqe' && (
                  <Link href="/elaqe" className="btn btn-secondary px-7">
                    <StableT k="activities.haveQuestion" />
                  </Link>
                )}
              </div>
              <div className="mt-8 border-t border-line pt-6 lg:mt-10">
                <h2 className="text-body-sm font-semibold text-ink-mute">{t.activities.audience}</h2>
                {/* Phones: one swipeable row, so four long chips do not push the page down. A chip is never wider
                    than the screen (long text takes two lines), and the next one always shows at the edge. */}
                <ul className="kd-chip-row mt-3 flex items-center gap-2 sm:flex-wrap">
                  {a.audience.map((x) => (
                    <li key={x} className="kd-chip max-w-[74vw] shrink-0 rounded-3xl bg-ice px-4 py-2 text-body-sm font-medium text-navy sm:max-w-none sm:rounded-pill">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-8 md:pt-10">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 className="text-h3 text-navy">{t.activities.description}</h2>
            <div className="prose-kd mt-5 text-[1.0625rem]">
              {a.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <h2 className="text-h3 text-navy">{t.activities.offers}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
              {a.offers.map((o) => (
                <li key={o} className="kd-panel flex gap-4 rounded-xl p-5 text-body text-ink">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ice text-ocean">
                    <Check size={18} aria-hidden />
                  </span>
                  <span className="pt-1.5">{o}</span>
                </li>
              ))}
            </ul>

            {nextCourse && (
              <Link href="/dersler" className="kd-course-promo group mt-6 flex items-center gap-5 rounded-xl p-6 text-white">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/15">
                  <GraduationCap size={28} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 text-body-sm font-semibold text-sky">
                    <span aria-hidden className="kd-course-dot" />
                    {fill(t.courses.lp.nextGroup, {
                      date: formatDate(nextCourse.start, locale),
                    })}
                  </span>
                  <span className="mt-1 block font-display text-h4 font-semibold">{t.nav.lessonsHint}</span>
                </span>
                <span className="hidden shrink-0 items-center gap-2 text-body-sm font-semibold sm:inline-flex">
                  {t.courses.lp.more}
                  <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )}
          </div>
          {/* Photos of the activity: full-width row, each opens in the lightbox (arrows, keys, swipe) */}
          {!!a.gallery?.length && (
            <div className="col-span-4 md:col-span-8 lg:col-span-12">
              <h2 className="sr-only">{t.common.gallery}</h2>
              <Gallery images={a.gallery} variant="row" />
            </div>
          )}
        </div>
      </section>

      {(related.length > 0 || news.length > 0) && (
        <section aria-labelledby={related.length ? 'rel-projects' : 'rel-news'} className="section bg-ice">
          <div className="wrap">
            {related.length > 0 && (
              <>
                <h2 id="rel-projects" className="text-h2 tracking-display text-navy">
                  {t.activities.relatedProjects}
                </h2>
                <ul className={`mt-8 grid gap-6 ${related.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {related.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/layiheler/${p.slug}`}
                        className={`kd-tile group flex h-full flex-col justify-between gap-6 rounded-lg bg-surface p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-lift ${related.length > 1 ? '' : 'md:flex-row md:items-end md:p-9'}`}
                      >
                        <span>
                          <span className="text-body-sm text-ink-mute">{p.period}</span>
                          <span className="mt-2 block font-display text-h3 font-semibold">{p.title}</span>
                          <span className="mt-3 block max-w-[64ch] text-body-sm text-ink-soft">{p.summary}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2 text-body-sm font-semibold text-ocean">
                          {t.activities.viewProject} <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {news.length > 0 && (
              <>
                {related.length > 0 ? (
                  <h3 className="mt-14 text-h3 text-navy">{t.activities.relatedNews}</h3>
                ) : (
                  <h2 id="rel-news" className="text-h2 tracking-display text-navy">
                    {t.activities.relatedNews}
                  </h2>
                )}
                <ul className={`grid gap-6 sm:grid-cols-2 md:grid-cols-3 sm:max-md:[&>li:nth-child(n+3)]:hidden ${related.length ? 'mt-6' : 'mt-8'}`}>
                  {news.map((n) => (
                    <li key={n.slug}>
                      <NewsCard item={n} size="md" headingLevel={3} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      <nav aria-labelledby="other-acts" className="section">
        <div className="wrap">
          <h2 id="other-acts" className="text-h2 tracking-display text-navy">
            {t.activities.others}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 sm:max-md:[&>li:nth-child(n+3)]:hidden">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/fealiyyetimiz/${o.slug}`} className="kd-tile group flex h-full flex-col overflow-hidden rounded-xl bg-surface">
                  <span className="relative block aspect-[16/10] overflow-hidden bg-ice">
                    <Image
                      src={o.cover.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      style={{ objectPosition: o.cover.focus }}
                    />
                  </span>
                  <span className="flex flex-1 flex-col gap-3 p-6">
                    <span className="flex items-center justify-between gap-4 font-display text-h3 font-semibold text-navy">
                      {o.title}
                      <ArrowRight size={20} aria-hidden className="shrink-0 text-ocean transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-body-sm text-ink-soft">{o.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Sources as a quiet footnote at the end, not in the reading column */}
      <div className="wrap pb-16">
        <div className="kd-sources-foot border-t border-line pt-6">
          <SourceList sources={a.sources} />
        </div>
      </div>
    </>
  );
}
