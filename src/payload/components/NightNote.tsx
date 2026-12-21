'use client';

/*
 * Small easter egg in the admin welcome card (user's choice, 2026-12-21): between 23:00 and 05:00 on the
 * editor's own clock a line wishes them a cup of tea. Shown only after the page has loaded in the browser,
 * so the server's clock never decides it. Styles: app/(payload)/custom.scss (.kd-night).
 */
import { useEffect, useState } from 'react';

const text = {
  az: 'Gecə növbəsi? Çay içməyi unutmayın ☕',
  en: 'Night shift? Don’t forget your tea ☕',
  ru: 'Ночная смена? Не забудьте про чай ☕',
} as const;

export function NightNote({ lang }: { lang: keyof typeof text }) {
  const [night, setNight] = useState(false);
  useEffect(() => {
    const h = new Date().getHours();
    setNight(h >= 23 || h < 5);
  }, []);
  if (!night) return null;
  return <p className="kd-night">{text[lang]}</p>;
}
