import type { CollectionConfig } from 'payload';
import { signedIn } from '../access.ts';
import { t } from '../fields.ts';

/**
 * Messages from the site's forms (src/app/api/forms). Written only by that route (overrideAccess);
 * nobody creates them in the panel. Signed-in users read them and mark them as handled.
 */
export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: { singular: t('Müraciət', 'Submission', 'Заявка'), plural: t('Müraciətlər', 'Submissions', 'Заявки') },
  admin: {
    group: t('Müraciətlər', 'Submissions', 'Заявки'),
    useAsTitle: 'name',
    listSearchableFields: ['name', 'email', 'message'],
    defaultColumns: ['name', 'handled', 'kind', 'choice', 'createdAt'],
    description: t('Saytdakı formalardan gələn mesajlar. Cavab verdikdən sonra "Baxılıb" işarələyin.', 'Messages from the site’s forms. Tick "Handled" once answered.', 'Сообщения из форм сайта.'),
  },
  access: { read: signedIn, create: () => false, update: signedIn, delete: signedIn },
  defaultSort: '-createdAt',
  fields: [
    // One-click reply links (components/ReplyLinks), first in the form: on phones the sidebar comes last
    { name: 'reply', type: 'ui', admin: { components: { Field: '/payload/components/ReplyLinks#ReplyLinks' } } },
    // In the list the column is a switch (components/HandledCell): marked without opening the message
    { name: 'handled', type: 'checkbox', label: t('Baxılıb', 'Handled', 'Обработано'), admin: { position: 'sidebar', components: { Cell: '/payload/components/HandledCell#HandledCell' } } },
    {
      name: 'kind',
      type: 'select',
      required: true,
      label: t('Forma', 'Form', 'Форма'),
      admin: { readOnly: true, position: 'sidebar' },
      options: [
        { value: 'konullu', label: t('Könüllü', 'Volunteer', 'Волонтёр') },
        { value: 'terefdas', label: t('Tərəfdaşlıq', 'Partnership', 'Партнёрство') },
        { value: 'istirak', label: t('Fəaliyyətə qoşulma', 'Joining an activity', 'Участие') },
        { value: 'elaqe', label: t('Əlaqə', 'Contact', 'Контакт') },
      ],
    },
    { name: 'locale', type: 'text', label: t('Saytın dili', 'Site language', 'Язык сайта'), admin: { readOnly: true, position: 'sidebar' } },
    { name: 'name', type: 'text', label: t('Ad, soyad', 'Name', 'Имя'), admin: { readOnly: true } },
    { name: 'email', type: 'text', label: t('E-poçt', 'Email', 'Эл. почта'), admin: { readOnly: true } },
    { name: 'phone', type: 'text', label: t('Telefon', 'Phone', 'Телефон'), admin: { readOnly: true } },
    { name: 'organization', type: 'text', label: t('Təşkilat', 'Organization', 'Организация'), admin: { readOnly: true } },
    { name: 'course', type: 'text', label: t('Kurs qrupu', 'Course group', 'Группа курса'), admin: { readOnly: true, condition: (d) => !!d?.course } },
    { name: 'choice', type: 'text', label: t('Seçim', 'Choice', 'Выбор'), admin: { readOnly: true } },
    { name: 'signLevel', type: 'text', label: t('İşarət dili səviyyəsi', 'Sign language level', 'Уровень жестового языка'), admin: { readOnly: true } },
    { name: 'message', type: 'textarea', label: t('Mesaj', 'Message', 'Сообщение'), admin: { readOnly: true } },
    { name: 'consent', type: 'checkbox', label: t('Razılıq verib', 'Gave consent', 'Дал согласие'), admin: { readOnly: true } },
  ],
};
