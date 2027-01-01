import { PhotoNote } from '@/components/ui/PhotoNote';
import Image from 'next/image';
import Link from '@/i18n/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Gallery } from '@/components/ui/Gallery';
import { NewsCard } from '@/components/ui/NewsCard';
import { PartnerChip } from '@/components/ui/PartnerLogo';
import { SourceList } from '@/components/ui/SourceList';
import { Timeline } from '@/components/home/Timeline';
import { RevealText } from '@/components/motion/RevealText';
import { Parallax } from '@/components/motion/Parallax';
import { getMedia, getNewsForProject, getPartners, getProject, getProjects } from '@/lib/content';
import { defaultLocale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';
import { getT, resolveLocale } from '@/i18n/server';
import { StableT } from '@/components/ui/StableT';
import { fill } from '@/i18n';

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return (await getProjects(defaultLocale)).map((p) => ({ slug: p.slug }));
}

// Rebuilt every 10 minutes, so a scheduled news item (News.publishAt) appears soon after its time
export const revalidate = 600;

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params);
  const p = await getProject(locale, (await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.summary, path: `/layiheler/${p.slug}`, image: p.cover.src });
}

export default async function ProjectPage({ params }: Params) {
  const locale = await resolveLocale(params);
  const p = await getProject(locale, (await params).slug);
  if (!p) notFound();
  const [news, { NM }, listed] = await Promise.all([getNewsForProject(locale, p.slug), getMedia(locale), getPartners(locale)]);
  // Partners chosen from the list (hidden and deleted ones are not in it), then the typed names; a typed name
  // that is in the list takes its logo and link from there, and nobody shows twice
  const partners = [...new Set([...(p.partnerOrgs ?? []).map((s) => listed.find((o) => o.slug === s)), ...p.partners.map((name) => listed.find((o) => o.name === name) ?? name)])].filter((x) => x !== undefined);
  const t = getT();
  // The flagship's own cover is a logo lockup; the page opens on a photograph of the project's own launch instead.
  const heroImage = p.flagship ? NM.jdHall : p.cover;

  return (
    <>
      <section className="pb-14 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="wrap">
          <Breadcrumbs items={[{ href: '/layiheler', label: t.projects.title, k: 'projects.title' }, { label: p.title }]} />
          <div className="mt-10 flex flex-wrap gap-3 text-body-sm text-ink-mute">
            <span className="rounded-pill bg-ice px-3 py-1 font-medium text-ocean">{p.period}</span>
            {p.role && <span className="rounded-pill border border-line px-3 py-1">{t.projects.ourRole}: {p.role}</span>}
          </div>
          <RevealText as="h1" text={p.title} immediate className="mt-6 text-mega tracking-display" />
          <p className="mt-6 max-w-[40ch] font-display font-semibold text-h3 text-ocean">{p.subtitle}</p>
        </div>
      </section>

      <div className="wrap">
        <Parallax className="aspect-[16/10] rounded-xl bg-ice md:aspect-[21/9]" amount={50}>
          <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: heroImage.focus }} />
        </Parallax>
        <PhotoNote media={heroImage} />
      </div>

      <section className="section">
        <div className="wrap grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2 className="text-h2 tracking-display">{t.projects.about}</h2>
            <div className="prose-kd mt-8 text-[1.125rem]">{p.body.map((x, i) => <p key={i}>{x}</p>)}</div>
            {p.externalUrl && (
              <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10 px-7">
                <StableT k="projects.goPlatform" /> <ArrowUpRight size={18} aria-hidden /><span className="sr-only">{t.common.newWindow}</span>
              </a>
            )}
          </div>
          <aside className="col-span-4 space-y-12 md:col-span-8 lg:col-span-4 lg:col-start-9">
            {p.facts.length > 0 && (
              <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
                {p.facts.map((f) => (
                  <div key={f.label} className="border-t border-line pt-5">
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block font-display font-semibold text-h1 leading-none text-ocean">{f.value}</span>
                      <span className="mt-2 block text-body-sm text-ink-soft">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {partners.length > 0 && (
              <div>
                <h2 className="font-sans text-body-sm font-semibold">{t.nav.partners}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {partners.map((x) => (
                    <li key={typeof x === 'string' ? x : x.slug} className="max-w-full"><PartnerChip org={typeof x === 'string' ? { name: x } : x} newWindow={t.common.newWindow} /></li>
                  ))}
                </ul>
              </div>
            )}
            <SourceList sources={p.sources} />
          </aside>
        </div>
      </section>

      {p.milestones.length > 0 && (
        <section aria-labelledby="ms-title" className="bg-navy text-white">
          <div className="wrap section grid-12 gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
                <RevealText as="h2" id="ms-title" text={t.projects.roadmap} className="text-h2 tracking-display text-white" />
                <p className="mt-6 max-w-[36ch] text-body text-sky">{fill(t.projects.roadmapNote, { from: p.milestones[0].dateLabel, to: p.milestones[p.milestones.length - 1].dateLabel })}</p>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
              <Timeline items={p.milestones} />
            </div>
          </div>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section aria-labelledby="gal-title" className="section">
          <div className="wrap">
            <h2 id="gal-title" className="text-h2 tracking-display">{t.projects.photos}</h2>
            <div className="mt-10"><Gallery images={p.gallery} /></div>
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section aria-labelledby="pnews" className="section border-t border-line">
          <div className="wrap">
            <h2 id="pnews" className="text-h2 tracking-display">{t.projects.projectNews}</h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {news.slice(0, 6).map((n) => <NewsCard key={n.slug} item={n} />)}
            </div>
            {news.length > 6 && <Link href="/xeberler" className="btn btn-secondary mt-12"><StableT k="common.allNews" /></Link>}
          </div>
        </section>
      )}
    </>
  );
}
