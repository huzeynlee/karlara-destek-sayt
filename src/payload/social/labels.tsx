import { CircleCheck, CircleDashed, CirclePlay, Clapperboard, GalleryHorizontalEnd, Image as ImageIcon, Lightbulb, PencilLine, Send, type LucideIcon } from 'lucide-react';
import type { Lang, Text, Tone } from '../calendar/types.ts';
import type { Format, Pillar } from './types.ts';
import type { Status } from './calendar.ts';

/**
 * Words, icons and dates shared by the social media page (SocialView, Planner…) and the dashboard's reminder.
 * Month and weekday names are written out: Chrome has no Azerbaijani dates and prints "M03 20, Sat".
 */
type Named = { name: Text; icon: LucideIcon };

/** In the order a post goes through */
export const statusOrder: Status[] = ['idea', 'making', 'ready', 'posted'];
export const statuses: Record<Status | 'none', Named> = {
  none: { name: { az: 'yoxdur', en: 'none yet', ru: 'ещё нет' }, icon: CircleDashed },
  idea: { name: { az: 'İdeya', en: 'Idea', ru: 'Идея' }, icon: Lightbulb },
  making: { name: { az: 'Hazırlanır', en: 'In progress', ru: 'Готовится' }, icon: PencilLine },
  ready: { name: { az: 'Hazırdır', en: 'Ready', ru: 'Готово' }, icon: CircleCheck },
  posted: { name: { az: 'Paylaşılıb', en: 'Posted', ru: 'Опубликовано' }, icon: Send },
};

export const formats: Record<Format, Named> = {
  post: { name: { az: 'Post', en: 'Post', ru: 'Пост' }, icon: ImageIcon },
  carousel: { name: { az: 'Karusel', en: 'Carousel', ru: 'Карусель' }, icon: GalleryHorizontalEnd },
  reel: { name: { az: 'Reels', en: 'Reel', ru: 'Reels' }, icon: Clapperboard },
  story: { name: { az: 'Story', en: 'Story', ru: 'Сторис' }, icon: CirclePlay },
};

export const pillars: Record<Pillar, Text> = {
  'isare-dili': { az: 'İşarət dili', en: 'Sign language', ru: 'Жестовый язык' },
  maarif: { az: 'Maarifləndirmə', en: 'Awareness', ru: 'Просвещение' },
  insan: { az: 'İnsan hekayəsi', en: 'People', ru: 'Истории людей' },
  is: { az: 'Birliyin işi', en: 'Our work', ru: 'Наша работа' },
  terefdas: { az: 'Tərəfdaşlar', en: 'Partners', ru: 'Партнёры' },
  'ozel-gun': { az: 'Özəl gün', en: 'Special day', ru: 'Особый день' },
  icma: { az: 'İcma', en: 'Community', ru: 'Сообщество' },
};

const names = {
  az: {
    months: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'],
    inDate: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
    short: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyn', 'İyl', 'Avq', 'Sen', 'Okt', 'Noy', 'Dek'],
    days: ['bazar ertəsi', 'çərşənbə axşamı', 'çərşənbə', 'cümə axşamı', 'cümə', 'şənbə', 'bazar'],
    dayShort: ['B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.', 'B.'],
  },
  en: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    inDate: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    dayShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  ru: {
    months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    inDate: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    short: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
    days: ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'],
    dayShort: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  },
} satisfies Record<Lang, Record<string, string[]>>;

