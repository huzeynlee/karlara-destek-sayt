'use client';

/*
 * One line of a special day: its post (or story), how far it is, and the button to open it or, when there is
 * none yet, to create it from the plan's idea (endpoints.ts /for-day) and go straight to editing. Used by the
 * social media page and the dashboard's reminder (UpcomingDays).
 */
import { useState } from 'react';
import { useConfig } from '@payloadcms/ui';
import { ArrowUpRight, LoaderCircle, Plus } from 'lucide-react';
import type { Lang } from '../calendar/types.ts';
import type { Status } from './calendar.ts';
import { formats, problem, statuses } from './labels.tsx';

const copy = {
  az: { post: 'Post', story: 'Story', newPost: 'Post yarat', newStory: 'Story yarat', short: '', open: 'Aç', busy: 'Yaradılır…' },
  en: { post: 'Post', story: 'Story', newPost: 'Create post', newStory: 'Create story', short: 'Create', open: 'Open', busy: 'Creating…' },
  ru: { post: 'Пост', story: 'Сторис', newPost: 'Создать пост', newStory: 'Создать сторис', short: 'Создать', open: 'Открыть', busy: 'Создаётся…' },
} as const;

export function DayPost({ lang, kind, day, name, date, post }: { lang: Lang; kind: 'post' | 'story'; day: string; name: string; date: string; post: { id: string | number; status: Status } | null }) {
  const { config } = useConfig();
  const t = copy[lang];
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  const edit = (id: string | number) => `${config.routes.admin}/collections/social-posts/${id}`;
  const status = post?.status ?? 'none';
  const Kind = formats[kind].icon;
  const State = statuses[status].icon;

  const create = async () => {
    if (busy) return;
    setBusy(true);
    setFailed('');
    let code = 0;
    try {
      const res = await fetch(`${config.routes.api}/social-posts/for-day`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ day, date, format: kind }),
      });
      code = res.status;
      if (!res.ok) throw new Error(String(code));
      const { id } = (await res.json()) as { id: string | number };
      window.location.assign(edit(id)); // stays busy until the form opens
    } catch {
      setFailed(problem(lang, code));
      setBusy(false);
    }
  };

  // The English and Russian words are too long for the row on a phone: the button shows the verb, its name keeps the rest
  const label = kind === 'post' ? t.newPost : t.newStory;
  return (
    <div className="kd-daypost">
      <span className="kd-daypost__kind">
        <Kind size={16} aria-hidden /> {t[kind]}
      </span>
      <span className="kd-status" data-status={status}>
        <State size={14} aria-hidden /> {statuses[status].name[lang]}
      </span>
      {post ? (
        <a className="kd-sm-link" href={edit(post.id)} aria-label={`${t.open}: ${name}, ${t[kind]}`}>
          {t.open} <ArrowUpRight size={16} aria-hidden />
        </a>
      ) : (
        <button type="button" className="kd-sm-link" aria-disabled={busy || undefined} aria-label={busy ? undefined : `${label}: ${name}`} onClick={create}>
          {busy ? <LoaderCircle size={16} aria-hidden className="kd-sm-spin" /> : <Plus size={16} aria-hidden />} {busy ? t.busy : t.short || label}
        </button>
      )}
      <span role="status" className="kd-daypost__bad">
        {failed}
      </span>
    </div>
  );
}
