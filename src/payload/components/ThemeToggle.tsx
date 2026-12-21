'use client';

/*
 * Light / dark switch in the admin top bar (payload.config admin.components.actions). Payload keeps the
 * choice in the "payload-theme" cookie; until someone picks one, the panel follows the device setting.
 * The account page offers the same choice plus "automatic". Styles: app/(payload)/custom.scss (.kd-theme).
 */
import { Moon, Sun } from 'lucide-react';
import { useTheme, useTranslation } from '@payloadcms/ui';
import { AuroraUnlock } from './Aurora';
import { NewYearSeason } from './NewYear';

const labels = {
  az: { dark: 'Qaranlıq rejimi aç', light: 'İşıqlı rejimi aç' },
  en: { dark: 'Switch to dark mode', light: 'Switch to light mode' },
  ru: { dark: 'Включить тёмную тему', light: 'Включить светлую тему' },
} as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { i18n } = useTranslation();
  const l = labels[(i18n.language as keyof typeof labels) in labels ? (i18n.language as keyof typeof labels) : 'az'];
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <>
      <button type="button" className="kd-theme" onClick={() => setTheme(next)} aria-label={l[next]} title={l[next]}>
        {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
      </button>
      {/* Easter egg: hold the logo for the hidden Aurora theme (Aurora.tsx); this button is on every page */}
      <AuroraUnlock />
      {/* New Year theme, 20 December to 5 January every year (NewYear.tsx) */}
      <NewYearSeason />
    </>
  );
}
