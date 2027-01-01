import Link from '@/i18n/link';
import { ArrowRight } from 'lucide-react';
import type { PartnerOrg } from '@/content/types';
import { RevealText } from '@/components/motion/RevealText';
import { getLocale, getT } from '@/i18n/server';
import { plural } from '@/i18n';
import { getDictionary } from '@/i18n/dictionaries';
import { switcherLocales } from '@/i18n/config';
import { Stable } from '@/components/ui/Stable';

/** Home: a short strip of partners. Sponsors sit in equal cells with what they funded; details live on /terefdaslar. */
export function PartnersStrip({ partners }: { partners: PartnerOrg[] }) {
  const t = getT();
  const sponsors = partners.filter((p) => p.group === 'sponsor');
  const others = partners.filter((p) => p.group !== 'sponsor');
  // Home is the first impression: a few names, the full list is on /terefdaslar.
  const shown = others.filter((p) => p.onHome);
  const rest = others.length - shown.length;
  return (
    <section aria-labelledby="partners-home" className="section border-t border-line">
      <div className="wrap">
        {/* No separate "all partners" button: the "və daha N qurum" link at the end of the list leads there. */}
        <RevealText as="h2" id="partners-home" text={t.partners.homeTitle} className="text-h2 tracking-display" />
        <p className="mt-4 max-w-[52ch] text-body text-ink-soft">{t.partners.homeLead}</p>

        <ul className="mt-12 grid border-y border-line-strong md:grid-cols-3">
          {sponsors.map((p) => (
            <li key={p.slug} className="flex flex-col gap-2 border-line-strong py-7 [&:not(:first-child)]:border-t md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0">
              <span className="text-body-sm font-semibold text-ocean">{t.partners.groups.sponsor}</span>
              <span className="font-display text-h3 font-bold leading-tight tracking-display text-navy">{p.name}</span>
              {p.short && <span className="text-body-sm text-ink-mute">{p.short}</span>}
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap items-center gap-2">
          {shown.map((p) => (
            <li key={p.slug} className="kd-chip rounded-pill border border-line bg-surface px-4 py-2 text-body-sm font-medium text-ink-soft">{p.name}</li>
          ))}
          {rest > 0 && (
            <li>
              <Link href="/terefdaslar" className="link inline-flex min-h-[40px] items-center text-body-sm font-semibold"><Stable align="start" text={plural(getLocale(), rest, t.partners.homeRest)} variants={switcherLocales.map((l) => plural(l.code, rest, getDictionary(l.code).partners.homeRest))} /> <ArrowRight size={16} aria-hidden className="ml-1.5" /></Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
