import Image from 'next/image';
import Link from '@/i18n/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsCard } from '@/components/ui/NewsCard';
import { NewsCover } from '@/components/ui/NewsCover';
import { Gallery } from '@/components/ui/Gallery';
import { ShareButtons } from '@/components/ui/ShareButtons';
import { SourceList } from '@/components/ui/SourceList';
import { RevealText } from '@/components/motion/RevealText';
import { getNews, getNewsItem, getProject, getRelatedNews } from '@/lib/content';
import { defaultLocale } from '@/i18n/config';
import { formatNewsDate } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';
import { getSite } from '@/lib/content';
import { StableT } from '@/components/ui/StableT';
import { getT, resolveLocale } from '@/i18n/server';

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return (await getNews(defaultLocale)).map((n) => ({ slug: n.slug }));
}

// Rebuilt every 10 minutes, so a scheduled news item (News.publishAt) appears soon after its time
export const revalidate = 600;

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params);
  const item = await getNewsItem(locale, (await params).slug);
  if (!item) return {};
  return pageMetadata({ title: item.title, description: item.excerpt, path: `/xeberler/${item.slug}`, image: item.cover?.src, type: 'article', publishedTime: item.date || undefined });
}

export default async function NewsArticle({ params }: Params) {
  const locale = await resolveLocale(params);
  const item = await getNewsItem(locale, (await params).slug);
  if (!item) notFound();
  const [related, project] = await Promise.all([getRelatedNews(locale, item.slug, item.relatedProject), item.relatedProject ? getProject(locale, item.relatedProject) : null]);
  const gallery = item.gallery.filter((g) => g.src !== item.cover?.src);
  const [t, site] = [getT(), await getSite(locale)];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: item.title,
    datePublished: item.date || undefined,
    description: item.excerpt,
    image: item.cover ? [new URL(item.cover.src, site.url).toString()] : undefined,
    publisher: { '@type': 'Organization', name: site.legalName },
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="pb-12 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="wrap">
          <Breadcrumbs items={[{ href: '/xeberler', label: t.news.title, k: 'news.title' }, { label: item.title }]} />
          <div className="mt-10 flex flex-wrap items-center gap-3 text-body-sm text-ink-mute">
            <span className="rounded-pill bg-ice px-3 py-1 font-medium text-ocean">{t.news.categories[item.category]}</span>
            {item.date ? <time dateTime={item.date}>{formatNewsDate(item.date, locale, t.common.dateUnknown)}</time> : <span>{t.common.dateUnknown}</span>}
          </div>
          <RevealText as="h1" text={item.title} immediate className="mt-6 max-w-[22ch] text-[clamp(1.875rem,1.4rem+1.8vw,2.875rem)] leading-[1.08] tracking-display" />
          <p className="mt-8 max-w-[56ch] text-lead text-ink-soft">{item.excerpt}</p>
        </div>
      </header>

      <div className="wrap">
        {item.cover && item.cover.width < 1000 ? (
          /* Low-resolution source: kept near its own size so it stays sharp */
          <div className="relative overflow-hidden rounded-xl bg-ice" style={{ aspectRatio: `${item.cover.width} / ${item.cover.height}`, maxWidth: item.cover.width * 1.6 }}>
            <Image src={item.cover.src} alt={item.cover.alt} fill priority sizes={`${Math.round(item.cover.width * 1.6)}px`} className="object-cover" />
          </div>
        ) : item.cover ? (
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-ice md:aspect-[21/9]">
            <Image src={item.cover.src} alt={item.cover.alt} fill priority sizes="(min-width: 1440px) 1340px, 100vw" className="object-cover" style={{ objectPosition: item.cover.focus }} />
          </div>
        ) : (
          <NewsCover item={item} sizes="100vw" className="aspect-[21/9] rounded-xl" />
        )}
      </div>

      <div className="wrap grid-12 gap-y-12 py-16 md:py-24">
        <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2">
          <div className="prose-kd text-[1.125rem]">
            {item.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {gallery.length > 0 && (
            <section aria-labelledby="gallery-title" className="mt-16">
              <h2 id="gallery-title" className="text-h3">{t.common.gallery}</h2>
              <div className="mt-8"><Gallery images={gallery} /></div>
            </section>
          )}
        </div>
        <aside className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10">
          <div className="space-y-10 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <SourceList sources={item.sources} />
            {item.origin && (
              <div>
                <h2 className="font-sans text-body-sm font-semibold text-ink">{t.news.material}</h2>
                <p className="mt-2 text-body-sm text-ink-soft">{item.origin}</p>
              </div>
            )}
            {project && (
              <div>
                <h2 className="font-sans text-body-sm font-semibold text-ink">{t.news.relatedProject}</h2>
                <Link href={`/layiheler/${project.slug}`} className="link mt-2 inline-flex min-h-[40px] items-center font-display font-semibold text-h4">{project.title}</Link>
              </div>
            )}
            <div>
              <h2 className="mb-3 font-sans text-body-sm font-semibold text-ink">{t.news.shareTitle}</h2>
              <ShareButtons title={item.title} />
            </div>
          </div>
        </aside>
      </div>

      <section aria-labelledby="related-title" className="section border-t border-line">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <h2 id="related-title" className="text-h2 tracking-display">{t.news.other}</h2>
            <Link href="/xeberler" className="btn btn-secondary hidden px-5 md:inline-flex"><ArrowLeft size={18} aria-hidden /> <StableT k="common.allNews" /></Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((n) => <NewsCard key={n.slug} item={n} />)}
          </div>
          <Link href="/xeberler" className="btn btn-secondary mt-12 px-5 md:hidden"><ArrowLeft size={18} aria-hidden /> <StableT k="common.allNews" /></Link>
        </div>
      </section>
    </article>
  );
}
