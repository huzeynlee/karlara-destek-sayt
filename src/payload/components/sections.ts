/**
 * The admin panel's sections, shared by the sidebar (NavLinks) and the dashboard (Welcome):
 * one icon, name and one-line description per section, in the panel's three languages.
 */
import {
  Building2,
  CalendarDays,
  CalendarHeart,
  GraduationCap,
  FolderKanban,
  HandHeart,
  Handshake,
  History,
  Images,
  Inbox,
  Megaphone,
  MessageCircleQuestion,
  MonitorSmartphone,
  Newspaper,
  Type,
  UserCog,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type Lang = 'az' | 'en' | 'ru';
type Text = Record<Lang, string>;

export type Section = {
  key: string;
  /** Path inside the admin panel; components put the panel's own address in front (config.routes.admin) */
  href: string;
  /** Collection to count and to offer "+ New" for; absent for the site information global */
  collection?: 'news' | 'projects' | 'activities' | 'courses' | 'events' | 'partners' | 'platforms' | 'faq' | 'media' | 'team' | 'history' | 'texts' | 'submissions' | 'users' | 'social-posts';
  icon: LucideIcon;
  name: Text;
  hint: Text;
  /** No "+ New" button (submissions come from the site's forms) */
  noCreate?: boolean;
  /** Where its documents live, when href is a page of its own: "+ New" and the search results go there */
  docs?: string;
  adminOnly?: boolean;
};

export type Group = { key: string; name: Text; sections: Section[] };

export const groups: Group[] = [
  {
    key: 'content',
    name: { az: 'Məzmun', en: 'Content', ru: 'Контент' },
    sections: [
      { key: 'news', href: '/collections/news', collection: 'news', icon: Newspaper, name: { az: 'Xəbərlər', en: 'News', ru: 'Новости' }, hint: { az: 'Xəbər səhifəsi və ana səhifədəki son xəbərlər', en: 'The news page and the latest news on the home page', ru: 'Новости и последние новости на главной' } },
      { key: 'projects', href: '/collections/projects', collection: 'projects', icon: FolderKanban, name: { az: 'Layihələr', en: 'Projects', ru: 'Проекты' }, hint: { az: 'Doğma Jest Dili, festival: mətn, rəqəmlər, yol xəritəsi', en: 'Doğma Jest Dili, the festival: text, facts, roadmap', ru: 'Doğma Jest Dili, фестиваль: текст, факты' } },
      { key: 'activities', href: '/collections/activities', collection: 'activities', icon: HandHeart, name: { az: 'Fəaliyyətlər', en: 'Activities', ru: 'Направления' }, hint: { az: 'İşarət dili, təlim, sosial layihələr, maarifləndirmə', en: 'Sign language, training, social projects, awareness', ru: 'Жестовый язык, обучение, проекты' } },
      { key: 'courses', href: '/collections/courses', collection: 'courses', icon: GraduationCap, name: { az: 'Kurslar', en: 'Courses', ru: 'Курсы' }, hint: { az: 'İşarət dili kurslarının qrupları: tarix, qiymət, yer sayı', en: 'Sign language course groups: dates, price, places', ru: 'Группы курсов: даты, цена, места' } },
      { key: 'events', href: '/collections/events', collection: 'events', icon: CalendarDays, name: { az: 'Tədbirlər', en: 'Events', ru: 'События' }, hint: { az: 'Gələcək tədbirlər ana səhifədə görünür', en: 'Upcoming events show on the home page', ru: 'Предстоящие события на главной' } },
      { key: 'partners', href: '/collections/partners', collection: 'partners', icon: Handshake, name: { az: 'Tərəfdaşlar', en: 'Partners', ru: 'Партнёры' }, hint: { az: 'Sponsorlar və tərəfdaş təşkilatlar', en: 'Sponsors and partner organisations', ru: 'Спонсоры и партнёры' } },
      { key: 'platforms', href: '/collections/platforms', collection: 'platforms', icon: MonitorSmartphone, name: { az: 'Platformalar', en: 'Platforms', ru: 'Платформы' }, hint: { az: 'Jestdili.az, Chevir, JestPlus blokları', en: 'The Jestdili.az, Chevir and JestPlus blocks', ru: 'Блоки Jestdili.az, Chevir, JestPlus' } },
      { key: 'faq', href: '/collections/faq', collection: 'faq', icon: MessageCircleQuestion, name: { az: 'Suallar', en: 'Questions', ru: 'Вопросы' }, hint: { az: '"Bizə qoşulun" səhifəsindəki suallar', en: 'Questions on the "Get involved" page', ru: 'Вопросы на странице «Присоединиться»' } },
      { key: 'media', href: '/collections/media', collection: 'media', icon: Images, name: { az: 'Şəkillər', en: 'Images', ru: 'Изображения' }, hint: { az: 'Bütün şəkillər və onların təsviri', en: 'Every image and its description', ru: 'Все изображения и описания' } },
    ],
  },
  {
    key: 'association',
    name: { az: 'Birlik', en: 'Association', ru: 'Объединение' },
    sections: [
      { key: 'site', href: '/globals/site', icon: Building2, name: { az: 'Sayt məlumatları', en: 'Site information', ru: 'Данные сайта' }, hint: { az: 'Ad, missiya, əlaqə, ünvan, səhifə şəkilləri', en: 'Name, mission, contacts, address, page photos', ru: 'Название, миссия, контакты, фото' } },
      { key: 'team', href: '/collections/team', collection: 'team', icon: Users, name: { az: 'İdarə heyəti', en: 'Board', ru: 'Правление' }, hint: { az: 'Haqqımızda səhifəsindəki idarə heyəti', en: 'The board on the About page', ru: 'Правление на странице «О нас»' } },
      { key: 'texts', href: '/collections/texts', collection: 'texts', icon: Type, noCreate: true, name: { az: 'Sayt yazıları', en: 'Site texts', ru: 'Тексты сайта' }, hint: { az: 'Menyu, düymələr, başlıqlar, forma mətnləri', en: 'Menus, buttons, headings, form texts', ru: 'Меню, кнопки, заголовки, формы' } },
      { key: 'history', href: '/collections/history', collection: 'history', icon: History, name: { az: 'Tarixçə', en: 'History', ru: 'История' }, hint: { az: '"Yolumuzdan anlar" addımları', en: 'The steps of the timeline', ru: 'Шаги хронологии' } },
    ],
  },
  {
    key: 'social',
    name: { az: 'Sosial media', en: 'Social media', ru: 'Соцсети' },
    sections: [
      { key: 'social', href: '/sosial-media', docs: '/collections/social-posts', collection: 'social-posts', icon: Megaphone, name: { az: 'Post planı', en: 'Post plan', ru: 'План постов' }, hint: { az: 'Aylıq post və story ideyaları, özəl günlərin xatırlatması', en: 'Posts and stories by month, reminders of special days', ru: 'Посты и сторис по месяцам, напоминания о датах' } },
      { key: 'calendar', href: '/globals/calendar', icon: CalendarHeart, name: { az: 'Təqvim', en: 'Calendar', ru: 'Календарь' }, hint: { az: 'Dini bayramların dəqiq tarixi və Birliyin öz günləri', en: 'Exact dates of religious holidays, and your own days', ru: 'Точные даты религиозных праздников и свои дни' } },
    ],
  },
  {
    key: 'inbox',
    name: { az: 'Müraciətlər', en: 'Submissions', ru: 'Заявки' },
    sections: [
      { key: 'submissions', href: '/collections/submissions', collection: 'submissions', icon: Inbox, noCreate: true, name: { az: 'Müraciətlər', en: 'Submissions', ru: 'Заявки' }, hint: { az: 'Saytdakı formalardan gələn mesajlar', en: 'Messages from the site’s forms', ru: 'Сообщения из форм сайта' } },
    ],
  },
  {
    key: 'system',
    name: { az: 'Sistem', en: 'System', ru: 'Система' },
    sections: [
      { key: 'users', href: '/collections/users', collection: 'users', icon: UserCog, name: { az: 'İstifadəçilər', en: 'Users', ru: 'Пользователи' }, hint: { az: 'Panelə kim daxil ola bilər', en: 'Who can sign in to the panel', ru: 'Кто может входить в панель' } },
    ],
  },
];

export const ui = {
  home: { az: 'Ana səhifə', en: 'Dashboard', ru: 'Главная' },
  site: { az: 'Saytı aç', en: 'Open the site', ru: 'Открыть сайт' },
  create: { az: 'Yeni', en: 'New', ru: 'Новый' },
} satisfies Record<string, Text>;

export const langOf = (code: string | undefined): Lang => (code === 'en' || code === 'ru' ? code : 'az');
