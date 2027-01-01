import { PhotoNote } from '@/components/ui/PhotoNote';
import { PartnerChip } from '@/components/ui/PartnerLogo';
import Image from 'next/image';
import Link from '@/i18n/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SourceList } from '@/components/ui/SourceList';
import { TeamCarousel } from '@/components/people/TeamCarousel';
import { Timeline } from '@/components/home/Timeline';
import { Parallax } from '@/components/motion/Parallax';
import { RevealText } from '@/components/motion/RevealText';
import { PrintField } from '@/components/motion/PrintField';
import { Reveal } from '@/components/motion/Reveal';
import { contentVariants, getMedia, getOrgHistory, getOrgHistoryIntro, getPartners, getSite, getSources, getTeam } from '@/lib/content';
import { Stable } from '@/components/ui/Stable';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';
import { StableT } from '@/components/ui/StableT';
import { fill } from '@/i18n';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.about.title, description: t.about.metaDescription, path: '/haqqimizda' });
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const [history, partners, site, team, orgHistoryIntro, S] = await Promise.all([getOrgHistory(locale), getPartners(locale), getSite(locale), getTeam(locale), getOrgHistoryIntro(locale), getSources()]);
  const { M } = await getMedia(locale);
  // "Haqqımızda səhifəsində göstər" in the admin panel; hidden partners are not in the list at all
  const shownPartners = partners.filter((p) => p.onAbout !== false);

  // About page: the organisation, its leadership (names and roles only) and its sponsors
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t.about.title,
    mainEntity: {
      '@type': 'NGO',
      name: site.legalName,
      alternateName: [site.name, site.englishName],
      description: site.mission,
      url: site.url,
      member: team.map((p) => ({ '@type': 'OrganizationRole', roleName: p.role, member: { '@type': 'Person', name: p.name } })),
      sponsor: shownPartners.filter((p) => p.group === 'sponsor').map((p) => ({ '@type': 'Organization', name: p.name, ...(p.url ? { url: p.url } : {}) })),
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero title={t.about.title} lead={`${site.legalName}. ${site.mission}.`} crumbs={[{ label: t.about.title }]}>
        <p className="mt-4 text-body-sm text-ink-mute">{fill(t.about.englishName, { name: site.englishName })}</p>
      </PageHero>

      <div className="wrap">
        <Parallax className="aspect-[16/10] rounded-xl bg-ice md:aspect-[21/9]" amount={50}>
          <Image src={M.festivalStage.src} alt={M.festivalStage.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: M.festivalStage.focus }} />
        </Parallax>
        <PhotoNote media={M.festivalStage} />
      </div>

      <section aria-labelledby="who" className="section">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="who" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">{t.about.who}</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <p className="font-display font-semibold text-h3 leading-snug">{site.narrative}</p>
            <h3 className="mt-12 font-sans text-body font-semibold">{t.about.focusAreas}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.focusAreas.map((a) => (
                <li key={a} className="rounded-pill bg-ice px-4 py-2 text-body-sm font-medium text-ocean">{a}</li>
              ))}
            </ul>
            <SourceList sources={[S.igProfile]} className="mt-8" />
          </div>
        </div>
      </section>

      <section aria-labelledby="vision" className="bg-navy text-white">
        <div className="wrap section">
          <RevealText as="h2" id="vision" text={t.about.vision} className="text-h2 tracking-display text-white" />
          <p className="mt-8 max-w-[34ch] font-display font-semibold text-h2 leading-tight text-sky">{site.vision}</p>
          <ul className="mt-16 grid gap-x-8 gap-y-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-5">
            {site.values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06}>
                  <h3 className="font-display font-semibold text-h4 text-white">{v.title}</h3>
                  <p className="mt-3 text-body-sm text-white/75">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-body-sm text-white/60">{t.about.visionDraft}</p>
        </div>
      </section>

      <section aria-labelledby="path" className="section">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <RevealText as="h2" id="path" text={orgHistoryIntro.title} className="text-h2 tracking-display" />
              <p className="mt-6 max-w-[36ch] text-body text-ink-soft">{orgHistoryIntro.lead}</p>
              <p className="mt-3 max-w-[36ch] text-body-sm text-ink-mute">{orgHistoryIntro.note}</p>
              <Link href="/xeberler" className="btn btn-secondary mt-8 px-6"><Stable text={orgHistoryIntro.allNews} variants={await contentVariants(getOrgHistoryIntro, (x) => x.allNews)} /> <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <Timeline items={history} tone="light" />
          </div>
        </div>
      </section>

      <section aria-labelledby="team" data-tone="dark" className="ground-deep section relative isolate overflow-hidden">
        <PrintField variant="band" className="absolute inset-0 -z-10 opacity-60" />
        <div className="wrap">
          <TeamCarousel
            title={t.about.team}
            headingId="team"
            labels={{ prev: t.common.previous, next: t.common.next }}
            people={team.map((p) => ({ name: p.name, role: p.role, area: p.note, photo: p.photo?.src, focus: p.photo?.focus }))}
            // opens on the first person ticked "Karusel bu şəxsdən başlasın" in the admin panel; the order stays
            startIndex={Math.max(0, team.findIndex((p) => p.startHere))}
          />
        </div>
      </section>

      {/* Short pointer: the full list with dates and sources is on /terefdaslar */}
      <section aria-labelledby="partners" className="section bg-ice">
        <div className="wrap grid-12 gap-y-8 lg:items-end">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <RevealText as="h2" id="partners" text={t.partners.title} className="text-h2 tracking-display" />
            <p className="mt-5 max-w-[40ch] text-body text-ink-soft">{t.partners.aboutTeaser}</p>
            <Link href="/terefdaslar" className="btn btn-secondary mt-8 px-6"><StableT k="partners.aboutLink" /> <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
          </div>
          {shownPartners.length > 0 && (
            <ul className="col-span-4 flex flex-wrap gap-2 md:col-span-8 lg:col-span-6 lg:col-start-7">
              {shownPartners.map((p) => (
                <li key={p.slug} className="max-w-full"><PartnerChip org={p} /></li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="cta" className="section">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="cta" className="max-w-[22ch] text-h2 tracking-display">{t.cta.joinOrContact}</h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/qosul" className="btn btn-primary px-7"><StableT k="joinPage.title" /> <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
            <Link href="/elaqe" className="btn btn-secondary px-7"><StableT k="nav.contact" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
