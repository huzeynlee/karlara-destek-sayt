import type { CollectionConfig } from 'payload';
import { az } from '../../i18n/az.ts';
import { adminOnly, signedIn } from '../access.ts';
import { t } from '../fields.ts';
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate.ts';
import { previewAt, textPage } from '../preview.ts';

/**
 * Every interface text of the site (menus, buttons, section titles, form labels, messages), one document
 * per text in src/i18n, with its Azerbaijani, English and Russian wording. The site uses the text from
 * here when it is filled in, otherwise the built-in one (src/i18n/dictionaries.ts). Documents are made by
 * /api/seed from the built-in texts; editors change them, they do not add or delete them.
 */

/** Section of the site a text belongs to: the first part of its key */
const groups: Record<string, [string, string, string]> = {
  nav: ['Menyu', 'Menu', 'Меню'],
  home: ['Ana səhifə', 'Home page', 'Главная'],
  about: ['Haqqımızda', 'About', 'О нас'],
  activities: ['Fəaliyyətimiz', 'What we do', 'Наша работа'],
  projects: ['Layihələr', 'Projects', 'Проекты'],
  partners: ['Tərəfdaşlar', 'Partners', 'Партнёры'],
  news: ['Xəbərlər', 'News', 'Новости'],
  events: ['Tədbirlər', 'Events', 'События'],
  courses: ['Kurslar', 'Courses', 'Курсы'],
  contact: ['Əlaqə', 'Contact', 'Контакты'],
  joinPage: ['Bizə qoşulun səhifəsi', 'Get involved page', 'Страница «Присоединиться»'],
  join: ['Qoşulma bölməsi', 'Join section', 'Блок «Присоединиться»'],
  forms: ['Formalar', 'Forms', 'Формы'],
  cta: ['Çağırış düymələri', 'Call-to-action buttons', 'Кнопки призыва'],
  footer: ['Səhifənin aşağısı (footer)', 'Footer', 'Подвал'],
  common: ['Ümumi', 'Shared', 'Общие'],
  brand: ['Ad və loqo', 'Name and logo', 'Название и логотип'],
  language: ['Dil seçimi', 'Language switcher', 'Выбор языка'],
  breadcrumbs: ['Səhifə yolu', 'Breadcrumbs', 'Навигационная цепочка'],
  a11y: ['Əlçatanlıq paneli', 'Accessibility panel', 'Панель доступности'],
  notFound: ['Səhifə tapılmadı', 'Page not found', 'Страница не найдена'],
  error: ['Xəta səhifəsi', 'Error page', 'Страница ошибки'],
  siteDescription: ['Sayt təsviri (axtarış sistemləri)', 'Site description (search engines)', 'Описание сайта (поиск)'],
  skipToContent: ['"Əsas məzmuna keç" linki', '"Skip to content" link', 'Ссылка «К содержимому»'],
};

/** The built-in Azerbaijani text at a key, for the placeholder check */
function builtIn(key: string): string | undefined {
  const v = key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), az);
  return typeof v === 'string' ? v : undefined;
}

export const Texts: CollectionConfig = {
  slug: 'texts',
  labels: { singular: t('Sayt yazısı', 'Site text', 'Текст сайта'), plural: t('Sayt yazıları', 'Site texts', 'Тексты сайта') },
  admin: {
    group: t('Birlik', 'Association', 'Объединение'),
    useAsTitle: 'text',
    // The key is technical: it stays in the sidebar of each text, not in the list
    defaultColumns: ['text', 'group'],
    // One chip per section of the site (the page a text shows on); "Saytda bax" opens that page
    components: {
      beforeListTable: [
        {
          path: '/payload/components/ListChips#ListChips',
          clientProps: { field: 'group', title: t('Bölmə', 'Section', 'Раздел'), options: Object.entries(groups).map(([value, [a, e, r]]) => ({ value, label: t(a, e, r) })) },
        },
      ],
    },
    listSearchableFields: ['text', 'key'],
    pagination: { defaultLimit: 50 },
    preview: previewAt((doc) => textPage(doc.group)),
    description: t(
      'Saytdakı bütün yazılar: menyu, düymələr, başlıqlar, forma mətnləri. Bölməyə görə süzün və ya axtarın. Boş qalan dil saytda yazının hazır variantını göstərir. {…} içindəki sözlər (məsələn {n}) dəyişən yerlərdir: onları saxlayın.',
      'Every text on the site: menus, buttons, headings, form texts. Filter by section or search. A language left empty shows the built-in text. Words in {…} (e.g. {n}) are placeholders: keep them.',
      'Все тексты сайта: меню, кнопки, заголовки, формы. Фильтруйте по разделу или ищите. Пустой язык показывает встроенный текст. Слова в {…} (например {n}) — подстановки: сохраняйте их.',
    ),
  },
  access: { read: () => true, create: adminOnly, update: signedIn, delete: adminOnly },
  defaultSort: 'key',
  fields: [
    {
      name: 'text',
      type: 'textarea',
      localized: true,
      label: t('Yazı', 'Text', 'Текст'),
      admin: { rows: 2 },
      validate: (value: unknown, { siblingData }: { siblingData: { key?: string } }) => {
        const base = siblingData?.key ? builtIn(siblingData.key) : undefined;
        if (!base || typeof value !== 'string' || !value) return true;
        const missing = (base.match(/\{\w+\}/g) ?? []).filter((p) => !value.includes(p));
        return missing.length ? `Bu yerləri saxlayın: ${missing.join(', ')}` : true;
      },
    },
    {
      name: 'group',
      type: 'select',
      label: t('Bölmə', 'Section', 'Раздел'),
      admin: { position: 'sidebar', readOnly: true },
      options: Object.entries(groups).map(([value, [a, e, r]]) => ({ value, label: t(a, e, r) })),
    },
    {
      name: 'key',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: t('Kod', 'Key', 'Ключ'),
      admin: { position: 'sidebar', readOnly: true, description: t('Yazının saytdakı yeri (dəyişmir).', 'Where the text is used (fixed).', 'Место текста на сайте (не меняется).') },
    },
  ],
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
};

export const textGroups = Object.keys(groups);
