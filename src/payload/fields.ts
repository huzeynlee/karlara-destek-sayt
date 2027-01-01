import type { DateField, Field } from 'payload';

/** Text in three languages: { az, en, ru } labels for the admin panel */
export const t = (az: string, en: string, ru: string) => ({ az, en, ru });

/** Citations (src/content/types Source). Titles stay in their original language, so not translated. */
export const sourcesField: Field = {
  name: 'sources',
  type: 'array',
  label: t('Mənbələr', 'Sources', 'Источники'),
  labels: { singular: t('Mənbə', 'Source', 'Источник'), plural: t('Mənbələr', 'Sources', 'Источники') },
  fields: [
    { name: 'label', type: 'text', required: true, label: t('Ad', 'Title', 'Название') },
    { name: 'url', type: 'text', required: true, label: t('Ünvan (URL)', 'URL', 'Адрес (URL)') },
    { name: 'accessed', type: 'text', label: t('Baxılma tarixi', 'Accessed', 'Дата обращения'), admin: { description: t('Məsələn: 2026-12-16', 'For example: 2026-12-16', 'Например: 2026-12-16') } },
  ],
};

/** "verified" content shows as is; "needs-approval" carries a review note on the site */
export const statusField: Field = {
  name: 'status',
  type: 'select',
  required: true,
  defaultValue: 'verified',
  label: t('Vəziyyət', 'Status', 'Статус'),
  options: [
    { value: 'verified', label: t('Təsdiqlənib', 'Verified', 'Проверено') },
    { value: 'needs-approval', label: t('Təsdiq gözləyir', 'Needs approval', 'Ждёт проверки') },
  ],
  admin: { position: 'sidebar' },
};

type Label = ReturnType<typeof t>;

/** Translated one-line text */
export const text = (name: string, label: Label, opts: { required?: boolean; description?: Label; sidebar?: boolean } = {}): Field => ({
  name,
  type: 'text',
  localized: true,
  required: opts.required ?? true,
  label,
  admin: { description: opts.description, position: opts.sidebar ? 'sidebar' : undefined },
});

/** Translated longer text */
export const textarea = (name: string, label: Label, opts: { required?: boolean; description?: Label } = {}): Field => ({
  name,
  type: 'textarea',
  localized: true,
  required: opts.required ?? true,
  label,
  admin: { description: opts.description },
});

/** Translated paragraphs: one textarea, paragraphs separated by an empty line (string[] on the site) */
export const paragraphs = (name: string, label: Label): Field => ({
  name,
  type: 'textarea',
  localized: true,
  required: true,
  label,
  admin: { rows: 10, description: t('Abzasları boş sətirlə ayırın.', 'Separate paragraphs with an empty line.', 'Разделяйте абзацы пустой строкой.') },
});

/** Translated list of short lines (string[] on the site). Each language keeps its own list; an empty one shows Azerbaijani. */
export const lines = (name: string, label: Label, single: Label): Field => ({
  name,
  type: 'array',
  localized: true,
  label,
  labels: { singular: single, plural: label },
  fields: [{ name: 'text', type: 'text', required: true, label: single }],
});

/** One citation (Source). Required where the site always shows it (timelines, facts). */
export const sourceGroup = (name: string, label: Label, required = false): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    { name: 'label', type: 'text', required, label: t('Ad', 'Title', 'Название') },
    { name: 'url', type: 'text', required, label: t('Ünvan (URL)', 'URL', 'Адрес (URL)') },
    { name: 'accessed', type: 'text', label: t('Baxılma tarixi', 'Accessed', 'Дата обращения') },
  ],
});

/** Position in lists where the order is chosen by hand (smaller first) */
export const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 100,
  label: t('Sıra', 'Order', 'Порядок'),
  admin: { position: 'sidebar', description: t('Kiçik rəqəm əvvəl göstərilir.', 'Smaller numbers come first.', 'Меньшие числа идут первыми.') },
};