export const monthNames = (lang: Lang) => names[lang].months;
export const monthShort = (lang: Lang) => names[lang].short;
export const weekdayShort = (lang: Lang) => names[lang].dayShort;
export const weekdays = (lang: Lang) => names[lang].days;
/** 0 = Monday … 6 = Sunday */
export const weekdayOf = (day: string) => (new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7;

const parts = (day: string) => ({ m: Number(day.slice(5, 7)) - 1, d: Number(day.slice(8, 10)) });
/** "20 mart", or "20–24 mart" and "30 mart – 2 aprel" for several days */
export function dateText(lang: Lang, start: string, end = start) {
  const a = parts(start);
  const b = parts(end);
  const month = names[lang].inDate;
  if (start === end) return `${a.d} ${month[a.m]}`;
  return a.m === b.m ? `${a.d}–${b.d} ${month[a.m]}` : `${a.d} ${month[a.m]} – ${b.d} ${month[b.m]}`;
}

/** Russian plural: 1 день, 2 дня, 5 дней */
export const plural = (n: number, one: string, few: string, many: string) => (n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many);

/** "5 gün qalıb"; `running` is a day that began earlier and is not over yet */
export function countdown(lang: Lang, left: number, running = false) {
  if (running) return { az: 'Davam edir', en: 'On now', ru: 'Идёт сейчас' }[lang];
  if (left === 0) return { az: 'Bu gün', en: 'Today', ru: 'Сегодня' }[lang];
  if (left === 1) return { az: 'Sabah', en: 'Tomorrow', ru: 'Завтра' }[lang];
  return { az: `${left} gün qalıb`, en: `${left} days to go`, ru: `${plural(left, 'Остался', 'Осталось', 'Осталось')} ${left} ${plural(left, 'день', 'дня', 'дней')}` }[lang];
}

/**
 * "Novruz bayramı" → "Novruz bayramına". Names of days nearly always end in a possessive ("bayramı", "günü",
 * "həftəsi"), which takes n before the ending. Null when the last word gives no vowel to follow ("BMT", "2027").
 */
export function dative(name: string) {
  const word = name.match(/\p{L}+$/u)?.[0].toLocaleLowerCase('az');
  const vowel = word?.match(/[aıoueəiöü]/g)?.pop();
  if (!word || !vowel) return null;
  const a = 'aıou'.includes(vowel) ? 'a' : 'ə';
  const last = word.at(-1)!;
  if ('ıiuü'.includes(last)) return `${name}n${a}`;
  return 'aəeoö'.includes(last) ? `${name}y${a}` : `${name}${a}`;
}

/**
 * "Novruz bayramına 12 gün qalıb"; English and Russian keep the name as it is, and so do the Association's own days:
 * a name typed in the panel can be any word ("Gəzinti" would turn into "Gəzintinə").
 */
export function reminder(lang: Lang, name: string, left: number, running: boolean, own = false) {
  const to = lang === 'az' && left > 1 && !running && !own ? dative(name) : null;
  return to ? `${to} ${countdown('az', left)}` : `${name}: ${countdown(lang, left, running).toLowerCase()}`;
}

/** Failed calls, the same words everywhere on the page: signed out, deleted or changed meanwhile, open in a colleague's form, anything else */
export const problems = {
  az: { signedOut: 'Giriş vaxtı bitib. Səhifəni yeniləyib yenidən daxil olun.', gone: 'Bu artıq dəyişib və ya silinib. Səhifəni yeniləyin.', locked: 'Bunu indi həmkarınız redaktə edir. Bir az sonra yenidən cəhd edin.', failed: 'Alınmadı. İnterneti yoxlayıb yenidən cəhd edin.' },
  en: { signedOut: 'You have been signed out. Reload the page and sign in again.', gone: 'This has been changed or deleted meanwhile. Reload the page.', locked: 'A colleague is editing this now. Try again a little later.', failed: 'That did not work. Check your connection and try again.' },
  ru: { signedOut: 'Сеанс истёк. Обновите страницу и войдите снова.', gone: 'Это уже изменили или удалили. Обновите страницу.', locked: 'Это сейчас редактирует коллега. Попробуйте чуть позже.', failed: 'Не получилось. Проверьте интернет и попробуйте ещё раз.' },
} satisfies Record<Lang, Record<string, string>>;
/** What to say about a failed answer of the API */
export const problem = (lang: Lang, status: number) => problems[lang][status === 401 || status === 403 ? 'signedOut' : status === 400 || status === 404 ? 'gone' : status === 423 ? 'locked' : 'failed'];

/** A special day on the plan: the month calendar and the cards tied to it */
export type Mark = { key: string; name: string; tone: Tone; start: string; end: string };
/** A post as the browser needs it: day and time already in Baku time */
export type Card = { id: string | number; title: string; caption: string; hashtags: string; day: string; time: string; format: Format; status: Status; pillar: Pillar | ''; occasion: string };
