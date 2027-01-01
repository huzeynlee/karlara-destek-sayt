import type { CollectionConfig } from 'payload';
import { signedIn } from '../access.ts';
import { t } from '../fields.ts';
import { socialEndpoints } from '../social/endpoints.ts';

/**
 * The social media plan (mostly Instagram): one document per post or story, kept in the panel only (nothing
 * here shows on the site). The page "Post planı" (social/SocialView) shows them by month with the special days;
 * the yearly plan in social/plan is copied in through endpoints.ts. Captions are in Azerbaijani, not translated.
 */
export const SocialPosts: CollectionConfig = {
  slug: 'social-posts',
  labels: { singular: t('Post', 'Post', 'Пост'), plural: t('Post planı', 'Post plan', 'План постов') },
  admin: {
    group: t('Sosial media', 'Social media', 'Соцсети'),
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'format', 'status'],
    listSearchableFields: ['title', 'caption', 'visual'],
    components: { edit: { beforeDocumentControls: ['/payload/social/BackToPlan#BackToPlan'] } },
  },
  access: { read: signedIn, create: signedIn, update: signedIn, delete: signedIn },
  defaultSort: 'date',
  endpoints: socialEndpoints,
  fields: [
    { name: 'title', type: 'text', required: true, label: t('İşçi adı', 'Working title', 'Рабочее название') },
    {
      type: 'tabs',
      tabs: [
        {
          label: t('Mətn', 'Text', 'Текст'),
          fields: [
            {
              name: 'caption',
              type: 'textarea',
              label: t('Paylaşım mətni', 'Caption', 'Текст публикации'),
              admin: {
                rows: 10,
                description: t('[Kvadrat mötərizədəki] yerləri paylaşmazdan əvvəl doldurun.', 'Fill in the [square brackets] before posting.', 'Заполните [квадратные скобки] перед публикацией.'),
              },
            },
            { name: 'hashtags', type: 'text', label: t('Heşteqlər', 'Hashtags', 'Хештеги') },
          ],
        },
        {
          label: t('Görüntü', 'Visual', 'Визуал'),
          fields: [
            { name: 'visual', type: 'textarea', label: t('Nə göstərilsin', 'What to show', 'Что показать'), admin: { rows: 4 } },
            {
              name: 'steps',
              type: 'array',
              label: t('Slaydlar və ya story ekranları', 'Slides or story screens', 'Слайды или экраны сторис'),
              labels: { singular: t('Ekran', 'Screen', 'Экран'), plural: t('Ekranlar', 'Screens', 'Экраны') },
              fields: [{ name: 'text', type: 'textarea', required: true, label: t('Mətn', 'Text', 'Текст') }],
            },
            {
              name: 'media', type: 'upload', relationTo: 'media', hasMany: true, label: t('Hazır şəkillər', 'Finished images', 'Готовые изображения'),
              admin: {
                description: t(
                  'Şəkillər saytın ümumi şəkil bölməsinə düşür və ünvanını bilən hər kəs aça bilər: paylaşılana qədər gizli qalmalı olanı bura yükləməyin.',
                  'Images go to the site’s shared library and open for anyone who has their address: do not upload here what must stay private until it is posted.',
                  'Изображения попадают в общую библиотеку сайта и открываются любому, у кого есть адрес: не загружайте сюда то, что до публикации должно оставаться закрытым.',
                ),
              },
            },
          ],
        },
      ],
    },
    {
      name: 'date',
      type: 'date',
      required: true,
      index: true,
      label: t('Paylaşım vaxtı', 'Post on', 'Дата публикации'),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime', timeFormat: 'HH:mm', timeIntervals: 30, displayFormat: 'd MMMM yyyy, HH:mm' } },
    },
    {
      name: 'format',
      type: 'select',
      required: true,
      defaultValue: 'post',
      label: t('Format', 'Format', 'Формат'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'post', label: t('Post', 'Post', 'Пост') },
        { value: 'carousel', label: t('Karusel', 'Carousel', 'Карусель') },
        { value: 'reel', label: t('Reels', 'Reel', 'Reels') },
        { value: 'story', label: t('Story', 'Story', 'Сторис') },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'idea',
      index: true,
      label: t('Vəziyyət', 'Status', 'Статус'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'idea', label: t('İdeya', 'Idea', 'Идея') },
        { value: 'making', label: t('Hazırlanır', 'In progress', 'Готовится') },
        { value: 'ready', label: t('Hazırdır', 'Ready', 'Готово') },
        { value: 'posted', label: t('Paylaşılıb', 'Posted', 'Опубликовано') },
      ],
    },
    {
      name: 'pillar',
      type: 'select',
      label: t('Mövzu', 'Topic', 'Тема'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'isare-dili', label: t('İşarət dili', 'Sign language', 'Жестовый язык') },
        { value: 'maarif', label: t('Maarifləndirmə', 'Awareness', 'Просвещение') },
        { value: 'insan', label: t('İnsan hekayəsi', 'People', 'Истории людей') },
        { value: 'is', label: t('Birliyin işi', 'Our work', 'Наша работа') },
        { value: 'terefdas', label: t('Tərəfdaşlar', 'Partners', 'Партнёры') },
        { value: 'ozel-gun', label: t('Özəl gün', 'Special day', 'Особый день') },
        { value: 'icma', label: t('İcma', 'Community', 'Сообщество') },
      ],
    },
    { name: 'assignee', type: 'relationship', relationTo: 'users', label: t('Məsul', 'Responsible', 'Ответственный'), admin: { position: 'sidebar' } },
    { name: 'link', type: 'text', label: t('Paylaşılan postun linki', 'Link to the post', 'Ссылка на публикацию'), admin: { position: 'sidebar' } },
    // Which special day it is for (key in calendar/days.ts), so reminders know whether its post is ready
    { name: 'occasion', type: 'text', index: true, admin: { hidden: true } },
    // "<year>-<plan item key>" for posts copied from the yearly plan, "<year>-<day>-post" for a special day it has no idea
    // for: adding the plan again, or two people pressing the same button, never doubles one. A duplicate made in
    // the panel is a new post, not the plan's item, so it has no key
    { name: 'planKey', type: 'text', unique: true, index: true, admin: { hidden: true }, hooks: { beforeDuplicate: [() => null] } },
  ],
};
