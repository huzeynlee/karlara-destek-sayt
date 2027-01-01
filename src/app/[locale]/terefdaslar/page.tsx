import Link from '@/i18n/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SourceList } from '@/components/ui/SourceList';
import { PartnerLogo } from '@/components/ui/PartnerLogo';
import { RevealText } from '@/components/motion/RevealText';
import { PrintField } from '@/components/motion/PrintField';
import { getPartners } from '@/lib/content';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { cx } from '@/lib/format';
import type { PartnerGroup, PartnerOrg } from '@/content/types';
import { StableT } from '@/components/ui/StableT';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';
import { az } from '@/i18n/az';
import { en } from '@/i18n/en';
import { ru } from '@/i18n/ru';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  // The built-in description names partners, which the admin panel may since have renamed, hidden or deleted: unless the
  // text itself was edited there (Sayt yazıları), the names come from the list, as many as a search result shows
  const edited = t.partners.metaDescription !== { az, en, ru }[locale].partners.metaDescription;
  let description = t.partners.metaDescription;
  if (!edited) {
    const names = (await getPartners(locale)).map((p) => p.name);
    const count = names.findIndex((_, i) => names.slice(0, i + 1).join(', ').length > 90);
    const shown = names.slice(0, count < 0 ? names.length : Math.max(1, count));
    description = [shown.length > 0 && `${t.partners.title}: ${shown.join(', ')}.`, t.partners.homeLead].filter(Boolean).join(' ');
  }
  return pageMetadata({ title: t.partners.title, description, path: '/terefdaslar' });
}
const partnerGroups: Exclude<PartnerGroup, 'sponsor'>[] = ['company', 'education', 'state', 'sport', 'ngo'];

function NameLink({ p, className }: { p: PartnerOrg; className?: string }) {
  const ext = <span className="sr-only">{getT().common.newWindow}</span>;
  if (!p.url) return <span className={className}>{p.name}</span>;
  // The arrow runs in the text, so after a name on two lines it follows the last word
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className={`group -my-3 inline-block max-w-full py-3 ${className ?? ''}`}>
      <span className="draw-line pb-0.5">{p.name}</span>{'\u00a0'}
      <ArrowUpRight size={18} aria-hidden className="inline opacity-70" />
      {ext}
    </a>
  );
}

/** Each partner has its own address on the page: "Saytda bax" in the admin panel leads there */
const anchor = (p: PartnerOrg) => `pr-${p.slug}`;

/** Dated steps of the cooperation: the year, then what was done */
function History({ p, tone, className }: { p: PartnerOrg; tone?: 'dark'; className?: string }) {
  const dark = tone === 'dark';
  return (
    <ol className={cx('space-y-2.5', className)}>
      {p.highlights.map((h) => (
        <li key={h.dateLabel + h.text} className="grid grid-cols-[minmax(3rem,auto)_minmax(0,1fr)] gap-3 text-body-sm">
          <span className={cx('font-display font-semibold', dark ? 'text-sky' : 'text-ocean')}>{h.dateLabel}</span>
          <span className={dark ? 'text-white/85' : 'text-ink-soft'}>{h.text}</span>
        </li>
      ))}
    </ol>
  );
}

export default async function PartnersPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const all = await getPartners(locale);
  const sponsors = all.filter((p) => p.group === 'sponsor');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.partners.title,
    mainEntity: { '@type': 'ItemList', itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: p.name, ...(p.url ? { url: p.url } : {}) } })) },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero title={t.partners.title} lead={t.partners.lead} crumbs={[{ label: t.partners.title }]} />

      {/* Sponsors: the organisations that funded the work, each with its own dated story */}
      {sponsors.length > 0 && (
        <section aria-labelledby="sponsors" className="ground-deep relative isolate overflow-hidden text-white">
          <PrintField variant="corner" className="absolute inset-0 -z-10 opacity-50" />
          <div className="wrap section relative">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <RevealText as="h2" id="sponsors" text={t.partners.sponsorsTitle} className="text-h2 tracking-display text-white" />
              <p className="max-w-[40ch] text-body text-sky">{t.partners.sponsorsLead}</p>
            </div>

            <ul className="mt-12 space-y-5">
              {sponsors.map((p) => (
                <li key={p.slug} id={anchor(p)} className="kd-sponsor p-6 md:p-8">
                  <div className="kd-sponsor__head">
                    <PartnerLogo org={p} size="lg" tone="dark" />
                    {/* Names are long in RU/EN («Региональное»): hyphens and breaks keep every word inside the card */}
                    <h3 className="hyphens-auto break-words font-display text-h3 font-bold leading-tight tracking-display text-white">
                      <NameLink p={p} />
                    </h3>
                  </div>
                  <p className={cx('whitespace-pre-line text-body text-white/80', !p.highlights.length && 'kd-sponsor__text--wide')}>{p.summary}</p>
                  {p.highlights.length > 0 && <History p={p} tone="dark" className="kd-sponsor__side" />}
                  <SourceList sources={p.sources} tone="dark" labelAs="p" className="kd-sponsor__foot kd-sources-foot" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Partners, grouped by kind */}
      {all.length > sponsors.length && (
        <section aria-labelledby="partners-list" className="section">
          <div className="wrap">
            <RevealText as="h2" id="partners-list" text={t.partners.partnersTitle} className="text-h2 tracking-display" />
            <div className="mt-12 space-y-14">
              {partnerGroups.map((g) => {
                const items = all.filter((p) => p.group === g);
                if (items.length === 0) return null;
                return (
                  <div key={g} className="grid-12 gap-y-5">
                    <h3 className="col-span-4 font-sans text-body font-semibold text-ocean md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-3 lg:self-start lg:pt-7">{t.partners.groups[g]}</h3>
                    <ul className="col-span-4 space-y-4 md:col-span-8 lg:col-span-9">
                      {items.map((p) => (
                        <li key={p.slug} id={anchor(p)} className="kd-panel kd-partner p-6 md:p-7">
                          <PartnerLogo org={p} />
                          <div className={cx('kd-partner__text', !p.highlights.length && 'kd-partner__text--wide')}>
                            <h4 className="hyphens-auto break-words font-display text-h4 font-semibold text-navy"><NameLink p={p} /></h4>
                            <p className="mt-2 whitespace-pre-line text-body text-ink-soft">{p.summary}</p>
                          </div>
                          {p.highlights.length > 0 && <History p={p} className="kd-partner__side" />}
                          <SourceList sources={p.sources} labelAs="p" className="kd-partner__foot kd-sources-foot border-t border-line pt-4" />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="partner-cta" className="section bg-ice">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 id="partner-cta" className="max-w-[20ch] text-h2 tracking-display">{t.partners.ctaTitle}</h2>
            <p className="mt-4 max-w-[52ch] text-body text-ink-soft">{t.partners.ctaText}</p>
          </div>
          <Link href="/qosul?forma=terefdas#muraciet" className="btn btn-primary shrink-0 px-7">
            <StableT k="partners.ctaButton" /> <ArrowRight size={18} aria-hidden className="btn-icon" />
          </Link>
        </div>
      </section>
    </>
  );
}
