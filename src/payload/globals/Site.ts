import type { GlobalConfig } from 'payload';
import { signedIn } from '../access.ts';
import { lines, sourcesField, t, text, textarea } from '../fields.ts';
import { revalidateAfterChange } from '../hooks/revalidate.ts';
import { previewAt } from '../preview.ts';

/**
 * Site information kept once: names, the home page message, mission and values, contact channels,
 * the office address and the About page timeline copy. The site's address (URL) stays in the
 * environment (NEXT_PUBLIC_SITE_URL), not here.
 */
export const SiteGlobal: GlobalConfig = {
  slug: 'site',
  label: t('Sayt məlumatları', 'Site information', 'Данные сайта'),
  admin: { group: t('Birlik', 'Association', 'Объединение'), preview: previewAt('/') },
  access: { read: () => true, update: signedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: t('Adlar və mesaj', 'Names and message', 'Названия и сообщение'),
          fields: [
            text('legalName', t('Rəsmi ad', 'Legal name', 'Официальное название')),
            text('name', t('Qısa ad', 'Short name', 'Краткое название')),
            text('shortName', t('Abreviatur', 'Abbreviation', 'Аббревиатура')),
            { name: 'englishName', type: 'text', label: t('İngiliscə adı', 'English name', 'Название на английском') },
            text('message', t('Ana səhifə başlığı', 'Home page headline', 'Заголовок главной')),
            text('mission', t('Missiya', 'Mission', 'Миссия')),
            textarea('narrative', t('Biz kimik (mətn)', 'Who we are (text)', 'Кто мы (текст)')),
            textarea('vision', t('Baxış', 'Vision', 'Видение')),
            text('socialLine', t('Şüar', 'Slogan', 'Слоган')),
            lines('focusAreas', t('Fəaliyyət istiqamətləri', 'Focus areas', 'Направления'), t('İstiqamət', 'Area', 'Направление')),
            {
              name: 'values',
              type: 'array',
              localized: true,
              label: t('Dəyərlər', 'Values', 'Ценности'),
              fields: [
                { name: 'title', type: 'text', required: true, label: t('Başlıq', 'Title', 'Заголовок') },
                { name: 'text', type: 'textarea', required: true, label: t('Mətn', 'Text', 'Текст') },
              ],
            },
          ],
        },
        {
          label: t('Əlaqə', 'Contact', 'Контакты'),
          fields: [
            {
              name: 'contactChannels',
              type: 'array',
              localized: true,
              label: t('Əlaqə kanalları', 'Contact channels', 'Каналы связи'),
              fields: [
                {
                  name: 'kind',
                  type: 'select',
                  required: true,
                  label: t('Növ', 'Kind', 'Тип'),
                  options: [
                    { value: 'instagram', label: 'Instagram' },
                    { value: 'web', label: t('Sayt', 'Website', 'Сайт') },
                    { value: 'phone', label: t('Telefon', 'Phone', 'Телефон') },
                    { value: 'whatsapp', label: 'WhatsApp' },
                    { value: 'email', label: t('E-poçt', 'Email', 'Эл. почта') },
                  ],
                },
                { name: 'label', type: 'text', required: true, label: t('Ad', 'Label', 'Подпись') },
                { name: 'value', type: 'text', required: true, label: t('Göstərilən', 'Shown as', 'Отображается') },
                { name: 'href', type: 'text', required: true, label: t('Link', 'Link', 'Ссылка'), admin: { description: t('Məsələn tel:+994..., mailto:..., https://...', 'E.g. tel:+994..., mailto:..., https://...', 'Например tel:+994..., mailto:...') } },
                {
                  name: 'owner',
                  type: 'select',
                  required: true,
                  label: t('Kimin kanalı', 'Whose channel', 'Чей канал'),
                  options: [
                    { value: 'birlik', label: t('Birlik', 'Association', 'Объединение') },
                    { value: 'jestdili', label: 'Jestdili.az' },
                  ],
                },
                {
                  name: 'status',
                  type: 'select',
                  required: true,
                  defaultValue: 'verified',
                  label: t('Vəziyyət', 'Status', 'Статус'),
                  options: [
                    { value: 'verified', label: t('Təsdiqlənib', 'Verified', 'Проверено') },
                    { value: 'needs-approval', label: t('Təsdiq gözləyir', 'Needs approval', 'Ждёт проверки') },
                  ],
                },
                sourcesField,
              ],
            },
            {
              name: 'socials',
              type: 'array',
              label: t('Sosial şəbəkələr', 'Social media', 'Соцсети'),
              fields: [
                { name: 'label', type: 'text', required: true, label: t('Ad', 'Label', 'Подпись') },
                { name: 'handle', type: 'text', required: true, label: t('Hesab', 'Handle', 'Аккаунт') },
                { name: 'href', type: 'text', required: true, label: t('Link', 'Link', 'Ссылка') },
              ],
            },
            {
              name: 'address',
              type: 'group',
              label: t('Ofis ünvanı', 'Office address', 'Адрес офиса'),
              admin: { description: t('Küçə yazılanda Əlaqə səhifəsində xəritə görünür. Boş qalsa xəritə görünmür.', 'With a street, the Contact page shows a map. Empty: no map.', 'С адресом на странице контактов появится карта.') },
              fields: [
                { name: 'street', type: 'text', label: t('Küçə, ev', 'Street', 'Улица, дом') },
                { name: 'district', type: 'text', label: t('Rayon', 'District', 'Район') },
                { name: 'city', type: 'text', label: t('Şəhər', 'City', 'Город') },
                { name: 'lat', type: 'number', label: t('En dairəsi (lat)', 'Latitude', 'Широта') },
                { name: 'lng', type: 'number', label: t('Uzunluq dairəsi (lng)', 'Longitude', 'Долгота') },
              ],
            },
          ],
        },
        {
          label: t('Səhifə şəkilləri', 'Page photos', 'Фото страниц'),
          description: t(
            'Səhifələrdəki sabit şəkillər. Boş qalan yerdə saytın indiki şəkli göstərilir. Şəklin təsviri (alt mətn) "Şəkillər" bölməsində yazılır.',
            'Fixed photos on the pages. Where empty, the current photo stays. Alt text is written in Images.',
            'Постоянные фото страниц. Если пусто, остаётся текущее фото.',
          ),
          fields: [
            { name: 'heroLarge', type: 'upload', relationTo: 'media', label: t('Ana səhifə: böyük şəkil', 'Home: large photo', 'Главная: большое фото') },
            { name: 'heroSmall', type: 'upload', relationTo: 'media', label: t('Ana səhifə: kiçik şəkil', 'Home: small photo', 'Главная: малое фото') },
            { name: 'aboutPhoto', type: 'upload', relationTo: 'media', label: t('Haqqımızda: geniş şəkil', 'About: wide photo', 'О нас: широкое фото') },
            { name: 'projectsFlagship', type: 'upload', relationTo: 'media', label: t('Layihələr: əsas layihənin şəkli', 'Projects: flagship photo', 'Проекты: фото главного проекта') },
            { name: 'flagshipHero', type: 'upload', relationTo: 'media', label: t('Əsas layihənin səhifəsi: başlıq şəkli', 'Flagship page: header photo', 'Страница главного проекта: фото') },
            { name: 'joinPhoto', type: 'upload', relationTo: 'media', label: t('Bizə qoşulun: şəkil', 'Get involved: photo', 'Присоединиться: фото') },
          ],
        },
        {
          label: t('Haqqımızda: tarixçə', 'About: history', 'О нас: история'),
          fields: [
            {
              name: 'historyIntro',
              type: 'group',
              label: t('"Yolumuzdan anlar" bölməsi', 'The timeline section', 'Раздел хронологии'),
              fields: [
                text('title', t('Başlıq', 'Title', 'Заголовок')),
                textarea('lead', t('Giriş', 'Lead', 'Вступление')),
                text('note', t('Qeyd', 'Note', 'Примечание')),
                text('allNews', t('Xəbərlər linkinin yazısı', 'News link label', 'Текст ссылки на новости')),
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: { afterChange: [revalidateAfterChange as never] },
};
