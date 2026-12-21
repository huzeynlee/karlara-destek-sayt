import { PageHero } from '@/components/ui/PageHero';
import { NewsCard } from '@/components/ui/NewsCard';
import { NewsExplorer } from '@/components/news/NewsExplorer';
import { getNews } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';

// Rebuilt every 10 minutes, so a scheduled news item (News.publishAt) appears soon after its time
export const revalidate = 600;

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.news.title, description: t.news.metaDescription, path: '/xeberler' });
}

// Upcoming events are shown on the home page only while there are any;
// past events live in the archive under the "Tədbir" filter.
export default async function NewsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const all = await getNews(locale);
  const featured = all.filter((n) => n.featured).slice(0, 2);

  return (
    <>
      <PageHero
        title={t.news.title}
        lead={t.news.lead}
        crumbs={[{ label: t.news.title }]}
      />

      <section aria-labelledby="featured-title" className="pb-section">
        <div className="wrap">
          <h2 id="featured-title" className="sr-only">{t.news.featured}</h2>
          <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {featured.map((n) => (
              <NewsCard key={n.slug} item={n} size="lg" />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="archive-title" className="section border-t border-line">
        <div className="wrap">
          <h2 id="archive-title" className="text-h2 tracking-display">{t.news.archive}</h2>
          <div className="mt-10">
            <NewsExplorer items={all} />
          </div>
        </div>
      </section>
    </>
  );
}