/** Latin address from a title: Azerbaijani and Russian letters are spelled out (ə → e, ş → s, ж → zh) */
const letters: Record<string, string> = {
  ə: 'e', ı: 'i', i̇: 'i', ö: 'o', ü: 'u', ş: 's', ç: 'c', ğ: 'g',
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};
export function slugify(input: string) {
  return input
    .toLocaleLowerCase('az')
    .replace(/i̇/g, 'i')
    .split('')
    .map((ch) => letters[ch] ?? ch)
    .join('')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
}

/**
 * Address on the site (lowercase Latin letters, digits and "-"). Left empty, it is made from the title
 * (`from`); if another item already has it, "-2", "-3"… is added (so duplicating an item works too).
 */
export const slugField = (path: string, from = 'title', at = path.includes('#') ? path : `${path}/`): Field => ({
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  label: t('Ünvan (slug)', 'Address (slug)', 'Адрес (slug)'),
  admin: {
    position: 'sidebar',
    description: t(
      `Boş buraxın: başlıqdan özü yaranır. Saytdakı ünvan: ${at}<slug>.`,
      `Leave empty to make it from the title. The address on the site: ${at}<slug>.`,
      `Оставьте пустым: адрес создастся из заголовка. На сайте: ${at}<slug>.`,
    ),
  },
  validate: (v: unknown) => !v || (typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) || 'a-z, 0-9, -',
  hooks: {
    beforeValidate: [
      async ({ value, siblingData, originalDoc, req, collection }) => {
        let base = typeof value === 'string' && value.trim() ? slugify(value) : '';
        if (!base) base = slugify(String(siblingData?.[from] ?? originalDoc?.[from] ?? '')) || 'item';
        if (!collection) return base;
        const id = originalDoc?.id;
        for (let n = 1; n < 100; n++) {
          const candidate = n === 1 ? base : `${base}-${n}`;
          const { docs } = await req.payload.find({
            collection: collection.slug as never,
            where: id ? { and: [{ slug: { equals: candidate } }, { id: { not_equals: id } }] } : { slug: { equals: candidate } },
            limit: 1,
            depth: 0,
            req,
          });
          if (!docs.length) return candidate;
        }
        return `${base}-${Date.now()}`;
      },
    ],
  },
});

type DateOverrides = NonNullable<NonNullable<NonNullable<DateField['admin']>['date']>['overrides']>;

/**
 * How a date shows in its field, and what may be typed there: day, month, year in figures (14.01.2027, 5.3.2027,
 * 5/3/2027), with the time when the field has one. Strict on purpose: date-fns cannot read Azerbaijani month names
 * back, and the picker's own guess turned "14 Yanvar" into 1 January and 5/3 into 3 May. Other text changes nothing.
 */
export const typedDate = (time = false) => {
  const days = ['dd.MM.yyyy', 'd.M.yyyy', 'dd/MM/yyyy', 'd/M/yyyy'];
  const dateFormat = time ? [...days.flatMap((d) => [`${d} HH:mm`, `${d} H:mm`]), ...days] : days;
  return { displayFormat: dateFormat[0], overrides: { strictParsing: true, dateFormat } as DateOverrides };
};

/** A day picked from a calendar. Stored as a date; the site reads it as YYYY-MM-DD in Baku time (src/lib/cms.ts). */
export const dayField = (name: string, label: Label, opts: { required?: boolean; sidebar?: boolean; description?: Label } = {}): Field => ({
  name,
  type: 'date',
  required: opts.required ?? true,
  label,
  admin: {
    position: opts.sidebar ? 'sidebar' : undefined,
    description: opts.description,
    date: { pickerAppearance: 'dayOnly', ...typedDate() },
  },
});

/** Translated date label shown on the site, e.g. "Dekabr 2019" */
export const dateLabel: Field = text('dateLabel', t('Tarix (yazı ilə)', 'Date as shown', 'Дата (как на сайте)'), { description: t('Məsələn: "Dekabr 2019".', 'For example "December 2019".', 'Например: «Декабрь 2019».') });

/** Sidebar note: which languages this document has, and how to add a translation (components/TranslationStatus) */
export const translationStatus = (titleField = 'title'): Field => ({
  name: 'translationStatus',
  type: 'ui',
  admin: {
    position: 'sidebar',
    components: { Field: { path: '/payload/components/TranslationStatus#TranslationStatus', clientProps: { titleField } } },
  },
});

