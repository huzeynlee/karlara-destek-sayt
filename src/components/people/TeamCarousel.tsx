'use client';

/**
 * Board section on /haqqimizda (chosen 2026-12-21 from five layouts: "layout 5"). Dark band; the heading on
 * its own row; a profile panel (role, name, area) shows the person in the middle of a photo carousel. On lg
 * the panel stands left of the row and shares its top line and height with the centred photo; that photo
 * then drops its caption, since the panel names the person. Below lg the panel follows the row and every
 * photo keeps its caption. The panel holds the arrows and the "02 / 08" counter; dots under the row jump
 * to a person. The row opens on `startIndex` (ticked "Karusel bu şəxsdən başlasın" in the admin panel); the
 * order stays as given.
 */
import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CenterRow, type CenterRowApi } from '@/components/people/CenterRow';

export type TeamCard = { name: string; role: string; area?: string; photo?: string; focus?: string };
type Labels = { prev: string; next: string };

const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const two = (n: number) => String(n).padStart(2, '0');

export function TeamCarousel({ people, title, headingId, startIndex = 0, labels }: { people: TeamCard[]; title: string; headingId: string; startIndex?: number; labels: Labels }) {
  const [active, setActive] = useState(startIndex);
  const api = useRef<CenterRowApi | null>(null);
  const btn = 'kd-chip grid h-12 w-12 place-items-center rounded-full bg-white text-navy transition-opacity disabled:cursor-default disabled:opacity-35';
  // Plain JSX, not a nested component: a component defined here would remount and drop the button's focus
  const controls = (
    <div className="mt-7 flex items-center justify-center gap-3 border-t border-line pt-5 lg:justify-start">
      <button type="button" onClick={() => api.current?.go(-1)} disabled={active <= 0} aria-label={labels.prev} className={btn}><ChevronLeft size={22} aria-hidden /></button>
      <button type="button" onClick={() => api.current?.go(1)} disabled={active >= people.length - 1} aria-label={labels.next} className={btn}><ChevronRight size={22} aria-hidden /></button>
      <span aria-hidden className="kd-board__count ml-2 font-display text-body-sm font-semibold tabular-nums"><span className="text-navy">{two(active + 1)}</span> / {two(people.length)}</span>
    </div>
  );
  return (
    <div>
      <h2 id={headingId} className="mb-10 text-center text-h2 tracking-display !text-white lg:mb-12 lg:text-left">{title}</h2>
      <div className="grid gap-y-8 lg:grid-cols-12 lg:items-start lg:gap-x-8">
        <div className="lg:col-span-5 lg:mt-7">
          <div aria-live="polite" className="kd-board__panel relative hidden min-h-[23.75rem] overflow-hidden rounded-xl p-8 lg:flex lg:flex-col">
            <div className="flex flex-1 flex-col justify-center pb-4"><Profiles people={people} active={active} /></div>
            {controls}
          </div>
        </div>
        <div className="kd-board__row relative isolate min-w-0 lg:col-span-7">
          <CenterRow labelledBy={headingId} startIndex={startIndex} onActive={setActive} apiRef={api}>
            {people.map((q, i) => (
              <li key={`${q.name}-${i}`} className="kd-center-item w-[16rem] shrink-0 snap-center sm:w-[19rem]">
                <article className="kd-board__tile relative overflow-hidden rounded-[1.75rem]">
                  <span className="kd-person-photo relative block aspect-[4/5] overflow-hidden">
                    {q.photo ? (
                      <Image src={q.photo} alt={q.name} fill draggable={false} sizes="(min-width: 600px) 304px, 256px" className="object-cover" style={{ objectPosition: q.focus ?? '50% 28%' }} />
                    ) : (
                      <span aria-hidden className="kd-initials absolute inset-0 grid place-items-center">
                        <span className="grid h-24 w-24 place-items-center rounded-full font-display text-[2rem] font-bold tracking-[0.04em] text-white">{initials(q.name)}</span>
                      </span>
                    )}
                  </span>
                  <div className="kd-board__cap absolute inset-x-0 bottom-0 px-5 pb-5 pt-20 text-left">
                    <span aria-hidden className="kd-board__cap-rule mb-3 block h-[2px] w-6 rounded-pill" />
                    <p className="font-display text-[1.125rem] font-bold leading-tight tracking-display text-white">{q.name}</p>
                    {q.role && <p className="kd-board__cap-role mt-1 text-[0.8125rem] font-medium leading-snug">{q.role}</p>}
                  </div>
                </article>
              </li>
            ))}
          </CenterRow>
          {people.length > 1 && (
            <div className="kd-board__dots relative z-10 -mt-6 flex flex-wrap justify-center">
              {people.map((q, i) => (
                <button key={i} type="button" onClick={() => api.current?.goTo(i)} aria-label={q.name} aria-current={i === active ? 'true' : undefined} className="grid h-11 w-7 place-items-center">
                  <span aria-hidden className="kd-board__dot block h-2 w-2 rounded-full" />
                </button>
              ))}
            </div>
          )}
        </div>
        {/* Phones and tablets: the panel follows the row */}
        <div aria-live="polite" className="kd-board__panel relative overflow-hidden rounded-xl p-6 lg:hidden">
          <Profiles people={people} active={active} />
          {controls}
        </div>
      </div>
    </div>
  );
}

/** Every profile sits in the same grid cell and only the active one shows, so the panel never changes size */
function Profiles({ people, active }: { people: TeamCard[]; active: number }) {
  return (
    <>
      <div className="grid">
        {people.map((p, i) => (
          <div key={`${p.name}-${i}`} aria-hidden={i !== active} data-on={i === active ? '' : undefined} className="kd-board__profile text-center [grid-area:1/1] lg:text-left">
            <p className="eyebrow on-dark">{p.role}</p>
            <p className="mt-4 font-display text-[clamp(2rem,1.4rem+1.8vw,2.875rem)] font-extrabold leading-[1.05] tracking-display text-white">{p.name}</p>
            {p.area && <p className="mx-auto mt-4 max-w-[34ch] text-lead text-ink-soft lg:mx-0 lg:max-w-none">{p.area}</p>}
          </div>
        ))}
      </div>
      <span className="sr-only">{active + 1} / {people.length}</span>
    </>
  );
}
