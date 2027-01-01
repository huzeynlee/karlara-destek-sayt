'use client';

/*
 * Copies the yearly plan into the panel, one month per request (endpoints.ts /add-plan), with a progress bar
 * for several months. Used for the whole year (top of the page) and for one month (empty month, missing ideas).
 * What is already there is skipped, so after a failure it goes on from the month that failed, and pressing it
 * again later is harmless. The page then refreshes its data without a reload. With nothing left to add the
 * button gives way to a line that says so.
 */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useConfig } from '@payloadcms/ui';
import { CalendarPlus, Check, LoaderCircle, TriangleAlert } from 'lucide-react';
import type { Lang } from '../calendar/types.ts';
import { monthNames, plural, problem } from './labels.tsx';

const copy = {
  az: {
    busy: (m: string) => `${m} əlavə olunur…`,
    done: (n: number, old: number) => (n ? `${n} ideya əlavə olundu.${old ? ` ${old} ideya artıq var idi.` : ''}` : 'Planda yeni heç nə yoxdur: hamısı artıq əlavə olunub.'),
    all: (y: number) => `${y} planı əlavə olunub`,
    stopped: (m: string) => `${m} ayında dayandı.`,
    again: 'Davam et',
    progress: 'Plan əlavə olunur',
  },
  en: {
    busy: (m: string) => `Adding ${m}…`,
    done: (n: number, old: number) => (n ? `${n} idea${n === 1 ? '' : 's'} added.${old ? ` ${old} ${old === 1 ? 'was' : 'were'} there already.` : ''}` : 'Nothing new: the whole plan is already here.'),
    all: (y: number) => `The ${y} plan has been added`,
    stopped: (m: string) => `Stopped at ${m}.`,
    again: 'Continue',
    progress: 'Adding the plan',
  },
  ru: {
    busy: (m: string) => `${m}: добавляется…`,
    done: (n: number, old: number) =>
      n ? `${plural(n, 'Добавлена', 'Добавлены', 'Добавлено')} ${n} ${plural(n, 'идея', 'идеи', 'идей')}.${old ? ` Уже было: ${old}.` : ''}` : 'Ничего нового: весь план уже добавлен.',
    all: (y: number) => `План на ${y} год добавлен`,
    stopped: (m: string) => `Остановилось на месяце «${m}».`,
    again: 'Продолжить',
    progress: 'План добавляется',
  },
};

type State = { phase: 'idle' | 'busy' | 'done' | 'failed'; at: number; added: number; skipped: number; status?: number };
const idle: State = { phase: 'idle', at: 0, added: 0, skipped: 0 };

export function AddPlan({ lang, year, months, label, left, look = 'main', onDone }: {
  lang: Lang;
  year: number;
  months: number[];
  label: string;
  /** Ideas not added yet */
  left: number;
  look?: 'main' | 'second' | 'quiet';
  /** Called with the result when the button itself is about to leave the page (a month that is empty no more) */
  onDone?: (text: string) => void;
}) {
  const { config } = useConfig();
  const router = useRouter();
  const t = copy[lang];
  const [s, setS] = useState<State>(idle);
  const many = months.length > 1;
  const month = (i: number) => monthNames(lang)[(months[i] ?? 1) - 1];

  const run = async () => {
    if (s.phase === 'busy') return;
    let now: State = s.phase === 'failed' ? { ...s, phase: 'busy' } : { ...idle, phase: 'busy' };
    setS(now);
    for (let at = now.at; at < months.length; at++) {
      let status = 0;
      try {
        const res = await fetch(`${config.routes.api}/social-posts/add-plan`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ year, month: months[at] }),
        });
        status = res.status;
        if (!res.ok) throw new Error(String(status));
        const { added, skipped } = (await res.json()) as { added: number; skipped: number };
        now = { ...now, at: at + 1, added: now.added + added, skipped: now.skipped + skipped };
        setS(now);
      } catch {
        setS({ ...now, phase: 'failed', status });
        if (now.added) router.refresh();
        return;
      }
    }
    setS({ ...now, phase: 'done' });
    onDone?.(t.done(now.added, now.skipped));
    router.refresh();
  };

  const busy = s.phase === 'busy';
  const Icon = busy ? LoaderCircle : CalendarPlus;
  const nothing = left === 0 && (s.phase === 'idle' || s.phase === 'done');
  return (
    <div className="kd-add" data-look={look}>
      {!nothing && (
        <button type="button" className={look === 'quiet' ? 'kd-sm-link' : 'kd-sm-btn'} data-main={look === 'main' ? '' : undefined} aria-disabled={busy || undefined} onClick={run}>
          <Icon size={18} aria-hidden className={busy ? 'kd-sm-spin' : undefined} /> {s.phase === 'failed' ? t.again : label}
        </button>
      )}
      {many && (busy || s.phase === 'failed') && (
        <div className="kd-add__bar" role="progressbar" aria-label={t.progress} aria-valuemin={0} aria-valuemax={months.length} aria-valuenow={s.at} aria-valuetext={`${s.at} / ${months.length}`}>
          <span style={{ transform: `scaleX(${s.at / months.length})` }} />
        </div>
      )}
      <p className="kd-add__note" role="status" data-bad={s.phase === 'failed' ? '' : undefined}>
        {busy && many && `${t.busy(month(Math.min(s.at, months.length - 1)))} ${s.at} / ${months.length}`}
        {(s.phase === 'done' || nothing) && (
          <>
            <Check size={16} aria-hidden /> {s.phase === 'done' ? t.done(s.added, s.skipped) : t.all(year)}
          </>
        )}
        {s.phase === 'failed' && (
          <>
            <TriangleAlert size={16} aria-hidden /> {many && `${t.stopped(month(s.at))} `}
            {problem(lang, s.status ?? 0)}
          </>
        )}
      </p>
    </div>
  );
}
