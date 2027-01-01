import Image from 'next/image';
import Link from '@/i18n/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Parallax } from '@/components/motion/Parallax';
import { RevealText } from '@/components/motion/RevealText';
import { contentVariants, getMedia, getPlatforms, getProjects } from '@/lib/content';
import { PlatformPortals } from '@/components/projects/PlatformPortals';
import { pageMetadata } from '@/lib/seo';
import { StableT } from '@/components/ui/StableT';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.projects.title, description: t.projects.metaDescription, path: '/layiheler' });
}

export default async function ProjectsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const statusLabel = t.projects.status;
  const [projects, platforms] = await Promise.all([getProjects(locale), getPlatforms(locale)]);
  const platformLabels = Object.fromEntries(await Promise.all(platforms.map(async (p) => [p.slug, await contentVariants(getPlatforms, (xs) => xs.find((x) => x.slug === p.slug)?.linkLabel)] as const)));
  const { NM } = await getMedia(locale);
  const flagship = projects.find((p) => p.flagship)!;
  const others = projects.filter((p) => !p.flagship);

  return (
    <>
      <PageHero
        title={t.projects.title}
        lead={t.projects.lead}
        crumbs={[{ label: t.projects.title }]}
      />

      <section aria-labelledby="flagship-p" className="pb-section">
        <div className="wrap">
          <article className="grid-12 gap-y-10 overflow-hidden rounded-xl ground-deep text-white">
            <div className="col-span-4 p-8 md:col-span-8 md:p-12 lg:col-span-6 lg:p-16">
              <div className="flex flex-wrap items-center gap-3 text-body-sm">
                <span className="rounded-pill bg-electric px-3 py-1 font-semibold text-ink">{t.projects.flagshipBadge}</span>
                <span className="text-white/75">{flagship.period}</span>
                <span className="text-white/75">{statusLabel[flagship.projectStatus]}</span>
              </div>
              <h2 id="flagship-p" className="mt-8 text-h1 tracking-display text-white">{flagship.title}</h2>
              <p className="mt-4 font-display font-semibold text-h4 text-sky">{flagship.subtitle}</p>
              <p className="mt-6 max-w-[48ch] text-body text-white/85">{flagship.summary}</p>
              {/* The numbers are on the home page and the project page; here the card says what the Association does in it. */}
              <p className="mt-10 border-t border-white/20 pt-8 text-body text-white/85">
                <span className="block text-body-sm font-semibold text-sky">{t.projects.ourRole}</span>
                <span className="mt-2 block max-w-[48ch]">{flagship.role}</span>
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={`/layiheler/${flagship.slug}`} className="btn btn-light px-6"><StableT k="home.projectStory" /> <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
                <a href={flagship.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-6">Jestdili.az <ArrowUpRight size={18} aria-hidden /><span className="sr-only">{t.common.newWindow}</span></a>
              </div>
            </div>
            <div className="relative col-span-4 min-h-[320px] md:col-span-8 lg:col-span-6">
              <div className="absolute inset-0"><Parallax className="h-full" amount={30}>
                <Image src={NM.jd2024Award.src} alt={NM.jd2024Award.alt} fill sizes="(min-width: 1080px) 50vw, 100vw" className="object-cover" style={{ objectPosition: NM.jd2024Award.focus }} />
              </Parallax></div>
              {NM.jd2024Award.context && <p className="absolute bottom-4 left-4 rounded-pill bg-ink/70 px-3 py-1 text-body-sm text-white">{t.common.photo}: {NM.jd2024Award.context}</p>}
            </div>
          </article>
        </div>
      </section>

      <PlatformPortals items={platforms} labels={platformLabels} />

      <section aria-labelledby="participation" className="section border-t border-line">
        <div className="wrap">
          <RevealText as="h2" id="participation" text={t.projects.participation} className="max-w-[18ch] text-h2 tracking-display" />
          <ul className="mt-12 space-y-16">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/layiheler/${p.slug}`} className="group grid-12 items-center gap-y-6">
                  <span className="img-zoom relative col-span-4 block aspect-[16/10] overflow-hidden rounded-lg bg-ice md:col-span-4 lg:col-span-6">
                    <Image src={p.cover.src} alt="" fill sizes="(min-width: 1080px) 45vw, 100vw" className="object-cover" style={{ objectPosition: p.cover.focus }} />
                  </span>
                  <span className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
                    <span className="flex flex-wrap gap-3 text-body-sm text-ink-mute">
                      <span className="rounded-pill bg-ice px-3 py-1 font-medium text-ocean">{statusLabel[p.projectStatus]}</span>
                      <span>{p.period}</span>
                    </span>
                    <span className="mt-4 block font-display font-semibold text-h2 tracking-display"><span className="draw-line pb-1">{p.title}</span></span>
                    <span className="mt-4 block text-body text-ink-soft">{p.summary}</span>
                    {p.role && <span className="mt-4 block text-body-sm text-ink-mute">{t.projects.ourRole}: {p.role}</span>}
                    <span className="mt-6 inline-flex items-center gap-2 text-body-sm font-semibold text-ocean">{t.common.readMore} <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="propose" className="section bg-ice">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 id="propose" className="max-w-[18ch] text-h2 tracking-display">{t.projects.proposeTitle}</h2>
            <p className="mt-4 max-w-[48ch] text-body text-ink-soft">{t.projects.proposeText}</p>
          </div>
          <Link href="/qosul?forma=terefdas" className="btn btn-primary shrink-0 px-7"><StableT k="projects.proposeCta" /> <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
        </div>
      </section>
    </>
  );
}
