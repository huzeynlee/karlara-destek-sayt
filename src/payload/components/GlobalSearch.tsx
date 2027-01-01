'use client';

/**
 * One search box for the whole admin panel (on the dashboard): looks up a word in every section at
 * once and lists the matches by section, each linking to its edit page. "/" anywhere focuses it.
 * Uses Payload's own REST API with the signed-in session; searches the Azerbaijani text.
 */
import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useConfig } from '@payloadcms/ui';
import { groups, type Lang } from './sections';

/** Which text to search in each section */
const searchIn: Record<string, string[]> = {
  news: ['title', 'excerpt'],
  projects: ['title', 'subtitle'],
  activities: ['title', 'summary'],
  courses: ['title', 'place'],
  events: ['title', 'place'],
  partners: ['name', 'summary'],
  platforms: ['name', 'tagline'],
  faq: ['q', 'a'],
  media: ['alt', 'filename'],
  team: ['name', 'role'],
  history: ['title', 'text'],
  texts: ['text', 'key'],
  'social-posts': ['title', 'caption'],
  submissions: ['name', 'email', 'message'],
  users: ['email', 'name'],
};
const titleOf: Record<string, string> = { texts: 'text', partners: 'name', platforms: 'name', team: 'name', faq: 'q', media: 'alt', submissions: 'name', users: 'email' };

const copy = {
  az: { placeholder: 'Axtar: xəbər, layihə, tərəfdaş, şəkil…', none: 'Heç nə tapılmadı', clear: 'Təmizlə', hint: 'Klaviaturada "/" basın' },
  en: { placeholder: 'Search: news, projects, partners, images…', none: 'Nothing found', clear: 'Clear', hint: 'Press "/" on the keyboard' },
  ru: { placeholder: 'Поиск: новости, проекты, партнёры, фото…', none: 'Ничего не найдено', clear: 'Очистить', hint: 'Нажмите «/»' },
};

type Hit = { id: string | number; title: string };

export function GlobalSearch({ lang, isAdmin }: { lang: Lang; isAdmin: boolean }) {
  const t = copy[lang];
  const admin = useConfig().config.routes.admin;
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Record<string, Hit[]> | null>(null);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const sections = groups.flatMap((g) => g.sections).filter((s) => s.collection && (!s.adminOnly || isAdmin));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.closest('input, textarea, [contenteditable]') !== null);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) {
      setResults(null);
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      setBusy(true);
      const found: Record<string, Hit[]> = {};
      await Promise.all(
        sections.map(async (s) => {
          const fields = searchIn[s.collection!] ?? ['title'];
          const params = new URLSearchParams({ limit: '6', depth: '0', locale: 'az', 'fallback-locale': 'az' });
          fields.forEach((f, i) => params.set(`where[or][${i}][${f}][like]`, term));
          try {
            const res = await fetch(`/api/${s.collection}?${params}`, { credentials: 'include', signal: ctrl.signal });
            if (!res.ok) return;
            const json = (await res.json()) as { docs: Record<string, unknown>[] };
            const key = titleOf[s.collection!] ?? 'title';
            if (json.docs.length) {
              found[s.key] = json.docs.map((d) => ({ id: d.id as string | number, title: String(d[key] ?? d.filename ?? d.id) }));
            }
          } catch {
            /* aborted or offline: show what came back */
          }
        }),
      );
      if (!ctrl.signal.aborted) {
        setResults(found);
        setBusy(false);
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
    // sections is derived from props; q is the trigger
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const hits = results ? sections.filter((s) => results[s.key]?.length) : [];

  return (
    <div className="kd-search" role="search">
      <label className="kd-search__box">
        <Search size={20} aria-hidden />
        <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} />
        {q ? (
          <button type="button" onClick={() => setQ('')} aria-label={t.clear}>
            <X size={18} aria-hidden />
          </button>
        ) : (
          <kbd title={t.hint}>/</kbd>
        )}
      </label>
      {results && (
        <div className="kd-search__results" aria-live="polite" aria-busy={busy}>
          {hits.length === 0 && !busy && <p className="kd-search__none">{t.none}</p>}
          {hits.map((s) => (
            <div key={s.key} className="kd-search__group">
              <span className="kd-search__label">
                <s.icon size={16} aria-hidden /> {s.name[lang]}
              </span>
              {results[s.key].map((h) => (
                <a key={h.id} href={`${admin}${s.docs ?? s.href}/${h.id}`}>
                  {h.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
