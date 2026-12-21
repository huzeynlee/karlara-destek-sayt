import Link from '@/i18n/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { MissionStatement } from '@/components/home/MissionStatement';
import { ActivitiesTeaser } from '@/components/home/ActivitiesTeaser';
import { FlagshipStory } from '@/components/home/FlagshipStory';
import { StageGallery } from '@/components/home/StageGallery';
import { ChevirStory } from '@/components/home/ChevirStory';
import { JoinBand } from '@/components/home/JoinBand';
import { UpcomingEvents } from '@/components/home/UpcomingEvents';
import { PartnersStrip } from '@/components/home/PartnersStrip';
import { NewsCard } from '@/components/ui/NewsCard';
import { RevealText } from '@/components/motion/RevealText';
import { getOpenCourses, getActivities, getFlagshipProject, getNews, getPartners, getPlatforms, getProject, getSite, getUpcomingEvents, getMedia, getJestdiliLinks } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';
import { StableT } from '@/components/ui/StableT';
import { fill } from '@/i18n';
import { CourseFloat } from '@/components/courses/CourseFloat';
import { formatDate } from '@/lib/format';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const [t, site] = [getT(), await getSite(locale)];
  return pageMetadata({
    title: t.home.metaTitle,
    description: fill(t.home.metaDescription, { legalName: site.legalName, mission: site.mission.toLowerCase() }),
    path: '/',
  });
}

// Rebuilt every 10 minutes: a scheduled news item (News.publishAt) appears soon after its time, and an
// event drops off once its date has passed. Admin changes still refresh the site at once.
export const revalidate = 600;

export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const [site, activities, flagship, festival, latest, upcoming, partners, media] = await Promise.all([
    getSite(locale),
    getActivities(locale),
    getFlagshipProject(locale),
    getProject(locale, 'ii-medeniyyet-festivali'),
    getNews(locale, { limit: 3 }),
    getUpcomingEvents(locale),
    getPartners(locale),
    getMedia(locale),
  ]);
  const [jestdiliLinks, platforms] = await Promise.all([getJestdiliLinks(locale), getPlatforms(locale)]);
  // The nearest group still taking registrations (admin panel: Kurslar)
  const nextCourse = (await getOpenCourses(locale))[0];
  const chevir = platforms.find((p) => p.slug === 'chevir');
  const [lead, ...rest] = latest;

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.legalName,
    alternateName: [site.name, site.englishName],
    description: site.mission,
    url: site.url,
    logo: new URL('/brand/karlara-destek-logo-ig.png', site.url).toString(),
    image: new URL('/brand/og-default.jpg', site.url).toString(),
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Hero legalName={site.legalName} message={site.message} photos={{ applause: media.M.festivalApplause, dance: media.M.festivalBlueDance }} />
      <MissionStatement narrative={site.narrative} mission={site.mission} />

      <section aria-labelledby="activities-title" className="section pt-0">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealText as="h2" id="activities-title" text={t.home.activitiesTitle} className="max-w-[14ch] text-h2 tracking-display" />
            <Link href="/fealiyyetimiz" className="btn btn-secondary self-start px-6 md:self-auto">
              <StableT k="home.allActivities" />
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
          </div>
          <div className="mt-10">
            <ActivitiesTeaser activities={activities} />
          </div>
        </div>
      </section>

      <FlagshipStory project={flagship} links={jestdiliLinks} />

      {chevir && <ChevirStory chevir={chevir} />}

      {festival && (
        <StageGallery
          images={festival.gallery}
          title={t.home.stageTitle}
          text={t.home.stageText}
          href="/xeberler/ii-medeniyyet-festivalindan-goruntuler"
        />
      )}

      <UpcomingEvents events={upcoming} />

      <section aria-labelledby="news-title" className="section border-t border-line">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealText as="h2" id="news-title" text={t.home.newsTitle} className="text-h2 tracking-display" />
            <Link href="/xeberler" className="btn btn-secondary self-start px-6 md:self-auto">
              <StableT k="common.allNews" />
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-12 lg:grid-cols-12">
            {lead && (
              <div className="lg:col-span-7">
                <NewsCard item={lead} size="lg" />
              </div>
            )}
            <div className="grid content-start gap-8 lg:col-span-5 lg:gap-7">
              {rest.map((n) => (
                <NewsCard key={n.slug} item={n} size="row" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <PartnersStrip partners={partners} />

      <JoinBand />
      {nextCourse && (
        <CourseFloat
          title={nextCourse.title}
          meta={`${formatDate(nextCourse.start, locale)} · ${nextCourse.place}`}
          short={formatDate(nextCourse.start, locale).replace(/\s*\d{4}.*$/, '')}
          href="/dersler"
          label={t.courses.lp.more}
          storageKey={`kd-course-${nextCourse.slug}`}
        />
      )}
    </>
  );
}
