import type { Payload } from 'payload';
import { Clock3, Languages } from 'lucide-react';
import { groups, type Lang } from './sections';

/**
 * Two dashboard panels under the search (used by Welcome): the last edited items, to get back to
 * unfinished work in one click, and the items whose English or Russian text is still empty (the site then
 * shows Azerbaijani there). Site texts are left out: an empty language there shows the built-in text, which
 * is already translated. Submissions are left out of "recent": they come from visitors, not editors.
 */
type Slug = 'news' | 'projects' | 'activities' | 'courses' | 'events' | 'partners' | 'platforms' | 'faq' | 'team' | 'history' | 'media';

/** The title shown in lists, and the translated field TranslationStatus checks (platform names are not translated) */
const fields: Record<Slug, { title: string; localized?: string }> = {
  news: { title: 'title' },
  projects: { title: 'title' },
  activities: { title: 'title' },
  courses: { title: 'title' },
  events: { title: 'title' },
  partners: { title: 'name' },
  platforms: { title: 'name', localized: 'tagline' },
  faq: { title: 'q' },
  team: { title: 'name' },
  history: { title: 'title' },
  media: { title: 'alt' },
};
const translated = (Object.keys(fields) as Slug[]).filter((s) => s !== 'media');

const copy = {
  az: { recent: 'Son dəyişikliklər', none: 'Hələ dəyişiklik yoxdur.', todo: 'Tərcüməsi yarımçıq', allDone: 'Hamısı üç dildə var.', more: (n: number) => `və daha ${n}`, missing: 'yoxdur', site: 'Sayt məlumatları' },
  en: { recent: 'Recent changes', none: 'No changes yet.', todo: 'Translations to finish', allDone: 'Everything is in all three languages.', more: (n: number) => `and ${n} more`, missing: 'missing', site: 'Site information' },
  ru: { recent: 'Последние изменения', none: 'Изменений пока нет.', todo: 'Незавершённые переводы', allDone: 'Всё есть на трёх языках.', more: (n: number) => `и ещё ${n}`, missing: 'нет', site: 'Данные сайта' },
} as const;

const sectionName = (slug: string, lang: Lang) => groups.flatMap((g) => g.sections).find((s) => s.collection === slug)?.name[lang] ?? slug;
const sectionIcon = (slug: string) => groups.flatMap((g) => g.sections).find((s) => s.collection === slug || s.key === slug)?.icon;
const asText = (v: unknown) => (typeof v === 'string' ? v : '');
type Row = Record<string, unknown> & { id: string | number };
/** payload.find with a field selection, typed loosely (a dynamic select narrows the doc type to never) */
const rows = async (payload: Payload, args: Record<string, unknown>) => ((await payload.find(args as never)) as unknown as { docs: Row[] }).docs;

function ago(date: string, lang: Lang) {
  const s = Math.round((new Date(date).getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [['second', 60], ['minute', 60], ['hour', 24], ['day', 7], ['week', 4.35], ['month', 12], ['year', Infinity]];
  let v = s;
  for (const [unit, size] of steps) {
    if (Math.abs(v) < size) return rtf.format(Math.round(v), unit);
    v /= size;
  }
  return '';
}

export async function Overview({ payload, lang, admin }: { payload: Payload; lang: Lang; admin: string }) {
  const t = copy[lang];
  const [recentLists, site, todoLists] = await Promise.all([
    Promise.all(
      (Object.keys(fields) as Slug[]).map(async (slug) => {
        const docs = await rows(payload, { collection: slug, sort: '-updatedAt', limit: 6, depth: 0, locale: 'az', overrideAccess: true, select: { [fields[slug].title]: true, updatedAt: true } });
        return docs.map((d) => ({ slug, id: d.id, title: asText(d[fields[slug].title]), updatedAt: String(d.updatedAt) }));
      }),
    ),
    payload.findGlobal({ slug: 'site', depth: 0, overrideAccess: true, select: { updatedAt: true } as never }).catch(() => null),
    Promise.all(
      translated.map(async (slug) => {
        const field = fields[slug].localized ?? fields[slug].title;
        const docs = await rows(payload, { collection: slug, locale: 'all', fallbackLocale: false, limit: 500, depth: 0, overrideAccess: true, select: { [field]: true, [fields[slug].title]: true } });
        return docs
          .map((row) => {
            const value = (row[field] ?? {}) as Record<string, unknown>;
            const titleValue = row[fields[slug].title];
            const title = asText(typeof titleValue === 'object' && titleValue ? (titleValue as Record<string, unknown>).az : titleValue);
            const missing = (['en', 'ru'] as const).filter((l) => !asText(value[l]).trim());
            return { slug, id: row.id, title, missing };
          })
          .filter((r) => r.missing.length && r.title);
      }),
    ),
  ]);

  const recent = [
    ...recentLists.flat(),
    ...(site?.updatedAt ? [{ slug: 'site', id: 'site', title: t.site, updatedAt: String(site.updatedAt) }] : []),
  ]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);
  const todo = todoLists.flat();
  const shown = todo.slice(0, 8);
  const editHref = (slug: string, id: string | number) => (slug === 'site' ? `${admin}/globals/site` : `${admin}/collections/${slug}/${id}`);

  return (
    <div className="kd-overview">
      <section className="kd-overview__panel" aria-labelledby="kd-recent">
        <h2 id="kd-recent">
          <Clock3 size={18} aria-hidden /> {t.recent}
        </h2>
        {recent.length ? (
          <ul>
            {recent.map((r) => {
              const Icon = sectionIcon(r.slug);
              return (
                <li key={`${r.slug}-${r.id}`}>
                  <a href={editHref(r.slug, r.id)}>
                    {Icon && <Icon size={16} aria-hidden />}
                    <span className="kd-overview__title">{r.title || '—'}</span>
                    <span className="kd-overview__meta">
                      {r.slug === 'site' ? '' : `${sectionName(r.slug, lang)} · `}
                      <time dateTime={r.updatedAt}>{ago(r.updatedAt, lang)}</time>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="kd-overview__empty">{t.none}</p>
        )}
      </section>

      <section className="kd-overview__panel" aria-labelledby="kd-todo">
        <h2 id="kd-todo">
          <Languages size={18} aria-hidden /> {t.todo}
          {todo.length > 0 && <span className="kd-overview__count">{todo.length}</span>}
        </h2>
        {shown.length ? (
          <ul>
            {shown.map((r) => {
              const Icon = sectionIcon(r.slug);
              return (
                <li key={`${r.slug}-${r.id}`}>
                  <a href={`${editHref(r.slug, r.id)}?locale=${r.missing[0]}`}>
                    {Icon && <Icon size={16} aria-hidden />}
                    <span className="kd-overview__title">{r.title}</span>
                    <span className="kd-overview__meta">
                      {r.missing.map((l) => (
                        <span key={l} className="kd-overview__lang">
                          {l.toUpperCase()} {t.missing}
                        </span>
                      ))}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="kd-overview__empty">{t.allDone}</p>
        )}
        {todo.length > shown.length && <p className="kd-overview__more">{t.more(todo.length - shown.length)}</p>}
      </section>
    </div>
  );
}
