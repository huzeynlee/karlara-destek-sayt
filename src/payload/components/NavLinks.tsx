'use client';

/**
 * Sidebar of the admin panel (payload.config admin.components.beforeNavLinks): every section with its icon,
 * grouped, the current one highlighted. Payload's own text-only links are hidden in app/(payload)/custom.scss.
 */
import { usePathname } from 'next/navigation';
import { ExternalLink, LayoutDashboard } from 'lucide-react';
import { useAuth, useConfig, useTranslation } from '@payloadcms/ui';
import { groups, langOf, ui } from './sections';

export function NavLinks() {
  const pathname = usePathname();
  const { i18n } = useTranslation();
  const { user } = useAuth();
  const lang = langOf(i18n.language);
  const admin = useConfig().config.routes.admin;
  const isAdmin = (user as { role?: string } | null)?.role === 'admin';
  const active = (href: string) => pathname === admin + href || pathname.startsWith(`${admin}${href}/`);

  return (
    <nav className="kd-nav" aria-label={ui.home[lang]}>
      <a className="kd-nav__link" href={admin} aria-current={pathname === admin ? 'page' : undefined}>
        <LayoutDashboard size={18} aria-hidden /> {ui.home[lang]}
      </a>
      {groups.map((g) => {
        const sections = g.sections.filter((s) => !s.adminOnly || isAdmin);
        if (!sections.length) return null;
        return (
          <div key={g.key} className="kd-nav__group">
            <span className="kd-nav__label">{g.name[lang]}</span>
            {sections.map((s) => (
              <a key={s.key} className="kd-nav__link" data-section={s.key} href={admin + s.href} aria-current={active(s.href) ? 'page' : undefined}>
                <s.icon size={18} aria-hidden /> {s.name[lang]}
              </a>
            ))}
          </div>
        );
      })}
      <a className="kd-nav__link kd-nav__link--out" href="/" target="_blank" rel="noreferrer">
        <ExternalLink size={18} aria-hidden /> {ui.site[lang]}
      </a>
    </nav>
  );
}
