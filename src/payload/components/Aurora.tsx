'use client';

/*
 * Easter egg (2026-12-21): hold the small Karlara Dəstək logo in the top bar for two seconds. A
 * fingerprint, the site's own motif (components/motion/PrintField), fills ring by ring while you hold, and
 * then the hidden "Aurora" theme switches on: northern-light colours over the panel. The browser remembers
 * it; the same hold switches it off. Letting go early cancels. Works on every page of the panel: it is
 * mounted by ThemeToggle, which sits in the top bar everywhere. Abstract lines only, never a sign.
 * Motion: opacity and transform; with reduced motion the print shows whole and only the hold counts.
 * Styles: custom.scss (.kd-scan, html[data-kd-aurora]).
 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from '@payloadcms/ui';

const KEY = 'kd-aurora';
const SHOW_AFTER = 300; // a normal click never flashes the print
const HOLD = 2000;

const text = {
  az: { hold: 'Barmaq izi oxunur…', on: 'Aurora açıldı', off: 'Aurora bağlandı' },
  en: { hold: 'Reading the fingerprint…', on: 'Aurora is on', off: 'Aurora is off' },
  ru: { hold: 'Читаем отпечаток…', on: 'Аврора включена', off: 'Аврора выключена' },
} as const;

/** Rings of a small print, bent by slow waves like the site's background print */
function ring(r0: number) {
  const steps = 48;
  let d = '';
  for (let j = 0; j < steps; j++) {
    const th = (j / steps) * Math.PI * 2;
    const n = Math.sin(th * 3 + r0 * 0.3) * 0.06 + Math.sin(th * 2) * 0.05;
    const r = r0 * (1 + n) * (1 + 0.14 * Math.cos(th - 0.6));
    d += `${j ? ' ' : 'M'}${(60 + Math.cos(th) * r * 0.9).toFixed(1)} ${(66 + Math.sin(th) * r * 1.12).toFixed(1)}`;
  }
  return `${d}Z`;
}
const RINGS = Array.from({ length: 14 }, (_, i) => ring(4 + i * 3.6));

export function AuroraUnlock() {
  const { i18n } = useTranslation();
  const t = text[(i18n.language as keyof typeof text) in text ? (i18n.language as keyof typeof text) : 'az'];
  const [phase, setPhase] = useState<'idle' | 'hold' | 'on' | 'off'>('idle');
  const timers = useRef<number[]>([]);
  const swallowClick = useRef(false);

  // The remembered choice applies on every page
  useEffect(() => {
    if (localStorage.getItem(KEY) === '1') document.documentElement.dataset.kdAurora = '';
  }, []);

  useEffect(() => {
    const clear = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    const down = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest?.('.kd-admin-icon')) return;
      clear();
      timers.current.push(window.setTimeout(() => setPhase('hold'), SHOW_AFTER));
      timers.current.push(
        window.setTimeout(() => {
          const on = localStorage.getItem(KEY) !== '1';
          if (on) {
            localStorage.setItem(KEY, '1');
            document.documentElement.dataset.kdAurora = '';
          } else {
            localStorage.removeItem(KEY);
            delete document.documentElement.dataset.kdAurora;
          }
          swallowClick.current = true;
          setPhase(on ? 'on' : 'off');
          timers.current.push(window.setTimeout(() => setPhase('idle'), 1800));
        }, HOLD),
      );
    };
    const up = () => {
      // Released before the print was read: cancel. After it, let the "on / off" line finish.
      if (!swallowClick.current) {
        clear();
        setPhase('idle');
      }
    };
    // The release after a completed hold must not follow the logo's link
    const click = (e: MouseEvent) => {
      if (swallowClick.current && (e.target as Element | null)?.closest?.('.kd-admin-icon')) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      swallowClick.current = false;
    };
    const menu = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('.kd-admin-icon')) e.preventDefault();
    };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointerup', up, true);
    document.addEventListener('pointercancel', up, true);
    // window, not document: Next.js hydrates the whole document, so its link handler also listens on document
    window.addEventListener('click', click, true);
    document.addEventListener('contextmenu', menu, true);
    return () => {
      clear();
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', up, true);
      document.removeEventListener('pointercancel', up, true);
      window.removeEventListener('click', click, true);
      document.removeEventListener('contextmenu', menu, true);
    };
  }, []);

  if (phase === 'idle') return null;
  return createPortal(
    <div className="kd-scan" data-phase={phase}>
      <div className="kd-scan__pad">
        <svg viewBox="0 0 120 132" aria-hidden>
          {RINGS.map((d, i) => (
            <path key={i} d={d} style={{ '--i': i } as React.CSSProperties} />
          ))}
        </svg>
        <span className="kd-scan__bar" aria-hidden />
      </div>
      <p role="status">{phase === 'hold' ? t.hold : phase === 'on' ? t.on : t.off}</p>
    </div>,
    document.body,
  );
}
