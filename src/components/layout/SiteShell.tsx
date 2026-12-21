import { Inter, Manrope, Plus_Jakarta_Sans } from 'next/font/google';
import '@/styles/globals.css';
import type { Locale } from '@/content/types';
import { A11yProvider } from '@/components/a11y/A11yProvider';
import { A11yToolbar } from '@/components/a11y/A11yToolbar';
import { prefsScript } from '@/components/a11y/prefs';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BootLoader } from '@/components/layout/BootLoader';
import { GlassAmbient } from '@/components/motion/GlassAmbient';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { getT } from '@/i18n/server';
import { clientVariantMap } from '@/i18n/dictionaries';
import { I18nProvider } from '@/i18n/client';
import { getActivities, getContactChannels } from '@/lib/content';
import { draftMode } from 'next/headers';
import { DraftBar } from '@/components/layout/DraftBar';

/** Draft view is on (false while building) */
async function draftOn() {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

// Headings: Plus Jakarta Sans 600/700/800. Text and interface: Inter 400/500/600.
// Both cover every Azerbaijani letter (Ə ə Ğ ğ İ ı Ö ö Ş ş Ç ç Ü ü), checked against the
// Google Fonts files on 2026-12-13. Manrope was tested and rejected: it has no capital Ə.
const display = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});
// Russian pages: Plus Jakarta Sans has no basic Cyrillic, so headings on lang="ru" pages switch to
// Manrope, a close geometric face (globals.css overrides --font-display there). Manrope lacks a capital Ə,
// which is why it is not used for Azerbaijani. Not preloaded, so other languages never download it.
// Inter already covers Cyrillic: its Cyrillic files load on demand through unicode-range.
const displayRu = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['600', '700', '800'],
  variable: '--font-display-ru',
  display: 'swap',
  preload: false,
});
const sans = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

/**
 * The whole document: <html>, providers, header, main and footer.
 * Used by the [locale] layout and by app/global-not-found.tsx, which renders outside every layout.
 * The caller sets the request locale (resolveLocale or setLocale) before rendering it.
 */
export async function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = getT();
  const instagram = (await getContactChannels(locale)).find((c) => c.kind === 'instagram')!;
  // The activity pages listed under "Fəaliyyətimiz" in the menus, in the page's language
  const activityLinks = (await getActivities(locale)).map((a) => ({ href: `/fealiyyetimiz/${a.slug}`, label: a.title }));
  // Draft view (app/api/draft): editors see unpublished news; the bar says so and leads out
  const draft = await draftOn();
  return (
  <html lang={locale} className={`${display.variable} ${sans.variable} ${displayRu.variable}`} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      {/* Without JavaScript nothing would close the loading screen */}
      <noscript>
        <style>{'.kd-seal{display:none}'}</style>
      </noscript>
    </head>
    <body>
      <I18nProvider locale={locale} t={t} variants={clientVariantMap()}>
      <BootLoader />
      <A11yProvider>
        <a href="#main" className="skip-link">
          {t.skipToContent}
        </a>
        <Header instagram={instagram} activityLinks={activityLinks} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <A11yToolbar />
        {draft && <DraftBar text={t.common.draftView} exit={t.common.draftExit} />}
        <GlassAmbient />
        <SmoothScroll />
      </A11yProvider>
      </I18nProvider>
    </body>
  </html>
  );
}
