import { ArrowUpRight } from 'lucide-react';
import type { Platform } from '@/content/types';
import { ChevirPreview } from '@/components/projects/ChevirPreview';
import { PrintField } from '@/components/motion/PrintField';
import { RevealText } from '@/components/motion/RevealText';
import { StableT } from '@/components/ui/StableT';
import { getT } from '@/i18n/server';

/**
 * Home page section after the Jestdili band: Chevir, the Association's sign language translator.
 * The reverse of the Jestdili band (white ground, navy text, the window on the left, chosen by the client
 * over a navy version on 2026-12-18): it keeps the page's dark/light rhythm and reads as a second project.
 * Phones read text, window, then the button; wide screens keep the button under the text.
 */
export function ChevirStory({ chevir }: { chevir: Platform }) {
  const t = getT();
  return (
    <section aria-labelledby="chevir-title" className="kd-chevir-band relative isolate overflow-hidden">
      <PrintField variant="corner" className="absolute inset-0 -z-10 opacity-40" />
      <div className="wrap section relative">
        <div className="grid-12 gap-y-12 lg:gap-y-0">
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-end">
            <p className="eyebrow">{t.home.chevirEyebrow}</p>
            <RevealText as="h2" id="chevir-title" text={chevir.name} className="mt-6 text-h1 tracking-display text-navy" />
            <p className="mt-6 font-display font-semibold text-h4 text-ocean">{chevir.tagline}</p>
            <p className="mt-6 max-w-[46ch] text-body text-ink-soft">{chevir.summary}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
            <ChevirPreview />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:self-start lg:pt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={chevir.url} target="_blank" rel="noopener noreferrer" className="btn btn-liquid px-6">
                <StableT k="home.goChevir" />
                <ArrowUpRight size={18} aria-hidden />
                <span className="sr-only">{t.common.newWindow}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
