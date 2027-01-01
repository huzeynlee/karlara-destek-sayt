import type { GlobalConfig } from 'payload';
import { signedIn } from '../access.ts';
import { dayField, t } from '../fields.ts';
import { calendarOf, followDays } from '../social/calendar.ts';

/**
 * Corrections and additions to the special-day calendar in code (calendar/days.ts): the exact dates of the
 * moving holidays once they are officially announced, and the Association's own days. Used by the dashboard's
 * holiday looks, its reminders and the social media page. When a date changes, the posts planned for that day move with it.
 */
export const CalendarGlobal: GlobalConfig = {
  slug: 'calendar',
  label: t('Təqvim', 'Calendar', 'Календарь'),
  admin: {
    group: t('Sosial media', 'Social media', 'Соцсети'),
    description: t(
      'Ramazan və Qurban bayramlarının tarixi hər il rəsmi elan olunur: təqvimdəki tarix fərqlidirsə, burada düzəldin.',
      'The dates of Ramazan and Qurban are announced each year: correct them here when they differ.',
      'Даты Рамазана и Курбана объявляются каждый год: исправьте их здесь, если они отличаются.',
    ),
  },
  access: { read: signedIn, update: signedIn },
  hooks: { afterChange: [({ doc, previousDoc, req }) => followDays(req, calendarOf(previousDoc), calendarOf(doc))] },
  fields: [
    {
      name: 'moving',
      type: 'array',
      label: t('Dəqiqləşdirilmiş tarixlər', 'Confirmed dates', 'Уточнённые даты'),
      labels: { singular: t('Tarix', 'Date', 'Дата'), plural: t('Tarixlər', 'Dates', 'Даты') },
      admin: {
        description: t(
          'Bayramın hələ paylaşılmamış postları da planda yeni tarixə keçir.',
          'Posts of the holiday that are not out yet move to the new date in the plan too.',
          'Ещё не опубликованные посты праздника тоже перейдут в плане на новую дату.',
        ),
      },
      fields: [
        {
          name: 'day',
          type: 'select',
          required: true,
          label: t('Bayram', 'Holiday', 'Праздник'),
          options: [
            { value: 'ramazan', label: t('Ramazan bayramı', 'Ramazan', 'Рамазан') },
            { value: 'qurban', label: t('Qurban bayramı', 'Qurban', 'Курбан') },
          ],
        },
        dayField('start', t('Başlanğıc', 'First day', 'Первый день')),
        dayField('end', t('Son gün', 'Last day', 'Последний день')),
      ],
    },
    {
      name: 'own',
      type: 'array',
      label: t('Birliyin öz günləri', 'The Association’s own days', 'Свои дни объединения'),
      labels: { singular: t('Gün', 'Day', 'День'), plural: t('Günlər', 'Days', 'Дни') },
      fields: [
        { name: 'name', type: 'text', required: true, label: t('Ad', 'Name', 'Название') },
        dayField('date', t('Tarix', 'Date', 'Дата')),
        { name: 'yearly', type: 'checkbox', defaultValue: true, label: t('Hər il təkrarlanır', 'Every year', 'Каждый год') },
        { name: 'note', type: 'textarea', label: t('Post ideyası', 'Post idea', 'Идея поста') },
      ],
    },
  ],
};
