'use client';

import { useRef } from 'react';
import Link from '@/i18n/link';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useT } from '@/i18n/client';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/**
 * Type-led moment: the statement lights up word by word as it passes through the viewport.
 * The values are not repeated here; they live on /haqqimizda.
 */
export function MissionStatement({ narrative, mission }: { narrative: string; mission: string }) {
  const t = useT();
  const ref = useRef<HTMLParagraphElement>(null);
  const ok = useMotionOK();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = narrative.split(' ');

  return (
    <section id="missiya" aria-labelledby="missiya-title" className="section relative">
      <div className="wrap">
        <div className="grid-12 gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <h2 id="missiya-title" className="font-display text-h3 font-bold tracking-tightish text-ocean lg:mt-1.5">{t.home.missionKicker}</h2>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-9">
            <p ref={ref} className="font-display font-semibold text-[clamp(1.5rem,1.05rem+1.7vw,2.5rem)] leading-[1.18] tracking-tightish text-ink">
              {ok ? words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />) : narrative}
            </p>
            <p className="mt-8 max-w-[54ch] text-[clamp(1.125rem,1.02rem+0.45vw,1.375rem)] leading-normal text-ink-soft">
              {t.home.missionOfficial} <strong className="font-semibold text-ink">{mission.toLowerCase()}</strong>.{' '}
              <Link href="/haqqimizda" className="link">{t.home.missionMore}</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
