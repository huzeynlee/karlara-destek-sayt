'use client';

/*
 * Greeting line in the dashboard's welcome card, by the editor's own clock: morning, afternoon, evening
 * or night. It also tells the page the part of the day (html data-kd-daypart), and the welcome card takes
 * that time's colours (custom.scss "Fun touches"). Shown only once loaded in the browser, so the server's
 * clock never decides it.
 */
import { useEffect, useState } from 'react';

type Part = 'morning' | 'day' | 'evening' | 'night';
const text: Record<'az' | 'en' | 'ru', Record<Part, string>> = {
  az: { morning: 'Sabahınız xeyir', day: 'Günortanız xeyir', evening: 'Axşamınız xeyir', night: 'Gecəniz xeyrə qalsın' },
  en: { morning: 'Good morning', day: 'Good afternoon', evening: 'Good evening', night: 'Good night' },
  ru: { morning: 'Доброе утро', day: 'Добрый день', evening: 'Добрый вечер', night: 'Доброй ночи' },
};
const partOf = (h: number): Part => (h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'day' : h >= 17 && h < 22 ? 'evening' : 'night');

export function DayGreeting({ lang }: { lang: 'az' | 'en' | 'ru' }) {
  const [part, setPart] = useState<Part | null>(null);
  useEffect(() => {
    const p = partOf(new Date().getHours());
    setPart(p);
    document.documentElement.dataset.kdDaypart = p;
  }, []);
  if (!part) return null;
  return <p className="kd-greeting">{text[lang][part]}</p>;
}
