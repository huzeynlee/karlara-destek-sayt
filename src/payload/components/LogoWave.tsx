'use client';

/*
 * Easter egg (2026-12-21): five quick clicks on the small Karlara Dəstək logo in the top bar send
 * rings of light out from it across the dashboard, and a short line appears: sound turned into light.
 * Silent and visual only. With reduced motion the rings are skipped and only the line shows.
 * Mounted by Welcome, so it listens on the dashboard only. Styles: custom.scss (.kd-wave).
 */
import { useEffect, useRef, useState } from 'react';

const text = {
  az: 'Səsi görürük',
  en: 'We see the sound',
  ru: 'Мы видим звук',
} as const;

const CLICKS = 5;
const WITHIN_MS = 2000;

export function LogoWave({ lang }: { lang: keyof typeof text }) {
  const [wave, setWave] = useState<{ x: number; y: number; id: number } | null>(null);
  const clicks = useRef<number[]>([]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const logo = (e.target as Element | null)?.closest?.('.kd-admin-icon');
      if (!logo) return;
      // The logo links to this same dashboard: stay put so the clicks can be counted
      e.preventDefault();
      const now = Date.now();
      clicks.current = [...clicks.current.filter((t) => now - t < WITHIN_MS), now];
      if (clicks.current.length < CLICKS) return;
      clicks.current = [];
      const r = logo.getBoundingClientRect();
      setWave({ x: r.left + r.width / 2, y: r.top + r.height / 2, id: now });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (!wave) return;
    const done = setTimeout(() => setWave(null), 4200);
    return () => clearTimeout(done);
  }, [wave]);

  if (!wave) return null;
  return (
    <div className="kd-wave" key={wave.id} style={{ '--x': `${wave.x}px`, '--y': `${wave.y}px` } as React.CSSProperties}>
      <span className="kd-wave__ring" aria-hidden />
      <span className="kd-wave__ring" aria-hidden />
      <span className="kd-wave__ring" aria-hidden />
      <p className="kd-wave__line" role="status">
        {text[lang]}
      </p>
    </div>
  );
}