/** Fields editors rarely touch: they leave the sidebar for the last tab, "Ətraflı" (see withTabs) */
const advancedNames = ['slug', 'order', 'status'];
const advancedLabel = t('Ətraflı', 'Advanced', 'Дополнительно');

/**
 * Splits a form into tabs, for easier finding. The named fields move into their tab, in the order
 * given; every other field (the title, the sidebar ones) stays where it was, above the tabs.
 * The technical fields (address/slug, order, status) and the sources go to the last tab, "Ətraflı",
 * so the form shows first what editors write (user, 2026-12-21: "hide the technical fields").
 * Tabs without a name change only the layout, not the stored data (no migration needed).
 */
export function withTabs(fields: Field[], tabs: { label: Label; fields: string[] }[]): Field[] {
  const named = (f: Field): f is Field & { name: string } => 'name' in f && typeof f.name === 'string';
  const byName = new Map(fields.filter(named).map((f) => [f.name, f]));
  const used = new Set(tabs.flatMap((t) => t.fields));
  const missing = [...used].filter((n) => !byName.has(n));
  if (missing.length) throw new Error(`withTabs: unknown fields ${missing.join(', ')}`);
  // In a tab a field has no sidebar position
  const inTab = (f: Field) => ('admin' in f && f.admin && 'position' in f.admin ? ({ ...f, admin: { ...f.admin, position: undefined } } as Field) : f);
  const advanced = advancedNames.filter((n) => byName.has(n) && !used.has(n));
  const built: { label: Label; fields: Field[] }[] = tabs.map((tab) => ({ label: tab.label, fields: tab.fields.map((n) => byName.get(n)!) }));
  // The sources tab becomes "Ətraflı"; without one, "Ətraflı" is added at the end
  const sourcesTab = built.find((tab) => tab.fields.some((f) => named(f) && f.name === 'sources'));
  const extra = advanced.map((n) => inTab(byName.get(n)!));
  if (sourcesTab) {
    sourcesTab.label = advancedLabel;
    sourcesTab.fields = [...extra, ...sourcesTab.fields];
  } else if (extra.length) built.push({ label: advancedLabel, fields: extra });
  return [
    ...fields.filter((f) => !named(f) || (!used.has(f.name) && !advanced.includes(f.name))),
    { type: 'tabs', tabs: built },
  ];
}

/**
 * Every list (array field) in a form: rows start collapsed and are titled by their own text
 * (components/RowLabel) instead of "Row 1, Row 2". Walks into tabs, groups and nested arrays.
 */
export function readableArrays(fields: Field[]): Field[] {
  return fields.map((f) => {
    if (f.type === 'array') {
      return {
        ...f,
        fields: readableArrays(f.fields),
        admin: { ...f.admin, initCollapsed: true, components: { ...f.admin?.components, RowLabel: '/payload/components/RowLabel#RowLabel' } },
      } as Field;
    }
    if (f.type === 'tabs') return { ...f, tabs: f.tabs.map((tab) => ({ ...tab, fields: readableArrays(tab.fields) })) } as Field;
    if (f.type === 'group' || f.type === 'row' || f.type === 'collapsible') return { ...f, fields: readableArrays(f.fields) } as Field;
    return f;
  });
}

/**
 * Who saved this version last: a name snapshot (not a link to the user, which editors may not read).
 * With version history on, every version keeps it, so the history shows who made each change.
 */
export const editedByField: Field = {
  name: 'editedBy',
  type: 'text',
  label: t('Son dəyişən', 'Last changed by', 'Последним изменил'),
  admin: { position: 'sidebar', readOnly: true },
  hooks: {
    beforeChange: [
      ({ req, value }) => {
        const u = req.user as { name?: string | null; email?: string } | null | undefined;
        return u ? u.name || u.email || value : value;
      },
    ],
  },
};

/** Version history on a collection (restore any of the last 30 saves) */
export const history = { maxPerDoc: 30 } as const;
