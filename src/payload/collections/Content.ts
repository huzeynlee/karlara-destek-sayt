/**
 * Every content collection except news (News.ts), each mirroring its type in src/content/types.ts so that
 * src/lib/cms.ts can hand the site the same shapes as the built-in content.
 */
import type { CollectionConfig, Field } from 'payload';
import { anyone, signedIn } from '../access.ts';
import { previewAt, previewSlug } from '../preview.ts';
import { dateLabel, dayField, lines, orderField, paragraphs, slugField, sourceGroup, sourcesField, statusField, t, text, textarea, translationStatus, withTabs } from '../fields.ts';
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate.ts';

const content = t('Məzmun', 'Content', 'Контент');
const about = t('Birlik', 'Association', 'Объединение');
const hooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] };
const access = { read: anyone, create: signedIn, update: signedIn, delete: signedIn };
const image = (name: string, label: ReturnType<typeof t>, required = false): Field => ({ name, type: 'upload', relationTo: 'media', required, label });

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: t('Layihə', 'Project', 'Проект'), plural: t('Layihələr', 'Projects', 'Проекты') },
  admin: { listSearchableFields: ['title', 'subtitle', 'summary'], group: content, useAsTitle: 'title', defaultColumns: ['title', 'period', 'projectStatus', 'flagship', 'order'], preview: previewSlug('/layiheler') },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название')),
    text('subtitle', t('Alt başlıq', 'Subtitle', 'Подзаголовок')),
    textarea('summary', t('Qısa təsvir', 'Summary', 'Кратко')),
    paragraphs('body', t('Mətn', 'Text', 'Текст')),
    text('period', t('Dövr', 'Period', 'Период'), { description: t('Məsələn: "2019 – bu gün".', 'For example "2019 – today".', 'Например: «2019 – наши дни».') }),
    text('role', t('Birliyin rolu', 'The Association’s role', 'Роль объединения')),
    {
      // Chosen from the partners list, so a name or logo changed there changes on the project page too
      name: 'partnerOrgs',
      type: 'relationship',
      relationTo: 'partners',
      hasMany: true,
      label: t('Tərəfdaşlar (siyahıdan)', 'Partners (from the list)', 'Партнёры (из списка)'),
      admin: {
        isSortable: true,
        description: t(
          'Adı və loqonu “Tərəfdaşlar” bölməsində dəyişin: burada və bütün saytda özü yenilənir.',
          'Change the name and logo under "Partners": they update here and everywhere on the site.',
          'Название и логотип меняются в разделе «Партнёры»: здесь и на всём сайте они обновятся сами.',
        ),
      },
    },
    {
      ...lines('partners', t('Digər adlar (siyahıda olmayanlar)', 'Other names (not in the list)', 'Другие названия (которых нет в списке)'), t('Ad', 'Name', 'Название')),
      admin: {
        description: t(
          'Yalnız “Tərəfdaşlar” siyahısında olmayan qurumlar üçün. Boş qala bilər.',
          'Only for organisations that are not in the "Partners" list. May stay empty.',
          'Только для организаций, которых нет в списке «Партнёры». Можно не заполнять.',
        ),
      },
    } as Field,
    image('cover', t('Üz şəkli', 'Cover image', 'Обложка'), true),
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, label: t('Qalereya', 'Gallery', 'Галерея') },
    {
      name: 'milestones',
      type: 'array',
      localized: true,
      label: t('Yol xəritəsi', 'Roadmap', 'Дорожная карта'),
      labels: { singular: t('Addım', 'Step', 'Шаг'), plural: t('Addımlar', 'Steps', 'Шаги') },
      fields: [
        dayField('date', t('Tarix', 'Date', 'Дата')),
        { name: 'dateLabel', type: 'text', required: true, label: t('Tarix (yazı ilə)', 'Date as shown', 'Дата (как на сайте)') },
        { name: 'title', type: 'text', required: true, label: t('Başlıq', 'Title', 'Заголовок') },
        { name: 'text', type: 'textarea', required: true, label: t('Mətn', 'Text', 'Текст') },
        sourceGroup('source', t('Mənbə', 'Source', 'Источник'), true),
      ],
    },
    {
      name: 'facts',
      type: 'array',
      localized: true,
      label: t('Rəqəmlər', 'Facts', 'Факты'),
      labels: { singular: t('Rəqəm', 'Fact', 'Факт'), plural: t('Rəqəmlər', 'Facts', 'Факты') },
      fields: [
        { name: 'value', type: 'text', required: true, label: t('Dəyər', 'Value', 'Значение') },
        { name: 'label', type: 'text', required: true, label: t('İzah', 'Label', 'Подпись') },
        sourceGroup('source', t('Mənbə', 'Source', 'Источник'), true),
      ],
    },
    { name: 'externalUrl', type: 'text', label: t('Xarici sayt', 'External site', 'Внешний сайт') },
    slugField('/layiheler'),
    {
      name: 'projectStatus',
      type: 'select',
      required: true,
      label: t('Layihənin vəziyyəti', 'Project status', 'Статус проекта'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'davam edir', label: t('Davam edir', 'Ongoing', 'Продолжается') },
        { value: 'başa çatıb', label: t('Başa çatıb', 'Completed', 'Завершён') },
        { value: 'iştirak', label: t('İştirak', 'Participation', 'Участие') },
      ],
    },
    { name: 'flagship', type: 'checkbox', label: t('Əsas layihə', 'Flagship', 'Главный проект'), admin: { position: 'sidebar' } },
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['subtitle', 'summary', 'period', 'role', 'partnerOrgs', 'partners', 'externalUrl'] }, { label: t('Mətn', 'Text', 'Текст'), fields: ['body'] }, { label: t('Şəkillər', 'Images', 'Изображения'), fields: ['cover', 'gallery'] }, { label: t('Yol xəritəsi', 'Roadmap', 'Дорожная карта'), fields: ['milestones'] }, { label: t('Rəqəmlər', 'Facts', 'Факты'), fields: ['facts'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Activities: CollectionConfig = {
  slug: 'activities',
  labels: { singular: t('Fəaliyyət', 'Activity', 'Направление'), plural: t('Fəaliyyətlər', 'Activities', 'Направления') },
  admin: { listSearchableFields: ['title', 'summary'], group: content, useAsTitle: 'title', defaultColumns: ['title', 'summary', 'order'], preview: previewSlug('/fealiyyetimiz') },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название')),
    textarea('summary', t('Qısa təsvir', 'Summary', 'Кратко')),
    paragraphs('body', t('Mətn', 'Text', 'Текст')),
    lines('offers', t('Nə təklif edir', 'What it offers', 'Что предлагает'), t('Təklif', 'Offer', 'Предложение')),
    lines('audience', t('Kimlər üçün', 'For whom', 'Для кого'), t('Auditoriya', 'Audience', 'Аудитория')),
    image('cover', t('Üz şəkli', 'Cover image', 'Обложка'), true),
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, label: t('Qalereya', 'Gallery', 'Галерея') },
    {
      name: 'relatedNews',
      type: 'array',
      label: t('Əlaqəli xəbərlər (slug)', 'Related news (slug)', 'Связанные новости (slug)'),
      fields: [{ name: 'slug', type: 'text', required: true, label: 'slug' }],
    },
    {
      name: 'relatedProjects',
      type: 'array',
      label: t('Əlaqəli layihələr (slug)', 'Related projects (slug)', 'Связанные проекты (slug)'),
      fields: [{ name: 'slug', type: 'text', required: true, label: 'slug' }],
    },
    {
      name: 'cta',
      type: 'group',
      label: t('Düymə', 'Button', 'Кнопка'),
      fields: [
        { name: 'label', type: 'text', required: true, localized: true, label: t('Yazı', 'Label', 'Текст') },
        { name: 'href', type: 'text', required: true, label: t('Link', 'Link', 'Ссылка') },
      ],
    },
    slugField('/fealiyyetimiz'),
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['summary', 'cta', 'relatedProjects', 'relatedNews'] }, { label: t('Mətn', 'Text', 'Текст'), fields: ['body', 'offers', 'audience'] }, { label: t('Şəkillər', 'Images', 'Изображения'), fields: ['cover', 'gallery'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

const partnerSwitch = '/payload/components/PartnerCells#PartnerSwitchCell';

/** The one list of partners and sponsors: the home page, /terefdaslar, /haqqimizda and the project pages all read it */
export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: t('Tərəfdaş', 'Partner', 'Партнёр'), plural: t('Tərəfdaşlar', 'Partners', 'Партнёры') },
  admin: { listSearchableFields: ['name', 'summary', 'short'], group: content, useAsTitle: 'name', defaultColumns: ['name', 'onHome', 'onAbout', 'hidden', 'group', 'order'], pagination: { defaultLimit: 50 }, preview: previewAt((doc) => (doc.slug && !doc.hidden ? `/terefdaslar#pr-${doc.slug}` : '/terefdaslar')) },
  // Hidden ones ("Saytda gizlət") are for the signed-in only, in the API too
  access: { ...access, read: ({ req }) => (req.user ? true : { hidden: { not_equals: true } }) },
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('name'),
    // In the list: the logo (or initials) with the name (components/PartnerCells)
    {
      ...text('name', t('Ad', 'Name', 'Название')),
      admin: {
        description: t(
          'Hər dilin öz adı var: adı dəyişəndə yuxarıdakı “Dil” menyusundan English və Русский seçib orada da dəyişin.',
          'Each language has its own name: after a change here, switch to the other languages in the menu above and change it there too.',
          'У каждого языка своё название: изменив его здесь, выберите в меню «Язык» другие языки и измените его и там.',
        ),
        components: { Cell: '/payload/components/PartnerCells#PartnerNameCell' },
      },
    } as Field,
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: t('Loqo', 'Logo', 'Логотип'),
      admin: {
        description: t(
          'PNG və ya SVG, şəffaf və ya ağ fonda, eni ən azı 400 piksel. Saytda ağ lövhənin üstündə görünür, ona görə ağ rəngli loqo yaramır. Boş olduqda adın baş hərfləri göstərilir.',
          'PNG or SVG on a transparent or white ground, at least 400 px wide. The site shows it on a white plate, so a white logo will not be visible. When empty, the initials of the name show.',
          'PNG или SVG на прозрачном или белом фоне, шириной не меньше 400 пикселей. На сайте логотип стоит на белой плашке, поэтому белый логотип не подойдёт. Если поле пустое, показываются первые буквы названия.',
        ),
      },
    },
    textarea('summary', t('Birliklə nə edir', 'What it does with the Association', 'Что делает с объединением')),
    text('short', t('Qısa (ana səhifə)', 'Short (home page)', 'Кратко (главная)'), { required: false, description: t('Məsələn sponsorun nəyi maliyyələşdirdiyi.', 'E.g. what a sponsor funded.', 'Например, что профинансировал спонсор.') }),
    {
      name: 'highlights',
      type: 'array',
      localized: true,
      label: t('Əməkdaşlıq tarixçəsi', 'Cooperation history', 'История сотрудничества'),
      labels: { singular: t('Addım', 'Step', 'Шаг'), plural: t('Addımlar', 'Steps', 'Шаги') },
      fields: [
        { name: 'dateLabel', type: 'text', required: true, label: t('Tarix', 'Date', 'Дата') },
        { name: 'text', type: 'text', required: true, label: t('Mətn', 'Text', 'Текст') },
      ],
    },
    { name: 'url', type: 'text', label: t('Sayt', 'Website', 'Сайт') },
    slugField('/terefdaslar#pr-', 'name'),
    {
      name: 'group',
      type: 'select',
      required: true,
      label: t('Qrup', 'Group', 'Группа'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'sponsor', label: t('Sponsor', 'Sponsor', 'Спонсор') },
        { value: 'company', label: t('Şirkətlər', 'Companies', 'Компании') },
        { value: 'education', label: t('Təhsil və elm', 'Education and science', 'Образование и наука') },
        { value: 'state', label: t('Dövlət qurumları', 'State bodies', 'Госорганы') },
        { value: 'sport', label: t('İdman', 'Sport', 'Спорт') },
        { value: 'ngo', label: t('İctimai birliklər', 'NGOs', 'Общественные объединения') },
      ],
    },
    // Where the partner shows. In the list these three columns are one-click switches (components/PartnerCells)
    {
      name: 'onHome',
      type: 'checkbox',
      label: t('Ana səhifədə göstər', 'Show on the home page', 'Показывать на главной'),
      admin: {
        position: 'sidebar',
        description: t('Sponsorlar kartda, digərləri adlar sırasında görünür.', 'Sponsors show as cards, the others in the row of names.', 'Спонсоры показаны карточками, остальные — в ряду названий.'),
        components: { Cell: partnerSwitch },
      },
    },
    {
      name: 'onAbout',
      type: 'checkbox',
      defaultValue: true,
      label: t('Haqqımızda səhifəsində göstər', 'Show on the About page', 'Показывать на странице «О нас»'),
      admin: { position: 'sidebar', components: { Cell: partnerSwitch } },
    },
    {
      name: 'hidden',
      type: 'checkbox',
      defaultValue: false,
      label: t('Saytda gizlət', 'Hide on the site', 'Скрыть на сайте'),
      admin: {
        position: 'sidebar',
        description: t('Silmədən bütün səhifələrdən götürür, layihələr də daxil olmaqla.', 'Takes it off every page, projects included, without deleting it.', 'Убирает со всех страниц, включая проекты, но не удаляет.'),
        components: { Cell: partnerSwitch },
      },
    },
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['logo', 'summary', 'short', 'url'] }, { label: t('Əməkdaşlıq tarixçəsi', 'Cooperation history', 'История сотрудничества'), fields: ['highlights'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Platforms: CollectionConfig = {
  slug: 'platforms',
  labels: { singular: t('Platforma', 'Platform', 'Платформа'), plural: t('Platformalar', 'Platforms', 'Платформы') },
  admin: { listSearchableFields: ['name', 'tagline', 'summary'], group: content, useAsTitle: 'name', defaultColumns: ['name', 'tagline', 'url', 'order'], preview: previewAt((doc) => (doc.slug ? `/layiheler#pf-${doc.slug}` : '/layiheler')) },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('tagline'),
    { name: 'name', type: 'text', required: true, label: t('Ad', 'Name', 'Название') },
    text('tagline', t('Şüar', 'Tagline', 'Слоган')),
    textarea('summary', t('Təsvir', 'Summary', 'Описание')),
    textarea('relation', t('Birliyin payı', 'The Association’s part', 'Вклад объединения')),
    lines('features', t('Xüsusiyyətlər', 'Features', 'Возможности'), t('Xüsusiyyət', 'Feature', 'Возможность')),
    {
      name: 'people',
      type: 'array',
      localized: true,
      label: t('İnsanlar və rolları', 'People and roles', 'Люди и роли'),
      admin: { description: t('Boş qalarsa saytda göstərilmir. Chevir: Heydər Rəhimlinin rolu buraya.', 'Not shown when empty.', 'Не показывается, если пусто.') },
      fields: [
        { name: 'name', type: 'text', required: true, label: t('Ad', 'Name', 'Имя') },
        { name: 'role', type: 'text', required: true, label: t('Rol', 'Role', 'Роль') },
      ],
    },
    { name: 'url', type: 'text', required: true, label: t('Sayt', 'Website', 'Сайт') },
    text('linkLabel', t('Düymə yazısı', 'Button label', 'Текст кнопки')),
    {
      name: 'secondaryLink',
      type: 'group',
      label: t('İkinci link', 'Second link', 'Вторая ссылка'),
      fields: [
        { name: 'label', type: 'text', localized: true, label: t('Yazı', 'Label', 'Текст') },
        { name: 'url', type: 'text', label: t('Link', 'Link', 'Ссылка') },
      ],
    },
    slugField('/layiheler#', 'name'),
    {
      name: 'theme',
      type: 'select',
      required: true,
      label: t('Görünüş', 'Look', 'Оформление'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'jestdili', label: 'Jestdili.az' },
        { value: 'chevir', label: 'Chevir' },
        { value: 'jestplus', label: 'JestPlus' },
      ],
    },
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['tagline', 'summary', 'relation'] }, { label: t('Xüsusiyyətlər', 'Features', 'Возможности'), fields: ['features'] }, { label: t('İnsanlar', 'People', 'Люди'), fields: ['people'] }, { label: t('Linklər', 'Links', 'Ссылки'), fields: ['url', 'linkLabel', 'secondaryLink'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: t('Heyət üzvü', 'Board member', 'Член правления'), plural: t('İdarə heyəti', 'Board', 'Правление') },
  admin: { listSearchableFields: ['name', 'role'], group: about, useAsTitle: 'name', defaultColumns: ['name', 'role', 'order'], preview: previewAt('/haqqimizda#team') },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('name'),
    text('name', t('Ad, soyad', 'Name', 'Имя, фамилия')),
    text('role', t('Vəzifə', 'Position', 'Должность')),
    text('note', t('Qeyd', 'Note', 'Примечание'), { required: false }),
    {
      ...image('photo', t('Foto', 'Photo', 'Фото')),
      admin: {
        description: t(
          'Portret, saytda 4:5 ölçüdə (eni hündürlüyündən az) kəsilir. Üz düz düşmürsə, "Şəkillər" bölməsində şəkli açın və "Kəsim nöqtəsi"ndə üzün üstünə basın. Boş qalarsa ad-soyadın baş hərfləri görünür.',
          'Portrait, cropped to 4:5 (slightly taller than wide) on the site. If the face is cut, open the image under "Images" and click the face in "Crop focus". When empty, the initials show.',
          'Портрет, на сайте обрезается в пропорции 4:5 (чуть выше, чем шире). Если лицо обрезано, откройте фото в разделе «Изображения» и нажмите на лицо в «Точке кадрирования». Если пусто, показываются инициалы.',
        ),
      },
    } as Field,
    orderField,
    {
      name: 'startHere',
      type: 'checkbox',
      defaultValue: false,
      label: t('Karusel bu şəxsdən başlasın', 'Carousel opens on this person', 'Карусель открывается на этом человеке'),
      admin: {
        position: 'sidebar',
        description: t(
          'Haqqımızda səhifəsindəki karusel açılanda bu şəxs ortada olur. Sıra dəyişmir. Bir nəfəri seçin; bir neçəsi seçilsə, sırada birinci olan götürülür.',
          'The About page carousel opens with this person in the middle. The order does not change. Tick one person; if several are ticked, the first in order is used.',
          'Карусель на странице «О нас» открывается с этим человеком в центре. Порядок не меняется. Отметьте одного; если отмечено несколько, берётся первый по порядку.',
        ),
      },
    } as Field,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['role', 'note', 'photo'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const History: CollectionConfig = {
  slug: 'history',
  labels: { singular: t('Tarixçə addımı', 'History step', 'Шаг истории'), plural: t('Tarixçə', 'History', 'История') },
  admin: { group: about, useAsTitle: 'title', listSearchableFields: ['title', 'text'], defaultColumns: ['title', 'dateLabel', 'date'], preview: previewAt('/haqqimizda'), description: t('Haqqımızda səhifəsindəki "Yolumuzdan anlar". Tarixə görə sıralanır.', 'The timeline on the About page, sorted by date.', 'Хронология на странице «О нас».') },
  access,
  defaultSort: 'date',
  fields: [
    translationStatus(),
    text('title', t('Başlıq', 'Title', 'Заголовок')),
    textarea('text', t('Mətn', 'Text', 'Текст')),
    dayField('date', t('Tarix', 'Date', 'Дата'), { sidebar: true }),
    { ...dateLabel, admin: { ...dateLabel.admin, position: 'sidebar' } } as Field,
    sourceGroup('source', t('Mənbə', 'Source', 'Источник'), true),
  ],
  hooks,
};

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: t('Tədbir', 'Event', 'Событие'), plural: t('Tədbirlər', 'Events', 'События') },
  admin: { listSearchableFields: ['title', 'place', 'organizer'], group: content, useAsTitle: 'title', defaultColumns: ['title', 'date', 'place'], preview: previewAt('/'), description: t('Gələcək tədbirlər ana səhifədə görünür; keçmiş tədbirlər görünmür.', 'Upcoming events show on the home page.', 'Предстоящие события показываются на главной.') },
  access,
  defaultSort: '-date',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название')),
    dayField('date', t('Tarix', 'Date', 'Дата'), { sidebar: true }),
    text('place', t('Yer', 'Place', 'Место')),
    text('organizer', t('Təşkilatçı', 'Organizer', 'Организатор')),
    textarea('text', t('Mətn', 'Text', 'Текст')),
    { name: 'newsSlug', type: 'text', label: t('Xəbər (slug)', 'News item (slug)', 'Новость (slug)'), admin: { position: 'sidebar' } },
    slugField('#'),
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['place', 'organizer', 'text'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Faq: CollectionConfig = {
  slug: 'faq',
  labels: { singular: t('Sual', 'Question', 'Вопрос'), plural: t('Suallar', 'Questions', 'Вопросы') },
  admin: { listSearchableFields: ['q', 'a'], group: content, useAsTitle: 'q', defaultColumns: ['q', 'a', 'order'], preview: previewAt('/qosul'), description: t('"Bizə qoşulun" səhifəsindəki suallar.', 'Questions on the "Get involved" page.', 'Вопросы на странице «Присоединиться».') },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('q'),
    text('q', t('Sual', 'Question', 'Вопрос')),
    textarea('a', t('Cavab', 'Answer', 'Ответ')),
    orderField,
    sourcesField,
  ], [{ label: t('Cavab', 'Answer', 'Ответ'), fields: ['a'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

/** Sign language course groups for hearing people (lessons page /dersler, home page card, İşarət dili page, registration form) */
export const Courses: CollectionConfig = {
  slug: 'courses',
  labels: { singular: t('Kurs qrupu', 'Course group', 'Группа курса'), plural: t('Kurslar', 'Courses', 'Курсы') },
  admin: {
    listSearchableFields: ['title', 'place'],
    group: content,
    useAsTitle: 'title',
    defaultColumns: ['title', 'start', 'deadline', 'seatsLeft', 'price'],
    preview: previewAt('/dersler#qruplar'),
    description: t(
      'Açıq qruplar Dərslər səhifəsində, ana səhifədə və İşarət dili səhifəsində görünür. Qeydiyyatın son günü keçəndə və ya yer qalmayanda qrup özü bağlanır.',
      'Open groups show on the Courses page, the home page and the Sign language page. A group closes by itself after its registration deadline or when no places are left.',
      'Открытые группы показываются на странице «Курсы», на главной и на странице «Жестовый язык». Группа закрывается сама после последнего дня записи или когда мест не осталось.',
    ),
  },
  access,
  defaultSort: 'start',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название'), { description: t('Məsələn: "İşarət dili: başlanğıc qrup".', 'For example "Sign language: beginners".', 'Например: «Жестовый язык: начальная группа».') }),
    dayField('start', t('Başlayır', 'Starts', 'Начало'), { sidebar: true }),
    dayField('deadline', t('Qeydiyyatın son günü', 'Registration deadline', 'Последний день записи'), { sidebar: true }),
    {
      name: 'seatsTotal',
      type: 'number',
      required: true,
      min: 1,
      label: t('Yer sayı', 'Places', 'Мест всего'),
      admin: { position: 'sidebar' },
    },
    {
      name: 'seatsLeft',
      type: 'number',
      required: true,
      min: 0,
      label: t('Qalan yer', 'Places left', 'Осталось мест'),
      admin: { position: 'sidebar', description: t('Qeydiyyat qəbul etdikcə azaldın; 0 olanda qrup bağlanır.', 'Lower it as you accept registrations; at 0 the group closes.', 'Уменьшайте по мере записи; при 0 группа закрывается.') },
    },
    {
      name: 'level',
      type: 'select',
      required: true,
      defaultValue: 'beginner',
      label: t('Səviyyə', 'Level', 'Уровень'),
      options: [
        { value: 'beginner', label: t('Başlanğıc', 'Beginner', 'Начальный') },
        { value: 'intermediate', label: t('Orta', 'Intermediate', 'Средний') },
        { value: 'advanced', label: t('İrəli', 'Advanced', 'Продвинутый') },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'format',
      type: 'select',
      required: true,
      defaultValue: 'in-person',
      label: t('Format', 'Format', 'Формат'),
      options: [
        { value: 'in-person', label: t('Əyani', 'In person', 'Очно') },
        { value: 'online', label: t('Onlayn', 'Online', 'Онлайн') },
      ],
      admin: { position: 'sidebar' },
    },
    text('price', t('Qiymət', 'Price', 'Цена'), { description: t('Məsələn: "120 AZN / ay".', 'For example "120 AZN / month".', 'Например: «120 AZN / месяц».') }),
    text('place', t('Yer', 'Place', 'Место'), { description: t('Məsələn: "Bakı, Birliyin ofisi" və ya "Onlayn, Zoom".', 'For example "Baku, the Association’s office" or "Online, Zoom".', 'Например: «Баку, офис объединения» или «Онлайн, Zoom».') }),
    text('schedule', t('Dərs günləri', 'Class days', 'Дни занятий'), { description: t('Məsələn: "Çərşənbə və şənbə, 19:00–20:30".', 'For example "Wednesday and Saturday, 7–8:30 pm".', 'Например: «Среда и суббота, 19:00–20:30».') }),
    text('duration', t('Müddət', 'Duration', 'Длительность'), { description: t('Məsələn: "8 həftə, 16 dərs".', 'For example "8 weeks, 16 classes".', 'Например: «8 недель, 16 занятий».') }),
    textarea('summary', t('Qısa təsvir', 'Summary', 'Кратко'), { description: t('Kimlər üçündür və nədən başlayır.', 'Who it is for and where it starts.', 'Для кого и с чего начинается.') }),
    {
      ...lines('learn', t('Nə öyrənəcəksiniz', 'What you will learn', 'Чему вы научитесь'), t('Mövzu', 'Topic', 'Тема')),
      admin: { description: t('"Kursun sonunda bacaracaqsınız" bölməsində və qrupun kartında görünür. 3 mövzu ən yaxşı görünür.', 'Shown in "By the end of the course" and on the group card. Three topics look best.', 'Показывается в блоке «К концу курса» и в карточке группы. Лучше всего три темы.') },
    } as Field,
    {
      name: 'whatsapp',
      type: 'text',
      label: t('WhatsApp nömrəsi', 'WhatsApp number', 'Номер WhatsApp'),
      admin: { description: t('Yalnız rəqəmlər, ölkə kodu ilə: 994501234567. Boş qalsa, saytın WhatsApp nömrəsi işlədilir.', 'Digits only, with the country code: 994501234567. Empty: the site’s WhatsApp number.', 'Только цифры с кодом страны: 994501234567. Пусто: номер WhatsApp сайта.') },
      validate: (v: unknown) => (!v || /^\d{10,15}$/.test(String(v)) ? true : t('Yalnız rəqəmlər, 10–15 rəqəm', 'Digits only, 10–15', 'Только цифры, 10–15').az),
    },
    slugField('/dersler#'),
  ], [
    { label: t('Əsas', 'Main', 'Основное'), fields: ['price', 'place', 'schedule', 'duration', 'whatsapp'] },
    { label: t('Mətn', 'Text', 'Текст'), fields: ['summary', 'learn'] },
  ]),
  hooks,
};
