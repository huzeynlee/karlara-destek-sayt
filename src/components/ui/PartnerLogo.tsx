/**
 * A partner's logo and name chip, used wherever partners show (home page, /terefdaslar, /haqqimizda, project
 * pages). Logos come from the admin panel in any shape and colour, so each stands on a white rounded plate
 * with room around it: that works on light cards and on the dark sponsor band alike. Without a logo the
 * plate is quiet and holds the initials, so cards stay aligned when only some partners have one. The plate is
 * decoration next to the visible name, hence no alt text. Styles: "Partners" at the end of globals.css.
 */
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { PartnerOrg } from '@/content/types';
import { cx } from '@/lib/format';

/**
 * Two letters that stand for an organisation (also used in the admin list, payload/components/PartnerCells).
 * The quoted part is the name proper: “Ümid Var” İnklüziv Yaradıcılıq Birliyi → ÜV. Small words are skipped,
 * and a short single name stays whole (bp, Nar).
 */
export function partnerInitials(name: string) {
  const quoted = name.match(/[“«„"]([^”»“"]+)[”»“"]/)?.[1];
  const words = (quoted ?? name).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (words.length < 2) return [...(words[0] ?? '')].slice(0, words[0]?.length <= 3 ? 3 : 2).join('');
  const capital = words.filter((w) => /^[\p{Lu}\p{N}]/u.test(w));
  const main = capital.length > 1 ? capital : words.filter((w) => w.length > 3);
  return (main.length > 1 ? main : words).slice(0, 2).map((w) => [...w][0].toUpperCase()).join('');
}

/** md: partner cards; lg: sponsor cards; sm: inside a chip (as wide as the logo needs) */
const widths = { sm: '96px', md: '128px', lg: '192px' } as const;

type LogoProps = { org: Pick<PartnerOrg, 'name' | 'logo'>; size?: keyof typeof widths; /** dark: on the navy sponsor band */ tone?: 'light' | 'dark'; className?: string };

export function PartnerLogo({ org, size = 'md', tone = 'light', className }: LogoProps) {
  // Width to height of the logo: globals.css gives each shape the room it needs on the plate
  const shape = org.logo && ({ '--ratio': (org.logo.width / org.logo.height || 1).toFixed(2) } as CSSProperties);
  return (
    <span aria-hidden data-tone={tone} style={shape} className={cx('kd-plogo', `kd-plogo--${size}`, !org.logo && 'kd-plogo--none', className)}>
      {org.logo ? <Image src={org.logo.src} alt="" fill sizes={widths[size]} className="object-contain" /> : partnerInitials(org.name)}
    </span>
  );
}

type ChipProps = {
  org: Pick<PartnerOrg, 'name' | 'logo' | 'url'>;
  /** Given: the chip links to the partner's site (when it has one) and says this to screen readers, e.g. "(opens in a new window)" */
  newWindow?: string;
};

/** A partner as a glass chip: the name, with a small logo only when there is one */
export function PartnerChip({ org, newWindow }: ChipProps) {
  const look = cx('kd-chip kd-pchip text-body-sm font-medium text-ink', org.logo && 'kd-pchip--logo');
  const body = (
    <>
      {org.logo && <PartnerLogo org={org} size="sm" />}
      <span className="min-w-0">{org.name}</span>
    </>
  );
  if (!org.url || !newWindow) return <span className={look}>{body}</span>;
  return (
    <a href={org.url} target="_blank" rel="noopener noreferrer" className={cx(look, 'hover:text-ocean')}>
      {body}
      <ArrowUpRight size={16} aria-hidden className="shrink-0 opacity-70" />
      <span className="sr-only">{newWindow}</span>
    </a>
  );
}
