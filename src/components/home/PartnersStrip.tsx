import Link from '@/i18n/link';
import { ArrowRight } from 'lucide-react';
import type { PartnerOrg } from '@/content/types';
import { RevealText } from '@/components/motion/RevealText';
import { PartnerChip, PartnerLogo } from '@/components/ui/PartnerLogo';
import { getLocale, getT } from '@/i18n/server';
import { plural } from '@/i18n';
import { cx } from '@/lib/format';

/**
 * Home: a short strip of partners. Sponsors stand on equal glass cards (logo, name, what they funded), other
 * partners are chips; details live on /terefdaslar. Who shows here is the "Ana səhifədə göstər" switch in the
 * admin panel; a built-in sponsor without that field shows too.
 */
export function PartnersStrip({ partners }: { partners: PartnerOrg[] }) {
  if (!partners.length) return null;
  const t = getT();
  const sponsors = partners.filter((p) => p.group === 'sponsor' && p.onHome !== false);
  // Home is the first impression: a few names, the full list is on /terefdaslar.
  const shown = partners.filter((p) => p.group !== 'sponsor' && p.onHome);
  const rest = partners.length - sponsors.length - shown.length;
  // One, two or four cards stand two in a row, the plate beside the name; other numbers three in a row (globals.css)
  const pairs = [1, 2, 4].includes(sponsors.length);
  return (
    <section aria-labelledby="partners-home" className="section border-t border-line">
      <div className="wrap">
        {/* No separate "all partners" button: the "və daha N qurum" link at the end of the list leads there. */}
        <RevealText as="h2" id="partners-home" text={t.partners.homeTitle} className="text-h2 tracking-display" />
        <p className="mt-4 max-w-[52ch] text-body text-ink-soft">{t.partners.homeLead}</p>

        {sponsors.length > 0 && (
          <ul className={cx('kd-orgs mt-12', pairs && 'kd-orgs--pairs')}>
            {sponsors.map((p) => (
              <li key={p.slug}>
                <div className="kd-panel kd-org p-6 md:p-7">
                  <PartnerLogo org={p} size="lg" />
                  <span className="kd-org__tag text-body-sm font-semibold text-ocean">{t.partners.groups.sponsor}</span>
                  <div className="kd-org__main">
                    <h3 className="hyphens-auto break-words font-display text-h3 font-bold leading-tight tracking-display text-navy">{p.name}</h3>
                    {p.short && <p className="mt-2 text-body-sm text-ink-mute">{p.short}</p>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {(shown.length > 0 || rest > 0) && (
          <ul className="mt-8 flex flex-wrap items-center gap-2">
            {shown.map((p) => (
              <li key={p.slug} className="max-w-full"><PartnerChip org={p} /></li>
            ))}
            {rest > 0 && (
              <li>
                {/* "and 6 more" needs names before it; the text ends the row, so its width may differ by language */}
                <Link href="/terefdaslar" className="link inline-flex min-h-[44px] items-center text-body-sm font-semibold">{rest < partners.length ? plural(getLocale(), rest, t.partners.homeRest) : t.partners.aboutLink} <ArrowRight size={16} aria-hidden className="ml-1.5" /></Link>
              </li>
            )}
          </ul>
        )}
      </div>
    </section>
  );
}
