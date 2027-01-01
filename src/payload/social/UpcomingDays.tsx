import type { Payload } from 'payload';
import { ArrowRight, CalendarClock, TriangleAlert } from 'lucide-react';
import type { Lang } from '../calendar/types.ts';
import { bakuDay, readCalendar, upcomingDays, type Upcoming } from './calendar.ts';
import { DayPost } from './DayPost.tsx';
import { dateText, reminder } from './labels.tsx';

/**
 * Dashboard card (used by components/Welcome): the next two special days within three weeks, how long is left,
 * and whether the post and the story are ready, with a button to create or open them. A day a week away or less
 * stands out while its post or story still waits (one of the two is enough when the other was never planned).
 * Nothing is shown when no day is near.
 */
const WINDOW = 21;
const URGENT = 7;

const copy = {
  az: { title: 'Yaxınlaşan günlər', all: 'Bütün plan', none: 'Hələ hazır deyil', post: 'Post hələ hazır deyil', story: 'Story hələ hazır deyil', check: 'Tarixi dəqiqləşdirin' },
  en: { title: 'Coming up', all: 'The whole plan', none: 'Not ready yet', post: 'The post is not ready yet', story: 'The story is not ready yet', check: 'Confirm the date' },
  ru: { title: 'Скоро', all: 'Весь план', none: 'Ещё не готово', post: 'Пост ещё не готов', story: 'Сторис ещё не готова', check: 'Уточните дату' },
} as const;

const isReady = (p: Upcoming['post']) => p?.status === 'ready' || p?.status === 'posted';
/** What is still to be made for a day */
function waiting(d: Upcoming): 'none' | 'post' | 'story' | null {
  const post = isReady(d.post);
  const story = isReady(d.story);
  if (!post && !story) return 'none';
  if (d.post && !post) return 'post';
  return d.story && !story ? 'story' : null;
}

export async function UpcomingDays({ payload, lang, admin }: { payload: Payload; lang: Lang; admin: string }) {
  const t = copy[lang];
  let next: Upcoming[];
  try {
    next = await upcomingDays(payload, await readCalendar(payload), { within: WINDOW, limit: 2 });
  } catch (error) {
    // A reminder must not take the whole dashboard down with it
    payload.logger.error({ err: error, msg: 'Dashboard: the upcoming special days could not be read' });
    return null;
  }
  if (!next.length) return null;
  const today = bakuDay(new Date());

  return (
    <section className="kd-remind" aria-labelledby="kd-remind-title">
      <div className="kd-remind__top">
        <h2 id="kd-remind-title">
          <CalendarClock size={18} aria-hidden /> {t.title}
        </h2>
        <a className="kd-sm-link" href={`${admin}/sosial-media`}>
          {t.all} <ArrowRight size={16} aria-hidden />
        </a>
      </div>
      <ul>
        {next.map((d) => {
          const name = d.o.day.name[lang];
          const urgent = d.left <= URGENT ? waiting(d) : null;
          return (
            <li key={`${d.o.day.key}-${d.o.start}`} className="kd-remind__day" data-tone={d.o.day.tone} data-urgent={urgent ? '' : undefined}>
              <h3>{reminder(lang, name, d.left, d.o.start < today, d.o.day.key.startsWith('own-'))}</h3>
              <p className="kd-remind__date">
                <span>{dateText(lang, d.o.start, d.o.end)}</span>
                {urgent && (
                  <strong>
                    <TriangleAlert size={14} aria-hidden /> {t[urgent]}
                  </strong>
                )}
                {d.check && (
                  <a className="kd-sm-link" href={`${admin}/globals/calendar`} aria-label={`${t.check}: ${name}`}>
                    {t.check}
                  </a>
                )}
              </p>
              <DayPost lang={lang} kind="post" day={d.o.day.key} name={name} date={d.o.start} post={d.post ? { id: d.post.id, status: d.post.status } : null} />
              <DayPost lang={lang} kind="story" day={d.o.day.key} name={name} date={d.o.start} post={d.story ? { id: d.story.id, status: d.story.status } : null} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
