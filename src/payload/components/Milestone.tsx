'use client';

/*
 * Easter egg (2026-12-21): when the number of news items, images or submissions passes a round number
 * (10, 25, 50, 100 ...), the dashboard congratulates once, with a few dots of colour. The counts are the real
 * ones from the database (Welcome passes them in). The browser remembers what it has celebrated, and the first
 * visit only takes note of the current counts, so nothing old is celebrated as new.
 * Preview in development: add ?kd-yubiley=1 to the dashboard address. Styles: custom.scss (.kd-milestone).
 */
import { useEffect, useState } from 'react';

type Kind = 'news' | 'media' | 'submissions';

const text = {
  az: {
    news: (n: number) => `Saytda artıq ${n} xəbər var. Təbriklər!`,
    media: (n: number) => `Kitabxanada artıq ${n} şəkil var. Təbriklər!`,
    submissions: (n: number) => `Saytdan artıq ${n} müraciət gəlib. Təbriklər!`,
    close: 'Bağla',
  },
  en: {
    news: (n: number) => `The site now has ${n} news items. Congratulations!`,
    media: (n: number) => `The library now holds ${n} images. Congratulations!`,
    submissions: (n: number) => `${n} messages have now come in through the site. Congratulations!`,
    close: 'Close',
  },
  ru: {
    news: (n: number) => `На сайте уже ${n} новостей. Поздравляем!`,
    media: (n: number) => `В библиотеке уже ${n} фото. Поздравляем!`,
    submissions: (n: number) => `С сайта пришло уже ${n} заявок. Поздравляем!`,
    close: 'Закрыть',
  },
} as const;

const STEPS = [10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000];
const KEY = 'kd-milestones';
const reached = (n: number) => STEPS.filter((s) => s <= n).pop() ?? 0;

export function Milestone({ lang, counts }: { lang: keyof typeof text; counts: Record<Kind, number> }) {
  const [shown, setShown] = useState<{ kind: Kind; n: number } | null>(null);

  useEffect(() => {
    const kinds: Kind[] = ['news', 'media', 'submissions'];
    if (process.env.NODE_ENV === 'development' && new URLSearchParams(window.location.search).has('kd-yubiley')) {
      setShown({ kind: 'news', n: reached(counts.news) || 10 });
      return;
    }
    let seen: Partial<Record<Kind, number>> | null = null;
    try {
      seen = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    } catch {}
    const now = Object.fromEntries(kinds.map((k) => [k, reached(counts[k])])) as Record<Kind, number>;
    if (seen) {
      const next = kinds.find((k) => now[k] > (seen?.[k] ?? 0));
      if (next) setShown({ kind: next, n: now[next] });
    }
    localStorage.setItem(KEY, JSON.stringify({ ...seen, ...now }));
  }, [counts]);

  if (!shown) return null;
  const t = text[lang];
  return (
    <div className="kd-milestone" role="status">
      <span className="kd-milestone__dots" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </span>
      <span className="kd-milestone__icon" aria-hidden>
        🎉
      </span>
      <strong>{t[shown.kind](shown.n)}</strong>
      <button type="button" onClick={() => setShown(null)}>
        {t.close}
      </button>
    </div>
  );
}
