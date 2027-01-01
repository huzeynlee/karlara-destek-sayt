import type { Occurrence, Rule, SpecialDay } from './types.ts';

/**
 * The special days of the year, in the order they come in 2027: Azerbaijan's holidays and days of remembrance,
 * the days of the deaf community, and the international days useful to the Association. Read by the dashboard's
 * looks (payload/season) and the social media plan (payload/social).
 *
 * Facts, names and dates were checked against the sources listed with each day (January 2027). Change a fact only
 * with a source. Azerbaijani names of esitme, elcatanliq, genc-bacariqlari and kar-valideynler are translations: no
 * established name was found. Russian names keep the month in lower case, except where the date itself is the name
 * (8 Марта, 9 Мая).
 *
 * Every January: compare Ramazan and Qurban with the Cabinet of Ministers' decision (announced in December).
 * Corrections for one year can also be entered in the panel (globals/Calendar).
 */
export const days: SpecialDay[] = [
  {
    key: 'yanvar20',
    rule: { kind: 'fixed', month: 1, day: 20 },
    tone: 'solemn',
    name: { az: '20 Yanvar – Ümumxalq Hüzn Günü', en: '20 January – National Day of Mourning', ru: '20 января – День всенародной скорби' },
    greeting: {
      az: '20 Yanvar şəhidlərini ehtiramla anırıq.',
      en: 'We remember the martyrs of 20 January with deep respect.',
      ru: 'Чтим память шехидов 20 Января.',
    },
    about: {
      az: '1990-cı il yanvarın 19-dan 20-nə keçən gecə sovet qoşunlarının Bakıya yeridilməsi ilə bağlı olan bu gün Azərbaycanın müstəqilliyi və ərazi bütövlüyü uğrunda həlak olmuş şəhidlərin xatirəsinə həsr olunub.',
      en: 'The day recalls the night of 19 to 20 January 1990, when Soviet troops were sent into Baku, and is dedicated to the martyrs who died for the independence and territorial integrity of Azerbaijan.',
      ru: 'День связан с вводом советских войск в Баку в ночь с 19 на 20 января 1990 года и посвящён памяти шехидов, погибших за независимость и территориальную целостность Азербайджана.',
    },
    dayOff: true,
    themed: true,
    sources: ['https://e-qanun.az/framework/46943', 'https://www.preslib.az/en/historical/page/hlafsex', 'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961'],
  },
  {
    key: 'tehsil',
    rule: { kind: 'fixed', month: 1, day: 24 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Təhsil Günü', en: 'International Day of Education', ru: 'Международный день образования' },
    greeting: {
      az: 'Bu gün Beynəlxalq Təhsil Günüdür. Keyfiyyətli təhsil hər kəsin haqqıdır.',
      en: 'Today is the International Day of Education. A good education is everyone’s right.',
      ru: 'Сегодня Международный день образования. Качественное образование – право каждого.',
    },
    about: {
      az: 'BMT Baş Assambleyası 3 dekabr 2018-ci ildə 73/25 saylı qətnamə ilə 24 yanvarı Beynəlxalq Təhsil Günü elan edib və gün ilk dəfə 2019-cu ildə qeyd olunub.',
      en: 'The UN General Assembly proclaimed 24 January the International Day of Education in resolution 73/25 of 3 December 2018, and it was first observed in 2019.',
      ru: 'Генеральная Ассамблея ООН провозгласила 24 января Международным днём образования резолюцией 73/25 от 3 декабря 2018 года; впервые его отметили в 2019 году.',
    },
    themed: false,
    sources: [
      'https://www.unesco.org/en/articles/un-general-assembly-proclaims-24-january-international-day-education',
      'https://digitallibrary.un.org/record/1655099',
      'https://azertag.az/xeber/yanvarin_24_u_beynelxalq_tehsil_gunudur-1983389',
    ],
  },
  {
    key: 'ana-dili',
    rule: { kind: 'fixed', month: 2, day: 21 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Ana Dili Günü', en: 'International Mother Language Day', ru: 'Международный день родного языка' },
    greeting: {
      az: 'Bu gün Beynəlxalq Ana Dili Günüdür. İşarət dili də ana dilidir.',
      en: 'Today is International Mother Language Day. A sign language is a mother language too.',
      ru: 'Сегодня Международный день родного языка. Жестовый язык – тоже родной язык.',
    },
    about: {
      az: 'Beynəlxalq Ana Dili Günü Banqladeşin təşəbbüsü ilə 1999-cu ilin noyabrında UNESCO-nun Baş Konfransında elan olunub və 2000-ci ildən hər il 21 fevralda qeyd edilir.',
      en: 'Proclaimed by the General Conference of UNESCO in November 1999 on the initiative of Bangladesh, International Mother Language Day has been observed every 21 February since 2000.',
      ru: 'Международный день родного языка провозглашён Генеральной конференцией ЮНЕСКО в ноябре 1999 года по инициативе Бангладеш и с 2000 года отмечается ежегодно 21 февраля.',
    },
    themed: true,
    sources: [
      'https://www.unesco.org/en/articles/languages-are-not-just-words-theyre-worlds-unesco-bangkok-celebrates-25-years-international-mother',
      'https://azertag.az/xeber/21_fevral___beynelxalq_ana_dili_gunudur-3428499',
      'https://report.az/elm-ve-tehsil-xeberleri/bu-gun-beynelxalq-ana-dili-gunudur222',
    ],
  },
  {
    key: 'su-cersenbe',
    rule: { kind: 'novruzTuesday', before: 4 },
    tone: 'festive',
    name: { az: 'Su çərşənbəsi', en: 'Water Tuesday (Su Chershenbesi)', ru: 'Су чершенбеси (вторник Воды)' },
    greeting: {
      az: 'Su çərşənbəniz mübarək! Evinizdən bərəkət, ürəyinizdən sevinc əskik olmasın.',
      en: 'Happy Water Tuesday! May your home be full of plenty and your heart full of joy.',
      ru: 'Поздравляем с Су чершенбеси! Пусть в доме будет достаток, а на душе – радость.',
    },
    about: {
      az: 'Novruzdan əvvəlki dörd çərşənbənin birincisidir və çərşənbə axşamı günü qeyd olunur; xalq inanclarına görə, həmin gün su dirilir və təzələnir.',
      en: 'The first of the four festive Tuesdays before Novruz; in folk belief, water comes to life and is renewed on this day.',
      ru: 'Первый из четырёх праздничных вторников перед Новрузом; по народным поверьям, в этот день вода оживает и обновляется.',
    },
    themed: true,
    sources: ['https://report.az/daxili-siyaset/sabah-novruzun-ilk-cersenbesidir', 'https://www.azernews.az/culture/254833.html', 'https://nizamimuseum.az/en/news/1511', 'https://baku-ih.gov.az/en/news/41.html'],
  },
  {
    key: 'xocali',
    rule: { kind: 'fixed', month: 2, day: 26 },
    tone: 'solemn',
    name: { az: 'Xocalı Soyqırımı Günü', en: 'Khojaly Genocide Day', ru: 'День Ходжалинского геноцида' },
    greeting: {
      az: 'Xocalı soyqırımının qurbanlarını ehtiramla anırıq.',
      en: 'We remember the victims of the Khojaly genocide with deep respect.',
      ru: 'Чтим память жертв Ходжалинского геноцида.',
    },
    about: {
      az: '1992-ci il fevralın 25-dən 26-na keçən gecə başlayan hücum zamanı Xocalıda və şəhəri tərk edərkən qətlə yetirilmiş dinc sakinlərin anım günüdür; Milli Məclis bu gün haqqında 1994-cü ildə qərar qəbul edib.',
      en: 'Day of remembrance for the civilians killed in Khojaly and while fleeing the town during the attack that began on the night of 25 to 26 February 1992; the Milli Majlis adopted a resolution on the day in 1994.',
      ru: 'День памяти мирных жителей, убитых в Ходжалы и при попытке покинуть город во время нападения, начавшегося в ночь с 25 на 26 февраля 1992 года; Милли Меджлис принял постановление об этом дне в 1994 году.',
    },
    themed: true,
    sources: [
      'https://president.az/az/articles/view/55313/print',
      'https://report.az/daxili-siyaset/xocali-soyqirimindan-34-il-otur',
      'https://en.wikipedia.org/wiki/Khojaly_massacre',
      'https://sofia.mfa.gov.az/en/news/xocali-soyqiriminin-34-cu-ildonumu-bolqaristanda-qeyd-edilib',
    ],
  },
  {
    key: 'od-cersenbe',
    rule: { kind: 'novruzTuesday', before: 3 },
    tone: 'festive',
    name: { az: 'Od çərşənbəsi', en: 'Fire Tuesday (Od Chershenbesi)', ru: 'Од чершенбеси (вторник Огня)' },
    greeting: {
      az: 'Od çərşənbəniz mübarək! Ocağınız həmişə isti, süfrəniz bol olsun.',
      en: 'Happy Fire Tuesday! May your hearth always be warm and your table full.',
      ru: 'Поздравляем с Од чершенбеси! Пусть в вашем доме всегда будет тепло, а стол будет щедрым.',
    },
    about: {
      az: 'Novruzdan əvvəlki dörd çərşənbənin ikincisidir, odla bağlıdır və çərşənbə axşamı günü qeyd olunur.',
      en: 'The second of the four festive Tuesdays before Novruz; it is linked with fire.',
      ru: 'Второй из четырёх праздничных вторников перед Новрузом; он связан с огнём.',
    },
    themed: true,
    sources: ['https://report.az/daxili-siyaset/sabah-novruzun-ilk-cersenbesidir', 'https://www.azernews.az/culture/255148.html', 'https://nizamimuseum.az/en/news/1511', 'https://baku-ih.gov.az/en/news/41.html'],
  },
  {
    // About ear care: posts must not show deafness as something to pity or to fix
    key: 'esitme',
    rule: { kind: 'fixed', month: 3, day: 3 },
    tone: 'awareness',
    name: { az: 'Ümumdünya Eşitmə Günü', en: 'World Hearing Day', ru: 'Всемирный день слуха' },
    greeting: {
      az: 'Bu gün Ümumdünya Eşitmə Günüdür. Qulaq sağlamlığına diqqət yetirək, ünsiyyəti hamı üçün əlçatan edək.',
      en: 'Today is World Hearing Day. Let us look after ear health and make communication accessible to everyone.',
      ru: 'Сегодня Всемирный день слуха. Будем заботиться о здоровье ушей и делать общение доступным для всех.',
    },
    about: {
      az: 'Gün 2007-ci ildə Pekin Bəyannaməsi ilə Beynəlxalq Qulaq Sağlamlığı Günü kimi təsis edilib, 2016-cı ildən Ümumdünya Eşitmə Günü adı ilə qeyd olunur və Ümumdünya Səhiyyə Təşkilatının rəhbərliyi ilə keçirilir.',
      en: 'Established by the Beijing Declaration in 2007 as International Ear Care Day, it has been called World Hearing Day since 2016 and is led by the World Health Organization.',
      ru: 'День учреждён Пекинской декларацией в 2007 году как Международный день охраны здоровья уха, с 2016 года называется Всемирным днём слуха и проводится под руководством Всемирной организации здравоохранения.',
    },
    themed: true,
    sources: [
      'https://www.who.int/campaigns/world-hearing-day/world-hearing-day-timeline',
      'https://www.who.int/campaigns/world-hearing-day',
      'https://www.who.int/campaigns/world-hearing-day/2027',
      'https://news.un.org/en/story/2015/03/492422',
    ],
  },
  {
    key: 'qadinlar',
    rule: { kind: 'fixed', month: 3, day: 8 },
    tone: 'festive',
    name: { az: '8 Mart – Qadınlar Günü', en: '8 March – Women’s Day', ru: '8 Марта – Женский день' },
    greeting: {
      az: 'Qadınlar Günü mübarək! Bütün qadınlara sağlamlıq, sevinc və uğur arzulayırıq.',
      en: 'Happy Women’s Day! We wish all women health, joy and success.',
      ru: 'С 8 Марта! Желаем всем женщинам здоровья, радости и успехов.',
    },
    about: {
      az: 'Qadınlar günü Azərbaycanda rəsmi bayramdır və iş günü hesab edilmir; BMT 8 martı Beynəlxalq Qadınlar Günü kimi 1975-ci ildən qeyd edir.',
      en: 'Women’s Day is an official holiday and a day off in Azerbaijan; the UN has marked 8 March as International Women’s Day since 1975.',
      ru: 'Женский день – официальный праздник и нерабочий день в Азербайджане; ООН отмечает 8 марта как Международный женский день с 1975 года.',
    },
    dayOff: true,
    themed: true,
    sources: ['https://e-qanun.az/framework/46943', 'https://www.un.org/en/observances/womens-day/background', 'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961'],
  },
  {
    key: 'yel-cersenbe',
    rule: { kind: 'novruzTuesday', before: 2 },
    tone: 'festive',
    name: { az: 'Yel çərşənbəsi', en: 'Wind Tuesday (Yel Chershenbesi)', ru: 'Йел чершенбеси (вторник Ветра)' },
    greeting: {
      az: 'Yel çərşənbəniz mübarək! Bahar küləyi evinizə xoş xəbərlər gətirsin.',
      en: 'Happy Wind Tuesday! May the spring wind bring good news to your home.',
      ru: 'Поздравляем с Йел чершенбеси! Пусть весенний ветер принесёт в ваш дом добрые вести.',
    },
    about: {
      az: 'Novruzdan əvvəlki dörd çərşənbənin üçüncüsüdür və xalq arasında “Külək oyadan çərşənbə” adı ilə də tanınır.',
      en: 'The third of the four festive Tuesdays before Novruz, also known among the people as the Tuesday that wakes the wind (“Külək oyadan çərşənbə”).',
      ru: 'Третий из четырёх праздничных вторников перед Новрузом; в народе его называют и вторником, пробуждающим ветер («Külək oyadan çərşənbə»).',
    },
    themed: true,
    sources: ['https://www.azernews.az/culture/255498.html', 'https://report.az/daxili-siyaset/sabah-novruzun-ilk-cersenbesidir', 'https://nizamimuseum.az/en/news/1511', 'https://baku-ih.gov.az/en/news/41.html'],
  },
  {
    // 2027 is official. Later years are expected dates from the Umm al-Qura calendar; each may move by a day.
    // 2033 will have two (3 January and 23 December), which one range per year cannot hold.
    key: 'ramazan',
    rule: {
      kind: 'table',
      dates: {
        2027: ['2027-03-09', '2027-03-10'],
        2028: ['2028-02-26', '2028-02-27'],
        2029: ['2029-02-14', '2029-02-15'],
        2030: ['2030-02-04', '2030-02-05'],
        2031: ['2031-01-24', '2031-01-25'],
        2032: ['2032-01-14', '2032-01-15'],
      },
    },
    tone: 'festive',
    name: { az: 'Ramazan bayramı', en: 'Ramazan Holiday (Eid al-Fitr)', ru: 'Праздник Рамазан' },
    greeting: {
      az: 'Ramazan bayramınız mübarək! Evinizdən sülh və bərəkət əskik olmasın.',
      en: 'Happy Ramazan Holiday! May peace and plenty never leave your home.',
      ru: 'С праздником Рамазан! Пусть в вашем доме всегда будут мир и достаток.',
    },
    about: {
      az: 'Ramazan ayının başa çatmasını bildirən dini bayramdır; Azərbaycanda iki gün qeyd olunur və bu günlər iş günü hesab edilmir.',
      en: 'The religious holiday that marks the end of the month of Ramazan; in Azerbaijan it lasts two days, both days off.',
      ru: 'Религиозный праздник, знаменующий окончание месяца Рамазан; в Азербайджане отмечается два дня, и оба нерабочие.',
    },
    dayOff: true,
    moving: true,
    themed: true,
    sources: [
      'https://muallim.edu.az/2027-ci-ilin-ramazan-novruz-ve-qurban-bayrami-gunleri-mueyyenlesib',
      'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961',
      'https://e-qanun.az/framework/46943',
      'https://vakithesaplama.diyanet.gov.tr/icerik.php?icerik=185',
    ],
  },
  {
    key: 'torpaq-cersenbe',
    rule: { kind: 'novruzTuesday', before: 1 },
    tone: 'festive',
    name: {
      az: 'Torpaq çərşənbəsi (İlaxır çərşənbə)',
      en: 'Earth Tuesday (Torpag Chershenbesi, the last Tuesday)',
      ru: 'Торпаг чершенбеси (вторник Земли, последний вторник)',
    },
    greeting: {
      az: 'İlaxır çərşənbəniz mübarək! Novruz artıq qapıdadır.',
      en: 'Happy last Tuesday before Novruz! The holiday is almost at the door.',
      ru: 'Поздравляем с последним вторником перед Новрузом! Праздник уже на пороге.',
    },
    about: {
      az: 'Novruzdan əvvəlki dörd çərşənbənin sonuncusudur, İlaxır çərşənbə kimi də tanınır və digər çərşənbələrdən fərqli olaraq xüsusi təntənə ilə qeyd olunur.',
      en: 'The last of the four festive Tuesdays before Novruz, also known as Ilakhir Chershenbe, and celebrated more grandly than the others.',
      ru: 'Последний из четырёх праздничных вторников перед Новрузом, известный также как Илахыр чершенбе; отмечается торжественнее остальных.',
    },
    themed: true,
    sources: ['https://report.az/daxili-siyaset/bu-gun-ilaxir-cersenbedir743', 'https://modern.az/az/aktual/21945/ersenbeler-barede-ne-bilirik/', 'https://baku-ih.gov.az/en/news/41.html'],
  },
  {
    // The Cabinet of Ministers names the five days each December, but they were the same for every year checked (2019,
    // 2020, 2023, 2024, 2026, 2027). So not `moving`: that mark asks the editor to confirm the date in the panel, where
    // only Ramazan and Qurban can be set.
    key: 'novruz',
    rule: { kind: 'fixed', month: 3, day: 20, endMonth: 3, endDay: 24 },
    tone: 'festive',
    name: { az: 'Novruz bayramı', en: 'Novruz', ru: 'Праздник Новруз' },
    greeting: {
      az: 'Novruz bayramınız mübarək! Yaz hər evə bərəkət və sevinc gətirsin.',
      en: 'Happy Novruz! May spring bring plenty and joy to every home.',
      ru: 'С праздником Новруз! Пусть весна принесёт в каждый дом достаток и радость.',
    },
    about: {
      az: 'Yazın gəlişini bildirən qədim xalq bayramıdır; 2009-cu ildə UNESCO-nun Bəşəriyyətin Qeyri-maddi Mədəni İrsi üzrə Reprezentativ Siyahısına daxil edilib.',
      en: 'An ancient folk holiday that announces the coming of spring; inscribed in 2009 on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity.',
      ru: 'Древний народный праздник прихода весны; в 2009 году включён в Репрезентативный список нематериального культурного наследия человечества ЮНЕСКО.',
    },
    dayOff: true,
    themed: true,
    sources: [
      'https://muallim.edu.az/2027-ci-ilin-ramazan-novruz-ve-qurban-bayrami-gunleri-mueyyenlesib',
      'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961',
      'https://e-qanun.az/framework/46943',
      'https://ich.unesco.org/en/RL/nawrouz-02097',
    ],
  },
  {
    key: 'teatr',
    rule: { kind: 'fixed', month: 3, day: 27 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Teatr Günü', en: 'World Theatre Day', ru: 'Всемирный день театра' },
    greeting: {
      az: 'Bu gün Beynəlxalq Teatr Günüdür. Səhnə hamı üçün əlçatan olsun.',
      en: 'Today is World Theatre Day. May the stage be open to everyone.',
      ru: 'Сегодня Всемирный день театра. Пусть сцена будет доступна каждому.',
    },
    about: {
      az: 'Beynəlxalq Teatr Gününü 1961-ci ildə Beynəlxalq Teatr İnstitutu təsis edib və gün ilk dəfə 27 mart 1962-ci ildə qeyd olunub.',
      en: 'World Theatre Day was established by the International Theatre Institute in 1961 and first celebrated on 27 March 1962.',
      ru: 'Всемирный день театра учреждён Международным институтом театра в 1961 году и впервые отмечался 27 марта 1962 года.',
    },
    themed: false,
    sources: ['https://www.world-theatre-day.org/worldtheatreday.html', 'https://azertag.az/xeber/27_mart___beynelxalq_teatr_gunudur-2955991', 'https://modern.az/aktual/339690/27-mart-beynelxalq-teatr-gunudur/'],
  },
  {
    key: 'soyqirim',
    rule: { kind: 'fixed', month: 3, day: 31 },
    tone: 'solemn',
    name: { az: '31 Mart – Azərbaycanlıların Soyqırımı Günü', en: '31 March – Day of Genocide of Azerbaijanis', ru: '31 марта – День геноцида азербайджанцев' },
    greeting: {
      az: 'Azərbaycanlılara qarşı törədilmiş soyqırımının qurbanlarını ehtiramla anırıq.',
      en: 'We remember the victims of the genocide of Azerbaijanis with deep respect.',
      ru: 'Чтим память жертв геноцида азербайджанцев.',
    },
    about: {
      az: 'Azərbaycan xalqına qarşı törədilmiş bütün soyqırımı faciələrinin, o cümlədən 1918-ci ilin mart qırğınlarının qurbanlarının anım günüdür; Prezident Heydər Əliyevin 1998-ci il 26 mart tarixli Fərmanı ilə elan edilib.',
      en: 'Day of remembrance for the victims of all acts of genocide against the Azerbaijani people, including the massacres of March 1918; proclaimed by President Heydar Aliyev’s decree of 26 March 1998.',
      ru: 'День памяти жертв всех актов геноцида против азербайджанского народа, в том числе мартовской резни 1918 года; объявлен указом Президента Гейдара Алиева от 26 марта 1998 года.',
    },
    themed: true,
    sources: [
      'https://president.az/az/articles/view/26762/print',
      'https://geneva.mfa.gov.az/en/news/31-mart-azerbaycanlilarin-soyqirimi-gunu',
      'https://www.mfa.gov.az/files/31-march-genocide-of-azerbaijanis.pdf',
    ],
  },
  {
    key: 'kitab',
    rule: { kind: 'fixed', month: 4, day: 23 },
    tone: 'awareness',
    name: { az: 'Ümumdünya Kitab və Müəlliflik Hüququ Günü', en: 'World Book and Copyright Day', ru: 'Всемирный день книги и авторского права' },
    greeting: {
      az: 'Bu gün Ümumdünya Kitab və Müəlliflik Hüququ Günüdür. Gəlin bu gün bir neçə səhifə kitab oxuyaq.',
      en: 'Today is World Book and Copyright Day. Let us make time for a few pages of a good book.',
      ru: 'Сегодня Всемирный день книги и авторского права. Найдём сегодня время для нескольких страниц хорошей книги.',
    },
    about: {
      az: 'Ümumdünya Kitab və Müəlliflik Hüququ Günü 1995-ci ildə UNESCO-nun Baş Konfransında elan olunub.',
      en: 'World Book and Copyright Day was proclaimed by the General Conference of UNESCO in 1995.',
      ru: 'Всемирный день книги и авторского права провозглашён Генеральной конференцией ЮНЕСКО в 1995 году.',
    },
    themed: false,
    sources: [
      'https://www.unesco.org/en/days/world-book-and-copyright',
      'https://azertag.az/xeber/bu_gun_umumdunya_kitab_ve_muelliflik_huququ_gunudur-4143411',
      'https://www.preslib.az/en/historical/page/ulybkfj',
    ],
  },
  {
    // "Kar" only because it is the day's own name; running text says "eşitmə məhdudiyyətli"
    key: 'kar-valideynler',
    rule: { kind: 'weekday', month: 4, weekday: 0, nth: -1 },
    tone: 'awareness',
    name: { az: 'Kar Valideynlər Günü', en: 'Deaf Parents Day (Mother Father Deaf Day)', ru: 'День глухих родителей' },
    greeting: {
      az: 'Bu gün Kar Valideynlər Günüdür. Övladlarını sevgi ilə böyüdən hər bir valideynə təşəkkür edirik.',
      en: 'Today is Deaf Parents Day. Thank you to every parent who raises their children with love.',
      ru: 'Сегодня День глухих родителей. Спасибо каждому родителю, который растит детей с любовью.',
    },
    about: {
      az: 'Eşitmə məhdudiyyətli valideynlərin eşidən övladlarını birləşdirən CODA International təşkilatı bu günü 1996-cı ildən aprelin son bazar günü qeyd edir; günün əvvəlki “Mother Father Deaf Day” adı 2021-ci ildə dəyişdirilib.',
      en: 'CODA International, which brings together the hearing children of deaf parents, has marked the day on the last Sunday of April since 1996; its earlier name, Mother Father Deaf Day, was changed in 2021.',
      ru: 'Организация CODA International, объединяющая слышащих детей глухих родителей, отмечает этот день в последнее воскресенье апреля с 1996 года; прежнее название, Mother Father Deaf Day, изменено в 2021 году.',
    },
    themed: false,
    sources: ['https://www.coda-international.org/deaf-parents-day', 'https://nationaltoday.com/mother-father-deaf-day/'],
  },
  {
    // A holiday by law, but also a day of respect for those who fought: the greeting stays calm
    key: 'may9',
    rule: { kind: 'fixed', month: 5, day: 9 },
    tone: 'festive',
    name: { az: '9 May – Faşizm üzərində Qələbə Günü', en: '9 May – Day of Victory over Fascism', ru: '9 Мая – День Победы над фашизмом' },
    greeting: {
      az: 'Bu gün Faşizm üzərində Qələbə Günüdür. Qələbə uğrunda döyüşənləri ehtiramla yad edirik.',
      en: 'Today is the Day of Victory over Fascism. We honour all who fought for the victory.',
      ru: 'Сегодня День Победы над фашизмом. С уважением вспоминаем всех, кто сражался за победу.',
    },
    about: {
      az: 'İkinci Dünya müharibəsində faşist Almaniyası üzərində 1945-ci ildə qazanılmış qələbənin bayramıdır.',
      en: 'The holiday of the victory over Nazi Germany won in the Second World War in 1945.',
      ru: 'Праздник победы над фашистской Германией, одержанной во Второй мировой войне в 1945 году.',
    },
    dayOff: true,
    themed: true,
    sources: [
      'https://e-qanun.az/framework/46943',
      'https://preslib.az/en/historical/page/ykwqfnc',
      'https://nato-pfp.mfa.gov.az/en/news/9-may-fasizm-uzerinde-qelebe-gunu',
      'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961',
    ],
  },
  {
    key: 'aile',
    rule: { kind: 'fixed', month: 5, day: 15 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Ailə Günü', en: 'International Day of Families', ru: 'Международный день семей' },
    greeting: {
      az: 'Bu gün Beynəlxalq Ailə Günüdür. Hər evdə hamının başa düşdüyü ortaq bir dil olsun.',
      en: 'Today is the International Day of Families. May every home have a language that everyone shares.',
      ru: 'Сегодня Международный день семей. Пусть в каждом доме будет язык, понятный всем.',
    },
    about: {
      az: 'Beynəlxalq Ailə Günü BMT Baş Assambleyasının 20 sentyabr 1993-cü il tarixli 47/237 saylı qətnaməsi ilə təsis edilib.',
      en: 'The International Day of Families was established by UN General Assembly resolution 47/237 of 20 September 1993.',
      ru: 'Международный день семей учреждён резолюцией Генеральной Ассамблеи ООН 47/237 от 20 сентября 1993 года.',
    },
    themed: false,
    sources: ['https://www.un.org/en/observances/international-day-of-families', 'https://family.gov.az/en/post/2453/15-may-beynelxalq-aile-gunudur'],
  },
  {
    // 2027 is official; later years as for ramazan
    key: 'qurban',
    rule: {
      kind: 'table',
      dates: {
        2027: ['2027-05-16', '2027-05-17'],
        2028: ['2028-05-05', '2028-05-06'],
        2029: ['2029-04-24', '2029-04-25'],
        2030: ['2030-04-13', '2030-04-14'],
        2031: ['2031-04-02', '2031-04-03'],
        2032: ['2032-03-22', '2032-03-23'],
      },
    },
    tone: 'festive',
    name: { az: 'Qurban bayramı', en: 'Gurban Holiday (Eid al-Adha)', ru: 'Праздник Гурбан' },
    greeting: {
      az: 'Qurban bayramınız mübarək! Paylaşmağın sevinci hər evə çatsın.',
      en: 'Happy Gurban Holiday! May the joy of sharing reach every home.',
      ru: 'С праздником Гурбан! Пусть радость делиться с другими придёт в каждый дом.',
    },
    about: {
      az: 'Hicri təqvimlə zilhiccə ayının 10-da başlayan dini bayramdır; Azərbaycanda iki gün qeyd olunur və bu günlər iş günü hesab edilmir.',
      en: 'A religious holiday that begins on the 10th day of Dhu al-Hijjah in the Islamic calendar; in Azerbaijan it lasts two days, both days off.',
      ru: 'Религиозный праздник, который начинается 10-го числа месяца зуль-хиджа по исламскому календарю; в Азербайджане отмечается два дня, и оба нерабочие.',
    },
    dayOff: true,
    moving: true,
    themed: true,
    sources: [
      'https://muallim.edu.az/2027-ci-ilin-ramazan-novruz-ve-qurban-bayrami-gunleri-mueyyenlesib',
      'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961',
      'https://www.meclis.gov.az/documents/bayramlar-ru.pdf',
      'https://vakithesaplama.diyanet.gov.tr/icerik.php?icerik=185',
    ],
  },
  {
    key: 'elcatanliq',
    rule: { kind: 'weekday', month: 5, weekday: 4, nth: 3 },
    tone: 'awareness',
    name: { az: 'Ümumdünya Əlçatanlıq Maarifləndirmə Günü', en: 'Global Accessibility Awareness Day (GAAD)', ru: 'Всемирный день осведомлённости о доступности' },
    greeting: {
      az: 'Bu gün Ümumdünya Əlçatanlıq Maarifləndirmə Günüdür. Subtitr, aydın mətn və işarət dili hamıya qapı açır.',
      en: 'Today is Global Accessibility Awareness Day. Captions, clear text and sign language open doors for everyone.',
      ru: 'Сегодня Всемирный день осведомлённости о доступности. Субтитры, понятный текст и жестовый язык открывают двери для всех.',
    },
    about: {
      az: 'Rəqəmsal əlçatanlığa həsr olunan bu günü 2012-ci ildə Joe Devon və Jennison Asuncion təsis ediblər və o, hər il may ayının üçüncü cümə axşamı qeyd olunur.',
      en: 'Dedicated to digital accessibility, the day was founded by Joe Devon and Jennison Asuncion in 2012 and is marked on the third Thursday of May.',
      ru: 'День, посвящённый цифровой доступности, основали в 2012 году Joe Devon и Jennison Asuncion; он отмечается ежегодно в третий четверг мая.',
    },
    themed: false,
    sources: ['https://accessibility.day/about', 'https://gaad.foundation/who-we-are', 'https://www.neilsquire.ca/events/2027-05-20/'],
  },
  {
    key: 'musteqillik',
    rule: { kind: 'fixed', month: 5, day: 28 },
    tone: 'festive',
    name: { az: '28 May – Müstəqillik Günü', en: '28 May – Independence Day', ru: '28 мая – День независимости' },
    greeting: {
      az: 'Müstəqillik Günü mübarək! Azərbaycanımız daim azad və firavan olsun.',
      en: 'Happy Independence Day! May Azerbaijan always be free and prosperous.',
      ru: 'С Днём независимости! Пусть Азербайджан всегда будет свободным и процветающим.',
    },
    about: {
      az: '1918-ci il mayın 28-də Azərbaycan Xalq Cümhuriyyətinin Milli Şurası İstiqlal Bəyannaməsini qəbul edərək Azərbaycanın müstəqilliyini elan edib.',
      en: 'On 28 May 1918 the National Council of the Azerbaijan Democratic Republic adopted the Declaration of Independence and proclaimed the independence of Azerbaijan.',
      ru: '28 мая 1918 года Национальный совет Азербайджанской Демократической Республики принял Декларацию независимости и провозгласил независимость Азербайджана.',
    },
    dayOff: true,
    themed: true,
    sources: ['https://president.az/az/articles/view/53489/print', 'https://meclis.gov.az/documents/385-VIQ.pdf', 'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961'],
  },
  {
    key: 'usaqlar',
    rule: { kind: 'fixed', month: 6, day: 1 },
    tone: 'festive',
    name: { az: 'Uşaqların Beynəlxalq Müdafiəsi Günü', en: 'International Day for Protection of Children', ru: 'Международный день защиты детей' },
    greeting: {
      az: 'Uşaqların Beynəlxalq Müdafiəsi Günü mübarək! Hər uşaq sevgi və qayğı ilə, öz dilində ünsiyyət quraraq böyüsün.',
      en: 'Happy International Day for Protection of Children! May every child grow up with love, care and a language of their own.',
      ru: 'С Международным днём защиты детей! Пусть каждый ребёнок растёт в любви и заботе и общается на своём языке.',
    },
    about: {
      az: '1 iyunu uşaqların müdafiəsinə həsr etmək təşəbbüsünü 1949-cu ildə Beynəlxalq Demokratik Qadınlar Federasiyası irəli sürüb və gün 1950-ci ildən qeyd olunur.',
      en: 'The Women’s International Democratic Federation proposed dedicating 1 June to the protection of children in 1949, and the day has been marked since 1950.',
      ru: 'Посвятить 1 июня защите детей предложила в 1949 году Международная демократическая федерация женщин; день отмечается с 1950 года.',
    },
    themed: true,
    sources: [
      'https://en.wikipedia.org/wiki/Women%27s_International_Democratic_Federation',
      'https://azertag.az/xeber/1_iyun___usaqlarin_beynelxalq_mudafiesi_gunudur-3033534',
      'https://report.az/sosial-mudafie/usaqlarin-beynelxalq-mudafiesi-gunudur',
    ],
  },
  {
    key: 'qurtulus',
    rule: { kind: 'fixed', month: 6, day: 15 },
    tone: 'festive',
    name: { az: '15 İyun – Milli Qurtuluş Günü', en: '15 June – National Salvation Day', ru: '15 июня – День национального спасения' },
    greeting: {
      az: 'Milli Qurtuluş Günü mübarək! Ölkəmizə sülh və firavanlıq arzulayırıq.',
      en: 'Happy National Salvation Day! We wish our country peace and prosperity.',
      ru: 'С Днём национального спасения! Желаем нашей стране мира и процветания.',
    },
    about: {
      az: '1993-cü il iyunun 15-də Heydər Əliyevin Azərbaycan Respublikası Ali Sovetinin sədri seçildiyi gündür; Milli Məclis 1997-ci ilin iyununda bu günü bayram elan edib.',
      en: 'The day when Heydar Aliyev was elected chairman of the Supreme Soviet of the Republic of Azerbaijan, 15 June 1993; the Milli Majlis declared it a holiday in June 1997.',
      ru: 'День, когда Гейдар Алиев был избран председателем Верховного Совета Азербайджанской Республики, 15 июня 1993 года; Милли Меджлис объявил его праздником в июне 1997 года.',
    },
    dayOff: true,
    themed: true,
    sources: [
      'https://e-qanun.az/framework/46943',
      'https://meclis.gov.az/documents/14.06.2023.pdf',
      'https://tallinn.mfa.gov.az/en/news/azerbaijan-marks-national-salvation-day',
      'https://www.preslib.az/en/historical/page/pjuqnte',
    ],
  },
  {
    key: 'ordu',
    rule: { kind: 'fixed', month: 6, day: 26 },
    tone: 'festive',
    name: { az: '26 İyun – Silahlı Qüvvələr Günü', en: '26 June – Armed Forces Day', ru: '26 июня – День Вооружённых сил' },
    greeting: {
      az: 'Silahlı Qüvvələr Günü mübarək! Vətənin keşiyində duran hər kəsə təşəkkür edirik.',
      en: 'Happy Armed Forces Day! Thank you to everyone who stands guard over the homeland.',
      ru: 'С Днём Вооружённых сил! Спасибо всем, кто стоит на страже Родины.',
    },
    about: {
      az: '1918-ci il iyunun 26-da ilk nizami hərbi hissənin – Əlahiddə Azərbaycan Korpusunun yaradılması ilə bağlıdır və 1998-ci il mayın 22-də Silahlı Qüvvələr Günü elan edilib.',
      en: 'The day recalls the creation of the first regular military unit, the Separate Azerbaijani Corps, on 26 June 1918; it was declared Armed Forces Day on 22 May 1998.',
      ru: 'День связан с созданием 26 июня 1918 года первой регулярной воинской части – Отдельного Азербайджанского корпуса; Днём Вооружённых сил объявлен 22 мая 1998 года.',
    },
    dayOff: true,
    themed: true,
    sources: [
      'https://e-qanun.az/framework/46943',
      'https://report.az/herbi-xeberler/azerbaycanda-silahli-quvveler-gunudur',
      'https://www.preslib.az/en/historical/page/mixkrpn',
      'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961',
    ],
  },
  {
    key: 'genc-bacariqlari',
    rule: { kind: 'fixed', month: 7, day: 15 },
    tone: 'awareness',
    name: { az: 'Ümumdünya Gənclərin Bacarıqları Günü', en: 'World Youth Skills Day', ru: 'Всемирный день навыков молодёжи' },
    greeting: {
      az: 'Bu gün Ümumdünya Gənclərin Bacarıqları Günüdür. Öyrənilən hər bacarıq yeni bir yol açır.',
      en: 'Today is World Youth Skills Day. Every skill learned opens a new path.',
      ru: 'Сегодня Всемирный день навыков молодёжи. Каждый новый навык открывает новый путь.',
    },
    about: {
      az: 'BMT Baş Assambleyası 18 dekabr 2014-cü ildə 69/145 saylı qətnamə ilə 15 iyulu Ümumdünya Gənclərin Bacarıqları Günü elan edib.',
      en: 'The UN General Assembly declared 15 July World Youth Skills Day in resolution 69/145 of 18 December 2014.',
      ru: 'Генеральная Ассамблея ООН объявила 15 июля Всемирным днём навыков молодёжи резолюцией 69/145 от 18 декабря 2014 года.',
    },
    themed: false,
    sources: ['https://digitallibrary.un.org/record/787493', 'https://www.un.org/fr/observances/world-youth-skills-day'],
  },
  {
    key: 'beynelxalq-gencler',
    rule: { kind: 'fixed', month: 8, day: 12 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Gənclər Günü', en: 'International Youth Day', ru: 'Международный день молодёжи' },
    greeting: {
      az: 'Bu gün Beynəlxalq Gənclər Günüdür. Gənclərimizin fikri, istedadı və enerjisi ilə fəxr edirik.',
      en: 'Today is International Youth Day. We are proud of the ideas, talent and energy of our young people.',
      ru: 'Сегодня Международный день молодёжи. Гордимся идеями, талантом и энергией нашей молодёжи.',
    },
    about: {
      az: 'BMT Baş Assambleyası 17 dekabr 1999-cu ildə 54/120 saylı qətnamə ilə 12 avqustu Beynəlxalq Gənclər Günü kimi təsdiqləyib və gün ilk dəfə 2000-ci ildə qeyd olunub.',
      en: 'The UN General Assembly endorsed 12 August as International Youth Day in resolution 54/120 of 17 December 1999, and it was first observed in 2000.',
      ru: 'Генеральная Ассамблея ООН утвердила 12 августа как Международный день молодёжи резолюцией 54/120 от 17 декабря 1999 года; впервые его отметили в 2000 году.',
    },
    themed: false,
    sources: ['https://digitallibrary.un.org/record/404726', 'https://www.un.org/en/observances/youth-day/background', 'https://azertag.az/xeber/avqustun_12_si_beynelxalq_gencler_gunudur-4362613'],
  },
  {
    key: 'bilik',
    rule: { kind: 'fixed', month: 9, day: 15 },
    tone: 'festive',
    name: { az: 'Bilik Günü', en: 'Knowledge Day', ru: 'День знаний' },
    greeting: {
      az: 'Bilik Günü mübarək! Şagirdlərə, tələbələrə və müəllimlərə uğurlu dərs ili arzulayırıq.',
      en: 'Happy Knowledge Day! We wish pupils, students and teachers a successful school year.',
      ru: 'С Днём знаний! Желаем ученикам, студентам и учителям успешного учебного года.',
    },
    about: {
      az: 'Bilik Günü Prezident İlham Əliyevin 21 avqust 2004-cü il tarixli fərmanı ilə təsis edilib və dərs ilinin başlanğıcı 1 sentyabrdan 15 sentyabra keçirilib.',
      en: 'Knowledge Day was established by President Ilham Aliyev’s decree of 21 August 2004, and the start of the school year was moved from 1 to 15 September.',
      ru: 'День знаний учреждён указом Президента Ильхама Алиева от 21 августа 2004 года, а начало учебного года перенесено с 1 на 15 сентября.',
    },
    themed: true,
    sources: [
      'https://www.preslib.az/az/historical/page/sgnjlfb',
      'https://modern.az/az/tehsil/530592/azerbaycanda-bilik-gunu-ne-vaxt-niye-deyisdirilib/',
      'https://azertag.az/xeber/sentyabrin_15_i_azerbaycanda_bilik_gunudur-3743767',
    ],
  },
  {
    // The greeting shows all week, so it speaks of the week
    key: 'karlar-heftesi',
    rule: { kind: 'lastWeek', month: 9 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Karlar Həftəsi', en: 'International Week of Deaf People', ru: 'Международная неделя глухих' },
    greeting: {
      az: 'Bu həftə Beynəlxalq Karlar Həftəsidir. İşarət dilimizlə, mədəniyyətimizlə və icmamızla fəxr edirik!',
      en: 'This week is the International Week of Deaf People. We are proud of our sign language, our culture and our community!',
      ru: 'На этой неделе проходит Международная неделя глухих. Гордимся нашим жестовым языком, культурой и сообществом!',
    },
    about: {
      az: 'Ümumdünya Karlar Federasiyasının təşəbbüsü olan bu tədbir ilk dəfə 1958-ci ildə bir gün kimi qeyd olunub, sonradan həftəyə çevrilib və hər il sentyabrın son tam həftəsində keçirilir.',
      en: 'An initiative of the World Federation of the Deaf, first held as a single day in 1958 and later extended to a week; it takes place in the last full week of September.',
      ru: 'Инициатива Всемирной федерации глухих: впервые отмечалась в 1958 году как один день, позже стала неделей и проходит в последнюю полную неделю сентября.',
    },
    themed: true,
    sources: [
      'https://wfdeaf.org/international-week-of-deaf-people-2026/',
      'https://wfdeaf.org/?p=14440',
      'https://sk.sagepub.com/ency/edvol/embed/the-sage-deaf-studies-encyclopedia/chpt/international-day-sign-language',
    ],
  },
  {
    key: 'isare-dilleri',
    rule: { kind: 'fixed', month: 9, day: 23 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq İşarət Dilləri Günü', en: 'International Day of Sign Languages', ru: 'Международный день жестовых языков' },
    greeting: {
      az: 'Beynəlxalq İşarət Dilləri Günü mübarək! İşarət dili dilimizdir, qürurumuzdur.',
      en: 'Happy International Day of Sign Languages! Sign language is our language and our pride.',
      ru: 'С Международным днём жестовых языков! Жестовый язык – наш язык и наша гордость.',
    },
    about: {
      az: 'BMT Baş Assambleyası 19 dekabr 2017-ci ildə 72/161 saylı qətnamə ilə 23 sentyabrı Beynəlxalq İşarət Dilləri Günü elan edib; tarix Ümumdünya Karlar Federasiyasının 1951-ci ildə yaradıldığı günə təsadüf edir və gün ilk dəfə 2018-ci ildə qeyd olunub.',
      en: 'The UN General Assembly proclaimed 23 September the International Day of Sign Languages in resolution 72/161 of 19 December 2017; the World Federation of the Deaf was founded on that date in 1951, and the day was first observed in 2018.',
      ru: 'Генеральная Ассамблея ООН провозгласила 23 сентября Международным днём жестовых языков резолюцией 72/161 от 19 декабря 2017 года; в этот день в 1951 году была создана Всемирная федерация глухих, а впервые день отметили в 2018 году.',
    },
    themed: true,
    sources: ['https://wfdeaf.org/?p=7382', 'https://www.un.org/en/observances/sign-languages-day', 'https://digitallibrary.un.org/record/1467217'],
  },
  {
    key: 'anim',
    rule: { kind: 'fixed', month: 9, day: 27 },
    tone: 'solemn',
    name: { az: '27 Sentyabr – Anım Günü', en: '27 September – Remembrance Day', ru: '27 сентября – День памяти' },
    greeting: {
      az: 'Vətən uğrunda canından keçən şəhidlərimizi ehtiramla anırıq.',
      en: 'We remember the martyrs who gave their lives for the homeland with deep respect.',
      ru: 'Чтим память шехидов, отдавших жизнь за Родину.',
    },
    about: {
      az: 'Vətən müharibəsində Azərbaycanın ərazi bütövlüyü uğrunda həlak olmuş şəhidlərin anım günüdür; Prezidentin 2020-ci il 2 dekabr tarixli Sərəncamı ilə təsis edilib.',
      en: 'Day of remembrance for the martyrs who died for the territorial integrity of Azerbaijan in the Patriotic War; established by the President’s order of 2 December 2020.',
      ru: 'День памяти шехидов, погибших в Отечественной войне за территориальную целостность Азербайджана; учреждён распоряжением Президента от 2 декабря 2020 года.',
    },
    themed: true,
    sources: ['https://report.az/daxili-siyaset/azerbaycanda-anim-gunudur27092025', 'https://www.trend.az/azerbaijan/4229703.html', 'https://en.wikipedia.org/wiki/Memorial_Day_(Azerbaijan)'],
  },
  {
    key: 'tercume',
    rule: { kind: 'fixed', month: 9, day: 30 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Tərcüməçilər Günü', en: 'International Translation Day', ru: 'Международный день перевода' },
    greeting: {
      az: 'Bu gün Beynəlxalq Tərcüməçilər Günüdür. Bütün tərcüməçilərə, o cümlədən surdotərcüməçilərə təşəkkür edirik.',
      en: 'Today is International Translation Day. Thank you to all translators and interpreters, sign language interpreters among them.',
      ru: 'Сегодня Международный день перевода. Спасибо всем переводчикам, в том числе сурдопереводчикам.',
    },
    about: {
      az: 'Beynəlxalq Tərcüməçilər Günü 1991-ci ildə Beynəlxalq Tərcüməçilər Federasiyasının təşəbbüsü ilə yaranıb və BMT Baş Assambleyası 24 may 2017-ci ildə 71/288 saylı qətnamə ilə 30 sentyabrı rəsmən bu gün elan edib.',
      en: 'International Translation Day began in 1991 on the initiative of the International Federation of Translators, and the UN General Assembly officially declared it on 30 September in resolution 71/288 of 24 May 2017.',
      ru: 'Международный день перевода появился в 1991 году по инициативе Международной федерации переводчиков, а Генеральная Ассамблея ООН официально провозгласила его 30 сентября резолюцией 71/288 от 24 мая 2017 года.',
    },
    themed: false,
    sources: ['https://digitallibrary.un.org/record/1288376', 'https://azertag.az/xeber/sentyabrin_30_u_beynelxalq_tercumechiler_gunudur-4439016', 'https://en.fit-ift.org/history/'],
  },
  {
    key: 'muellim',
    rule: { kind: 'fixed', month: 10, day: 5 },
    tone: 'festive',
    name: { az: 'Beynəlxalq Müəllimlər Günü', en: 'World Teachers’ Day', ru: 'Всемирный день учителя' },
    greeting: {
      az: 'Beynəlxalq Müəllimlər Günü mübarək! Biliyini səbirlə bölüşən hər bir müəllimə təşəkkür edirik.',
      en: 'Happy World Teachers’ Day! Thank you to every teacher who shares their knowledge with patience.',
      ru: 'С Всемирным днём учителя! Спасибо каждому учителю, который терпеливо делится знаниями.',
    },
    about: {
      az: 'UNESCO müəllimlərin statusuna dair 1966-cı il Tövsiyəsinin şərəfinə 1994-cü ildə 5 oktyabrı Ümumdünya Müəllimlər Günü elan edib və həmin tarix Azərbaycanda da Beynəlxalq Müəllimlər Günü kimi qeyd olunur.',
      en: 'In 1994 UNESCO proclaimed 5 October World Teachers’ Day in honour of the 1966 Recommendation concerning the Status of Teachers, and the same date is marked in Azerbaijan.',
      ru: 'В 1994 году ЮНЕСКО провозгласила 5 октября Всемирным днём учителя в честь Рекомендации 1966 года о положении учителей; эту дату отмечают и в Азербайджане.',
    },
    themed: true,
    sources: ['https://iite.unesco.org/announcements/world-teachers-day-5-october/', 'https://azertag.az/xeber/oktyabrin_5_i_beynelxalq_muellimler_gunudur-3214802', 'https://edu.gov.az/az/news-and-updates/9233'],
  },
  {
    key: 'berpa',
    rule: { kind: 'fixed', month: 10, day: 18 },
    tone: 'festive',
    name: { az: '18 Oktyabr – Müstəqilliyin Bərpası Günü', en: '18 October – Day of Restoration of Independence', ru: '18 октября – День восстановления независимости' },
    greeting: {
      az: 'Müstəqilliyin Bərpası Günü mübarək! Müstəqilliyimiz əbədi olsun.',
      en: 'Happy Day of Restoration of Independence! May our independence last for ever.',
      ru: 'С Днём восстановления независимости! Пусть наша независимость будет вечной.',
    },
    about: {
      az: '1991-ci il oktyabrın 18-də “Azərbaycan Respublikasının dövlət müstəqilliyi haqqında” Konstitusiya Aktı qəbul olunub və Azərbaycan öz müstəqilliyini bərpa edib.',
      en: 'On 18 October 1991 the Constitution Act on the State Independence of the Republic of Azerbaijan was adopted, and Azerbaijan restored its independence.',
      ru: '18 октября 1991 года был принят Конституционный акт о государственной независимости Азербайджанской Республики, и Азербайджан восстановил свою независимость.',
    },
    themed: true,
    sources: ['https://president.az/az/articles/view/53489/print', 'https://meclis.gov.az/documents/385-VIQ.pdf', 'https://meclis.gov.az/documents/389-VIQD.pdf'],
  },
  {
    key: 'zefer',
    rule: { kind: 'fixed', month: 11, day: 8 },
    tone: 'festive',
    name: { az: '8 Noyabr – Zəfər Günü', en: '8 November – Victory Day', ru: '8 ноября – День Победы' },
    greeting: {
      az: 'Zəfər Günü mübarək! Qəhrəmanlarımıza minnətdarıq, şəhidlərimizi ehtiramla anırıq.',
      en: 'Happy Victory Day! We are grateful to our heroes and remember our martyrs with respect.',
      ru: 'С Днём Победы! Мы благодарны нашим героям и чтим память шехидов.',
    },
    about: {
      az: '2020-ci il noyabrın 8-də Şuşa şəhərinin işğaldan azad edilməsi və Vətən müharibəsində qazanılan qələbə ilə bağlıdır; Prezidentin 2020-ci il 3 dekabr tarixli Sərəncamı ilə təsis edilib.',
      en: 'The day marks the liberation of the city of Shusha from occupation on 8 November 2020 and the victory in the Patriotic War; established by the President’s order of 3 December 2020.',
      ru: 'День связан с освобождением города Шуша от оккупации 8 ноября 2020 года и победой в Отечественной войне; учреждён распоряжением Президента от 3 декабря 2020 года.',
    },
    dayOff: true,
    themed: true,
    sources: ['https://president.az/az/articles/view/48455/print', 'https://e-qanun.az/framework/46943', 'https://qafqazinfo.az/news/detail/2027-ci-ilin-qeyri-is-gunleri-aciqlandi-532961'],
  },
  {
    key: 'bayraq',
    rule: { kind: 'fixed', month: 11, day: 9 },
    tone: 'festive',
    name: { az: '9 Noyabr – Dövlət Bayrağı Günü', en: '9 November – State Flag Day', ru: '9 ноября – День Государственного флага' },
    greeting: {
      az: 'Dövlət Bayrağı Günü mübarək! Üçrəngli bayrağımız daim uca olsun.',
      en: 'Happy State Flag Day! May our three-coloured flag always fly high.',
      ru: 'С Днём Государственного флага! Пусть наш трёхцветный флаг всегда реет высоко.',
    },
    about: {
      az: 'Üçrəngli bayraq 1918-ci il noyabrın 9-da Azərbaycan Xalq Cümhuriyyəti hökumətinin iclasında qəbul edilib; gün Prezidentin 2009-cu il 17 noyabr tarixli Sərəncamı ilə təsis olunub.',
      en: 'The three-coloured flag was adopted at a meeting of the government of the Azerbaijan Democratic Republic on 9 November 1918; the day was established by the President’s order of 17 November 2009.',
      ru: 'Трёхцветный флаг принят на заседании правительства Азербайджанской Демократической Республики 9 ноября 1918 года; день учреждён распоряжением Президента от 17 ноября 2009 года.',
    },
    dayOff: true,
    themed: true,
    sources: ['https://e-qanun.az/framework/46943', 'https://report.az/daxili-siyaset/azerbaycanda-dovlet-bayragi-gunudur45555', 'https://www.preslib.az/en/historical/page/mxlobrc'],
  },
  {
    key: 'konstitusiya',
    rule: { kind: 'fixed', month: 11, day: 12 },
    tone: 'festive',
    name: { az: '12 Noyabr – Konstitusiya Günü', en: '12 November – Constitution Day', ru: '12 ноября – День Конституции' },
    greeting: {
      az: 'Konstitusiya Günü mübarək! Hüquqlarımızı bilmək və qorumaq hamımızın işidir.',
      en: 'Happy Constitution Day! Knowing and protecting our rights is a task for all of us.',
      ru: 'С Днём Конституции! Знать и защищать свои права – дело каждого из нас.',
    },
    about: {
      az: 'Müstəqil Azərbaycan Respublikasının Konstitusiyası 1995-ci il noyabrın 12-də ümumxalq səsverməsi (referendum) yolu ilə qəbul edilib.',
      en: 'The Constitution of the independent Republic of Azerbaijan was adopted by a nationwide vote (referendum) on 12 November 1995.',
      ru: 'Конституция независимой Азербайджанской Республики принята всенародным голосованием (референдумом) 12 ноября 1995 года.',
    },
    themed: true,
    sources: ['https://e-qanun.az/framework/46943', 'https://www.meclis.gov.az/documents/bayramlar-ru.pdf', 'https://family.gov.az/en/post/3233/12-noyabr-azerbaycan-respublikasinin-konstitusiya-gunudur'],
  },
  {
    key: 'dircelis',
    rule: { kind: 'fixed', month: 11, day: 17 },
    tone: 'festive',
    name: { az: '17 Noyabr – Milli Dirçəliş Günü', en: '17 November – National Revival Day', ru: '17 ноября – День национального возрождения' },
    greeting: {
      az: 'Milli Dirçəliş Günü mübarək! Birliyimiz və inamımız həmişə güclü olsun.',
      en: 'Happy National Revival Day! May our unity and our faith in ourselves stay strong.',
      ru: 'С Днём национального возрождения! Пусть наше единство и вера в себя всегда будут крепкими.',
    },
    about: {
      az: '1988-ci il noyabrın 17-də Bakının Azadlıq meydanında (keçmiş Lenin meydanı) xalqın uzunmüddətli mitinqlərinin başlanması ilə bağlıdır.',
      en: 'The day recalls the start of the people’s long-running rallies on Azadlig Square (formerly Lenin Square) in Baku on 17 November 1988.',
      ru: 'День связан с началом длительных народных митингов на площади Азадлыг (бывшая площадь Ленина) в Баку 17 ноября 1988 года.',
    },
    themed: true,
    sources: [
      'https://e-qanun.az/framework/46943',
      'https://report.az/daxili-siyaset/azerbaycanda-milli-dircelis-gunu-qeyd-olunur1711',
      'https://turan.az/en/politics/november-17-national-revival-day-774458',
    ],
  },
  {
    // Not a day for congratulations
    key: 'elillik',
    rule: { kind: 'fixed', month: 12, day: 3 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq Əlilliyi olan Şəxslər Günü', en: 'International Day of Persons with Disabilities', ru: 'Международный день людей с инвалидностью' },
    greeting: {
      az: 'Bu gün Beynəlxalq Əlilliyi olan Şəxslər Günüdür. Bərabər imkanlar hər kəsin haqqıdır.',
      en: 'Today is the International Day of Persons with Disabilities. Equal opportunities are everyone’s right.',
      ru: 'Сегодня Международный день людей с инвалидностью. Равные возможности – право каждого.',
    },
    about: {
      az: '3 dekabr BMT Baş Assambleyasının 14 oktyabr 1992-ci il tarixli 47/3 saylı qətnaməsi ilə Beynəlxalq Əlilliyi olan Şəxslər Günü kimi təsis edilib.',
      en: '3 December was established as the International Day of Persons with Disabilities by UN General Assembly resolution 47/3 of 14 October 1992.',
      ru: '3 декабря учреждено как Международный день людей с инвалидностью резолюцией Генеральной Ассамблеи ООН 47/3 от 14 октября 1992 года.',
    },
    themed: true,
    sources: [
      'https://digitallibrary.un.org/record/155059',
      'https://social.desa.un.org/issues/disability/international-day-of-persons-with-disabilities-3-december',
      'https://family.gov.az/az/post/3273/3-dekabr-beynelxalq-elilliyi-olan-sexsler-gunudur',
    ],
  },
  {
    key: 'konulluler',
    rule: { kind: 'fixed', month: 12, day: 5 },
    tone: 'festive',
    name: { az: 'Beynəlxalq Könüllülər Günü', en: 'International Volunteer Day', ru: 'Международный день добровольцев' },
    greeting: {
      az: 'Beynəlxalq Könüllülər Günü mübarək! Vaxtını və bacarığını başqaları ilə bölüşən hər kəsə təşəkkür edirik.',
      en: 'Happy International Volunteer Day! Thank you to everyone who shares their time and skills with others.',
      ru: 'С Международным днём добровольцев! Спасибо всем, кто делится с другими своим временем и умениями.',
    },
    about: {
      az: 'Beynəlxalq Könüllülər Günü BMT Baş Assambleyasının 17 dekabr 1985-ci il tarixli 40/212 saylı qətnaməsi ilə təsis edilib.',
      en: 'International Volunteer Day was established by UN General Assembly resolution 40/212 of 17 December 1985.',
      ru: 'Международный день добровольцев учреждён резолюцией Генеральной Ассамблеи ООН 40/212 от 17 декабря 1985 года.',
    },
    themed: true,
    sources: [
      'https://digitallibrary.un.org/record/113305?ln=en',
      'https://www.un.org/en/observances/volunteer-day/background',
      'https://family.gov.az/en/post/3275/5-dekabr-beynelxalq-konulluler-gunudur',
    ],
  },
  {
    key: 'insan-huquqlari',
    rule: { kind: 'fixed', month: 12, day: 10 },
    tone: 'awareness',
    name: { az: 'Beynəlxalq İnsan Hüquqları Günü', en: 'Human Rights Day', ru: 'День прав человека' },
    greeting: {
      az: 'Bu gün Beynəlxalq İnsan Hüquqları Günüdür. Öz dilində ünsiyyət qurmaq və məlumat almaq hər kəsin haqqıdır.',
      en: 'Today is Human Rights Day. Everyone has the right to communicate and get information in their own language.',
      ru: 'Сегодня День прав человека. Общаться и получать информацию на своём языке – право каждого.',
    },
    about: {
      az: '1948-ci il dekabrın 10-da İnsan Hüquqları haqqında Ümumi Bəyannamə qəbul olunub; BMT Baş Assambleyası 1950-ci ildə 423 (V) saylı qətnamə ilə bu tarixi hər il qeyd etməyə çağırıb.',
      en: 'The Universal Declaration of Human Rights was adopted on 10 December 1948; in resolution 423 (V) of 1950 the UN General Assembly called for the date to be marked every year.',
      ru: '10 декабря 1948 года была принята Всеобщая декларация прав человека; резолюцией 423 (V) 1950 года Генеральная Ассамблея ООН призвала отмечать эту дату ежегодно.',
    },
    themed: false,
    sources: [
      'https://digitallibrary.un.org/record/210559?ln=en',
      'https://www.ohchr.org/EN/AboutUs/Pages/HumanRightsDay.aspx',
      'https://azertag.az/xeber/milli_kitabxanada_beynelxalq_insan_huquqlari_gunune_hesr_olunmus_sergi_achilib-4545168',
    ],
  },
  {
    // The dashboard shows the New Year look on this date, with a line for this day in it (components/NewYear)
    key: 'hemreylik',
    rule: { kind: 'fixed', month: 12, day: 31 },
    tone: 'festive',
    name: { az: 'Dünya Azərbaycanlılarının Həmrəyliyi Günü', en: 'Day of Solidarity of World Azerbaijanis', ru: 'День солидарности азербайджанцев мира' },
    greeting: {
      az: 'Dünya Azərbaycanlılarının Həmrəyliyi Günü mübarək! Harada yaşasaq da, qəlbimiz birdir.',
      en: 'Happy Day of Solidarity of World Azerbaijanis! Wherever we live, our hearts are together.',
      ru: 'С Днём солидарности азербайджанцев мира! Где бы мы ни жили, сердцем мы вместе.',
    },
    about: {
      az: 'Bu günün qeyd olunması barədə qərar 1991-ci il dekabrın 16-da Heydər Əliyevin sədrliyi ilə Naxçıvan Muxtar Respublikasının Ali Məclisində qəbul edilib.',
      en: 'The decision to mark this day was taken on 16 December 1991 by the Supreme Majlis of the Nakhchivan Autonomous Republic, chaired by Heydar Aliyev.',
      ru: 'Решение отмечать этот день принято 16 декабря 1991 года Верховным Меджлисом Нахчыванской Автономной Республики под председательством Гейдара Алиева.',
    },
    dayOff: true,
    themed: false, // the New Year's look is on then and has a line for this day
    sources: [
      'https://e-qanun.az/framework/46943',
      'https://nk.gov.az/az/azerbaycan/bayramlar',
      'https://report.az/daxili-siyaset/bu-gun-dunya-azerbaycanlilarinin-hemreyliyi-gunudurr',
      'https://www.preslib.az/en/historical/page/lexvmyb',
    ],
  },
];

/*
 * Date maths on YYYY-MM-DD strings, in UTC only: such a string parses as midnight UTC, and the local getters
 * would give the day before west of Greenwich. Strings in this form also compare in date order.
 */
const TUESDAY = 2;
const iso = (year: number, month: number, day: number) => new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
const add = (date: string, n: number) => new Date(Date.parse(date) + n * 864e5).toISOString().slice(0, 10);
const between = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const weekdayOf = (date: string) => new Date(date).getUTCDay();
/** The given weekday on this date or the nearest one before it */
const backTo = (date: string, weekday: number) => add(date, -((weekdayOf(date) - weekday + 7) % 7));

/** First and last day of a rule in one year; null when its table has no such year */
function range(rule: Rule, year: number): [string, string] | null {
  switch (rule.kind) {
    case 'fixed': {
      const start = iso(year, rule.month, rule.day);
      return [start, rule.endDay ? iso(year, rule.endMonth ?? rule.month, rule.endDay) : start];
    }
    case 'weekday': {
      // Day 0 of the next month is the last day of this one; the first of its kind falls on the 1st to the 7th
      const last = backTo(iso(year, rule.month + 1, 0), rule.weekday);
      const date = rule.nth === -1 ? last : add(backTo(iso(year, rule.month, 7), rule.weekday), (rule.nth - 1) * 7);
      return [date, date];
    }
    case 'lastWeek': {
      const sunday = backTo(iso(year, rule.month + 1, 0), 0);
      return [add(sunday, -6), sunday];
    }
    case 'novruzTuesday': {
      // Strictly before 20 March. When the 20th is itself a Tuesday there is no settled rule: the last Tuesday was
      // kept on 13 March in 2012 but on 20 March in 2018. The next such year is 2029: check all four dates then.
      const date = add(backTo(iso(year, 3, 19), TUESDAY), -7 * (rule.before - 1));
      return [date, date];
    }
    case 'table':
      return rule.dates[year] ?? null;
  }
}

/** A day in one year; null when its dates for that year are not known yet */
export function occurrence(day: SpecialDay, year: number): Occurrence | null {
  const dates = range(day.rule, year);
  return dates && { day, start: dates[0], end: dates[1] };
}

/** The whole year in order; days that start together keep the order of `days` */
export const occurrences = (year: number): Occurrence[] =>
  days
    .map((day) => occurrence(day, year))
    .filter((o) => o !== null)
    .sort((a, b) => a.start.localeCompare(b.start));

const length = (o: Occurrence) => between(o.start, o.end);
const solemn = (o: Occurrence) => Number(o.day.tone === 'solemn');

/**
 * Every day that covers this date, the one to show first: a single day before the week or holiday around it, then
 * a solemn day before others. So on 26 February 2028 it is Xocalı, not Ramazan. No day runs over the year's end.
 */
export const daysOn = (date: string): Occurrence[] =>
  occurrences(Number(date.slice(0, 4)))
    .filter((o) => o.start <= date && date <= o.end)
    .sort((a, b) => length(a) - length(b) || solemn(b) - solemn(a));

/** Days that start after this date, up to and including `withinDays` days from it, across the year's end */
export function upcoming(date: string, withinDays: number): (Occurrence & { inDays: number })[] {
  const until = add(date, withinDays);
  const out: (Occurrence & { inDays: number })[] = [];
  for (let year = Number(date.slice(0, 4)); year <= Number(until.slice(0, 4)); year++) {
    for (const o of occurrences(year)) if (o.start > date && o.start <= until) out.push({ ...o, inDays: between(date, o.start) });
  }
  return out;
}

export const dayByKey = (key: string): SpecialDay | undefined => days.find((d) => d.key === key);
