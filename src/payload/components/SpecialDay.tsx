'use client';

/*
 * Easter egg (2026-12-21): on real international days that matter to the Association, the welcome
 * card takes a festive colour and a line names the day. Only established international dates; nothing about
 * the Association itself is assumed. Read from the editor's own clock once loaded in the browser.
 *   23 September: International Day of Sign Languages (UN)
 *   last full week of September (Monday to the last Sunday): International Week of the Deaf (WFD)
 *   3 December: International Day of Persons with Disabilities (UN)
 * Preview in development: add ?kd-tarix=2026-09-23 to the dashboard address. Styles: custom.scss (.kd-special).
 */
import { useEffect, useState } from 'react';
import { clientToday } from './NewYear';

type Day = 'signLanguages' | 'deafWeek' | 'disability';

const text: Record<'az' | 'en' | 'ru', Record<Day, string>> = {
  az: {
    signLanguages: 'Bu gün Beynəlxalq İşarət Dilləri Günüdür. Bayramınız mübarək!',
    deafWeek: 'Bu həftə Beynəlxalq Karlar Həftəsidir.',
    disability: 'Bu gün Beynəlxalq Əlilliyi olan Şəxslər Günüdür.',
  },
  en: {
    signLanguages: 'Today is the International Day of Sign Languages. Happy holiday!',
    deafWeek: 'This week is the International Week of the Deaf.',
    disability: 'Today is the International Day of Persons with Disabilities.',
  },
  ru: {
    signLanguages: 'Сегодня Международный день жестовых языков. С праздником!',
    deafWeek: 'На этой неделе проходит Международная неделя глухих.',
    disability: 'Сегодня Международный день людей с инвалидностью.',
  },
};

function dayOf(d: Date): Day | null {
  const m = d.getMonth(); // 0-based
  const date = d.getDate();
  if (m === 8 && date === 23) return 'signLanguages';
  if (m === 11 && date === 3) return 'disability';
  if (m === 8) {
    const lastSunday = 30 - new Date(d.getFullYear(), 8, 30).getDay();
    if (date >= lastSunday - 6 && date <= lastSunday) return 'deafWeek';
  }
  return null;
}

export function SpecialDay({ lang }: { lang: keyof typeof text }) {
  const [day, setDay] = useState<Day | null>(null);
  useEffect(() => {
    const found = dayOf(clientToday());
    setDay(found);
    if (found) document.documentElement.dataset.kdSpecial = found;
    return () => {
      delete document.documentElement.dataset.kdSpecial;
    };
  }, []);
  if (!day) return null;
  return (
    <p className="kd-special">
      <span aria-hidden>✨</span> {text[lang][day]}
    </p>
  );
}
