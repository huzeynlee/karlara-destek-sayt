import type { ServerProps } from 'payload';
import { ExternalLink, ImagePlus, Inbox, Languages, Plus, Newspaper } from 'lucide-react';
import { groups, langOf, ui } from './sections';
import { GlobalSearch } from './GlobalSearch';
import { NightNote } from './NightNote';
import { DayGreeting } from './DayGreeting';
import { Overview } from './Overview';
import { LogoWave } from './LogoWave';
import { Milestone } from './Milestone';
import { NewYearGreeting } from './NewYear';
import { Season } from '../season/Season';
import { UpcomingDays } from '../social/UpcomingDays';
import { readCalendar } from '../social/calendar.ts';

/**
 * The admin dashboard (payload.config admin.components.beforeDashboard; Payload's own list of cards is
 * hidden in custom.scss): a greeting, quick actions, and every section as a tile with its icon, what it
 * controls on the site, how many items it holds and a "+ New" button. Labels follow the panel's language.
 */
const text = {
  az: {
    hello: 'Xoş gəlmisiniz',
    lead: 'Saytın bütün məzmununu buradan idarə edirsiniz. Dəyişikliklər yadda saxlanan kimi saytda görünür.',
    newNews: 'Yeni xəbər',
    newImage: 'Şəkil yüklə',
    inbox: 'Müraciətlər',
    unread: (n: number) => (n ? `${n} yeni` : 'yeni yoxdur'),
    translate: 'Tərcümə: xəbəri açın, yuxarıda "Dil" menyusundan English və ya Русский seçin, sahələri doldurun və saxlayın.',
    count: (n: number) => `${n} ədəd`,
    seed: 'Başlanğıc məzmunu köçür',
    seedHint: 'Baza boşdur: saytın indiki məzmununu bura köçürün',
    // Tip of the day: one of the panel's features, a different one each day
    tipTitle: 'Günün ipucu:',
    tips: [
      'klaviaturada "/" düyməsi yuxarıdakı axtarışı açır.',
      '"Saytda bax" xəbəri dərc etməzdən əvvəl saytda necə görünəcəyini göstərir.',
      '"Dərc vaxtı" seçsəniz, xəbər o vaxt saytda özü görünəcək.',
      '"Versiyalar" tabında istənilən köhnə saxlanışa bir kliklə qayıda bilərsiniz.',
      'şəkildə "Kəsim nöqtəsi"nə basıb üzü seçin: sayt şəkli kəsəndə üz görünən qalır.',
      'müraciətlər siyahısında "Yeni" düyməsinə basmaq onu "Baxılıb" edir.',
      'yuxarıdakı ay düyməsi paneli qaranlıq rejimə keçirir.',
    ],
  },
  en: {
    hello: 'Welcome',
    lead: 'This is where all of the site’s content is managed. Changes show on the site as soon as they are saved.',
    newNews: 'New news item',
    newImage: 'Upload an image',
    inbox: 'Submissions',
    unread: (n: number) => (n ? `${n} new` : 'nothing new'),
    translate: 'Translating: open an item, pick English or Русский in the "Locale" menu above, fill in the fields and save.',
    count: (n: number) => `${n} item${n === 1 ? '' : 's'}`,
    seed: 'Copy the starting content',
    seedHint: 'The database is empty: copy the site’s current content here',
    tipTitle: 'Tip of the day:',
    tips: [
      'the "/" key opens the search above.',
      '"View on site" shows how an item will look before you publish it.',
      'set "Publish at" and the news item appears on the site by itself at that time.',
      'in the "Versions" tab you can go back to any earlier save in one click.',
      'click the face in an image\'s "Crop focus": it stays in view when the site crops the photo.',
      'in the submissions list, clicking "New" marks a message as handled.',
      'the moon button at the top switches the panel to dark mode.',
    ],
  },
  ru: {
    hello: 'Добро пожаловать',
    lead: 'Здесь управляется всё содержимое сайта. Изменения появляются на сайте сразу после сохранения.',
    newNews: 'Новая новость',
    newImage: 'Загрузить фото',
    inbox: 'Заявки',
    unread: (n: number) => (n ? `${n} новых` : 'новых нет'),
    translate: 'Перевод: откройте запись, выберите English или Русский в меню «Локаль» вверху, заполните поля и сохраните.',
    count: (n: number) => `${n} шт.`,
    seed: 'Перенести исходное содержимое',
    seedHint: 'База пуста: перенесите сюда текущее содержимое сайта',
    tipTitle: 'Совет дня:',
    tips: [
      'клавиша «/» открывает поиск вверху.',
      '«Открыть на сайте» показывает, как новость будет выглядеть до публикации.',
      'укажите «Время публикации», и новость сама появится на сайте в это время.',
      'во вкладке «Версии» можно одним нажатием вернуться к любому прежнему сохранению.',
      'нажмите на лицо в «Точке кадрирования» фото: при обрезке на сайте оно останется видно.',
      'в списке заявок нажатие «Новое» отмечает заявку как обработанную.',
      'кнопка с луной вверху включает тёмную тему панели.',
    ],
  },
};

