import type { CollectionConfig } from 'payload';
import { signedIn } from '../access.ts';
import { dayField, editedByField, slugField, sourcesField, statusField, t, translationStatus, withTabs } from '../fields.ts';
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate.ts';
import { previewDraft } from '../preview.ts';

const categories = [
  { value: 'layihe', label: t('Layihə', 'Project', 'Проект') },
  { value: 'tedbir', label: t('Tədbir', 'Event', 'Событие') },
  { value: 'media', label: t('Media', 'Media', 'СМИ') },
  { value: 'emekdasliq', label: t('Əməkdaşlıq', 'Partnership', 'Сотрудничество') },
  { value: 'taninma', label: t('Tanınma', 'Recognition', 'Признание') },
];

/** News items (src/content/types NewsItem). Text fields are translated; the rest is shared by all languages. */
export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: t('Xəbər', 'News item', 'Новость'), plural: t('Xəbərlər', 'News', 'Новости') },
  admin: { listSearchableFields: ['title', 'excerpt', 'slug'],
    group: t('Məzmun', 'Content', 'Контент'),
    useAsTitle: 'title',
    // Title first (it is the link), then the photo to recognise the item
    defaultColumns: ['title', 'cover', 'date', 'category', '_status'],
    // Opens the page in draft view (app/api/draft): unpublished changes show, with a bar to leave
    preview: previewDraft('/xeberler'),
    components: {
      beforeListTable: [{ path: '/payload/components/ListChips#ListChips', clientProps: { field: 'category', options: categories, title: t('Bölmə', 'Category', 'Рубрика') } }],
    },
  },
  // Drafts: "Qaralamayı yadda saxla" keeps a change off the site until "Dərc et". The last 30 saves stay
  // in the history. No autosave (it would save on every keystroke).
  versions: { drafts: true, maxPerDoc: 30 },
  // Visitors (and the REST API without a sign-in) see only published news; the site's own reader filters too
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }), create: signedIn, update: signedIn, delete: signedIn },
  // Newest first, undated items last, as on the site (sortDate; a plain -date put empty dates on top)
  defaultSort: '-sortDate',
  fields: withTabs([
    translationStatus(),
    { name: 'title', type: 'text', required: true, localized: true, label: t('Başlıq', 'Title', 'Заголовок') },
    slugField('/xeberler'),
    dayField('date', t('Tarix', 'Date', 'Дата'), {
      required: false,
      sidebar: true,
      description: t('Mənbədə tarix yoxdursa boş qalsın: saytda "Tarix dəqiqləşdirilir" kimi göstərilir.', 'Leave empty when no source gives the date.', 'Оставьте пустым, если дата неизвестна.'),
    }),
    {
      name: 'category',
      type: 'select',
      required: true,
      label: t('Bölmə', 'Category', 'Рубрика'),
      admin: { position: 'sidebar' },
      options: categories,
    },
    // Hidden, only for the list's order: the date, or 1 January 1970 when there is none, so undated items
    // come last as on the site (Postgres puts empty dates first in a newest-first sort).
    {
      name: 'sortDate',
      type: 'date',
      index: true,
      admin: { hidden: true },
      hooks: { beforeChange: [({ siblingData }) => siblingData?.date || '1970-01-01T00:00:00.000Z'] },
    },
    { name: 'featured', type: 'checkbox', label: t('Önə çıxan', 'Featured', 'Главная'), admin: { position: 'sidebar' } },
    {
      // Scheduled publishing: a published item with a future time stays off the site until then
      name: 'publishAt',
      type: 'date',
      label: t('Dərc vaxtı', 'Publish at', 'Время публикации'),
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime', timeFormat: 'HH:mm', timeIntervals: 15, displayFormat: 'd MMMM yyyy, HH:mm' },
        description: t(
          'Boş: "Dərc et" basılan kimi saytda görünür. Gələcək vaxt seçib "Dərc et" bassanız, xəbər o vaxtdan (10 dəqiqəyə qədər gecikmə ilə) görünəcək.',
          'Empty: shows as soon as you press "Publish". Pick a future time and press "Publish": the item shows from then (within 10 minutes).',
          'Пусто: появится сразу после «Опубликовать». Выберите будущее время и нажмите «Опубликовать»: новость появится с этого момента (до 10 минут задержки).',
        ),
      },
    },
    editedByField,
    // Its own database type name: with drafts on, Payload's "_status" would take the same name (enum_news_status)
    { ...statusField, enumName: 'enum_news_review' } as typeof statusField,
    { name: 'excerpt', type: 'textarea', required: true, localized: true, label: t('Qısa təsvir', 'Summary', 'Кратко') },
    {
      name: 'body',
      type: 'textarea',
      required: true,
      localized: true,
      label: t('Mətn', 'Text', 'Текст'),
      admin: { rows: 12, description: t('Abzasları boş sətirlə ayırın.', 'Separate paragraphs with an empty line.', 'Разделяйте абзацы пустой строкой.') },
    },
    { name: 'cover', type: 'upload', relationTo: 'media', label: t('Üz şəkli', 'Cover image', 'Обложка'), admin: { components: { Cell: '/payload/components/CoverCell#CoverCell' } } },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, label: t('Qalereya', 'Gallery', 'Галерея') },
    {
      name: 'relatedProject',
      type: 'text',
      label: t('Aid olduğu layihə (slug)', 'Related project (slug)', 'Проект (slug)'),
      admin: { description: t('Məsələn: dogma-jest-dili', 'For example: dogma-jest-dili', 'Например: dogma-jest-dili') },
    },
    sourcesField,
    {
      name: 'origin',
      type: 'text',
      localized: true,
      label: t('Mətnin mənşəyi', 'Where the text comes from', 'Происхождение текста'),
      admin: { description: t('Mənbə artıq onlayn deyilsə, məsələn Birliyin öz arxivi.', 'When the source is no longer online, e.g. the Association’s own archive.', 'Если источника больше нет в сети.') },
    },
  ], [{ label: t('Mətn', 'Text', 'Текст'), fields: ['excerpt', 'body'] }, { label: t('Şəkillər', 'Images', 'Изображения'), fields: ['cover', 'gallery'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['relatedProject', 'sources', 'origin'] }]),
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
};
