'use client';

/*
 * One-click filters above a list (collection admin.components.beforeListTable): a chip per value of a
 * select field (news category, site-text section) plus "Hamısı". A chip sets the list's own filter in the
 * address (?where[field][equals]=value), so Payload's filter menu, search and paging keep working with it.
 */
import { usePathname, useSearchParams } from 'next/navigation';
import { useTranslation } from '@payloadcms/ui';

type Label = { az: string; en: string; ru: string };
const all: Label = { az: 'Hamısı', en: 'All', ru: 'Все' };

export function ListChips({ field, options, title }: { field: string; options: { value: string; label: Label }[]; title?: Label }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const { i18n } = useTranslation();
  const lang = (i18n.language === 'en' || i18n.language === 'ru' ? i18n.language : 'az') as keyof Label;
  const key = `where[${field}][equals]`;
  const current = params.get(key);
  const href = (value: string | null) => {
    const next = new URLSearchParams();
    // keep the search box and page size, drop other filters and the page number
    for (const k of ['search', 'limit', 'sort', 'locale']) {
      const v = params.get(k);
      if (v) next.set(k, v);
    }
    if (value) next.set(key, value);
    const q = next.toString();
    return q ? `${pathname}?${q}` : pathname;
  };
  return (
    <nav className="kd-chips" aria-label={title?.[lang]}>
      {title && <span className="kd-chips__title">{title[lang]}</span>}
      <a href={href(null)} aria-current={!current ? 'true' : undefined}>
        {all[lang]}
      </a>
      {options.map((o) => (
        <a key={o.value} href={href(o.value)} aria-current={current === o.value ? 'true' : undefined}>
          {o.label[lang]}
        </a>
      ))}
    </nav>
  );
}