export async function Welcome({ payload, i18n, user }: ServerProps) {
  const lang = langOf(i18n?.language);
  const t = text[lang];
  const isAdmin = (user as { role?: string } | null)?.role === 'admin';
  const name = (user as { name?: string } | null)?.name;
  const admin = payload.config.routes.admin;

  const visible = groups.map((g) => ({ ...g, sections: g.sections.filter((s) => !s.adminOnly || isAdmin) })).filter((g) => g.sections.length);
  const counts = Object.fromEntries(
    await Promise.all(
      visible
        .flatMap((g) => g.sections)
        .filter((s) => s.collection)
        .map(async (s) => [s.key, (await payload.count({ collection: s.collection!, overrideAccess: true })).totalDocs] as const),
    ),
  ) as Record<string, number>;
  const unread = (await payload.count({ collection: 'submissions', overrideAccess: true, where: { handled: { not_equals: true } } })).totalDocs;

  const { fixes } = await readCalendar(payload);

  return (
    <section className="kd-welcome">
      <div className="kd-welcome__intro">
        <DayGreeting lang={lang} />
        <h1>
          {t.hello}
          {name ? `, ${name}` : ''}
        </h1>
        <p>{t.lead}</p>
        <NightNote lang={lang} />
        {/* Holidays and special days dress the card (payload/season); the New Year has its own look */}
        <Season lang={lang} fixes={fixes} />
        <NewYearGreeting lang={lang} />
        <div className="kd-welcome__actions">
          <a className="kd-action kd-action--primary" href={`${admin}/collections/news/create`}>
            <Newspaper size={18} aria-hidden /> {t.newNews}
          </a>
          <a className="kd-action" href={`${admin}/collections/media/create`}>
            <ImagePlus size={18} aria-hidden /> {t.newImage}
          </a>
          <a className="kd-action" href={`${admin}/collections/submissions`} data-alert={unread ? '' : undefined}>
            <Inbox size={18} aria-hidden /> {t.inbox}: {t.unread(unread)}
          </a>
          <a className="kd-action" href="/" target="_blank" rel="noreferrer">
            <ExternalLink size={18} aria-hidden /> {ui.site[lang]}
          </a>
        </div>
      </div>

      <Milestone lang={lang} counts={{ news: counts.news ?? 0, media: counts.media ?? 0, submissions: counts.submissions ?? 0 }} />
      <LogoWave lang={lang} />

      <GlobalSearch lang={lang} isAdmin={isAdmin} />

      <UpcomingDays payload={payload} lang={lang} admin={admin} />

      {isAdmin && counts.news === 0 && (
        <a className="kd-welcome__notice" href="/api/seed">
          <strong>{t.seed}</strong> · {t.seedHint}
        </a>
      )}

      <p className="kd-welcome__tip">
        <Languages size={18} aria-hidden /> {t.translate}
      </p>

      <p className="kd-day-tip">
        <span aria-hidden>💡</span>
        <span>
          <strong>{t.tipTitle}</strong> {t.tips[Math.floor(Date.now() / 864e5) % t.tips.length]}
        </span>
      </p>

      <Overview payload={payload} lang={lang} admin={admin} />

      {visible.map((g) => (
        <div key={g.key} className="kd-tiles-group">
          <h2>{g.name[lang]}</h2>
          <div className="kd-tiles-grid">
            {g.sections.map((s) => (
              <div key={s.key} className="kd-tile-card" data-section={s.key}>
                <a className="kd-tile-card__main" href={admin + s.href}>
                  <span className="kd-tile-card__icon" aria-hidden>
                    <s.icon size={22} />
                  </span>
                  <span className="kd-tile-card__text">
                    <strong>{s.name[lang]}</strong>
                    <small>{s.hint[lang]}</small>
                    {s.collection && <em>{t.count(counts[s.key] ?? 0)}</em>}
                  </span>
                </a>
                {s.collection && !s.noCreate && (
                  <a className="kd-tile-card__new" href={`${admin}${s.docs ?? s.href}/create`} aria-label={`${ui.create[lang]}: ${s.name[lang]}`}>
                    <Plus size={16} aria-hidden /> {ui.create[lang]}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
