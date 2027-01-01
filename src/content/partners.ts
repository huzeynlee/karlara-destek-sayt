import type { PartnerOrg } from './types';
import { S } from './sources';

/**
 * Sponsors and partners of the Association. Every row was checked against the cited pages (web research, 2026-12-15).
 * Memorandum dates are publication dates; the signing dates are not published.
 * No logo files here: logos are uploaded in the admin panel (Tərəfdaşlar). Without one the site shows the initials.
 * `onHome` is also copied to the admin panel by /api/seed, so sponsors carry it too.
 */
export const partnerOrgs: PartnerOrg[] = [
  // Sponsors
  {
    slug: 'nar',
    onHome: true,
    name: '“Nar”',
    group: 'sponsor',
    url: 'https://www.nar.az',
    short: 'Jestdili.az və peşə təlimləri',
    summary: 'Birliyin ən uzunmüddətli dəstəkçisi: Jestdili.az lüğətinin yaradılmasından beynəlxalq mərhələsinə, peşə təlimlərindən pandemiya dövrünün yardımına qədər.',
    highlights: [
      { dateLabel: '2020', text: '1500-ə qədər eşitmə və nitq məhdudiyyətli insana qoruyucu vasitələr' },
      { dateLabel: '2021', text: 'Jestdili.az onlayn lüğətinin hazırlanması və istifadəyə verilməsi' },
      { dateLabel: '2024', text: 'Modelyer-dizayner peşə kursları' },
      { dateLabel: '2025', text: '“Təlim məktəbi”nin yeni mövsümü' },
      { dateLabel: '2026', text: 'Jestdili.az-ın beynəlxalq inkişaf mərhələsi' },
    ],
    status: 'verified',
    sources: [S.azertagPandemic2020, S.azertagJestdili2021, S.trendModelyer, S.trendTelim2025, S.reportIntl2026],
  },
  {
    slug: 'bp',
    onHome: true,
    name: 'bp',
    group: 'sponsor',
    url: 'https://www.bp.com/az_az/azerbaijan/home.html',
    short: 'JestPlus mobil tətbiqi',
    summary: 'Tərəfdaşları ilə birgə işarət dilini öyrədən JestPlus mobil tətbiqini maliyyələşdirib. Tətbiqin məzmununu və metodikasını Birlik hazırlayıb.',
    highlights: [{ dateLabel: '2025', text: 'JestPlus tətbiqinin təqdimatı' }],
    status: 'verified',
    sources: [S.bpJestPlus2025, S.trendJestPlus2025],
  },
  {
    slug: 'riib',
    onHome: true,
    name: 'Regional İnkişaf İctimai Birliyi',
    group: 'sponsor',
    url: 'https://riib.az',
    short: '“Doğma jest dili” qrantı, 2019',
    summary: 'Heydər Əliyev Fondunun Regional İnkişaf İB-si “Sosial layihələr” müsabiqəsində “Doğma jest dili” layihəsini qalib seçərək onun ilk addımını mümkün edib.',
    highlights: [{ dateLabel: '2019', text: '“Doğma jest dili” layihəsinə qrant' }],
    status: 'verified',
    sources: [S.riib2019, S.jdStart2019],
  },

  // Education and science
  {
    slug: 'ada',
    onHome: true,
    name: 'ADA Universiteti',
    group: 'education',
    url: 'https://www.ada.edu.az',
    summary: 'Universitetin İT tələbələri Jestdili.az-ın yeni versiyasını hazırlayıb; JestPlus tətbiqi də burada təqdim olunub.',
    highlights: [
      { dateLabel: '2021', text: 'İşarət dili proqram təminatı layihəsinə dəstək' },
      { dateLabel: '2024', text: 'Jestdili.az-ın yenilənmiş versiyası' },
      { dateLabel: '2025', text: 'JestPlus tətbiqinin təqdimatı' },
    ],
    status: 'verified',
    sources: [S.azertagRenew2024, S.trendJestPlus2025, S.apaTelegramBot],
  },
  {
    slug: 'ada-fondu',
    name: 'ADA Universiteti Fondu',
    group: 'education',
    summary: 'JestPlus mobil tətbiqi layihəsinin təşkilatçısı.',
    highlights: [{ dateLabel: '2024', text: 'JestPlus layihəsinin başlanması' }],
    status: 'verified',
    sources: [S.apaJestPlus2025],
  },

  // State bodies
  {
    slug: 'perm',
    onHome: true,
    name: 'Peşə-əmək Reabilitasiyası Mərkəzi',
    group: 'state',
    url: 'https://sxa.gov.az',
    summary: 'Sosial Xidmətlər Agentliyinin mərkəzi ilə eşitmə və nitq məhdudiyyətli insanların peşə hazırlığı üzrə əməkdaşlıq; kurs iştirakçılarına şəhadətnaməni Mərkəz verir.',
    highlights: [
      { dateLabel: '2024', text: 'Əməkdaşlıq müqaviləsi' },
      { dateLabel: '2026', text: 'JestPlus üzrə maarifləndirmə görüşü' },
    ],
    status: 'verified',
    sources: [S.qhtPerm2024, S.trendPerm2026],
  },
  {
    slug: 'milli-observatoriya',
    name: 'Əmək Bazarı və Sosial Müdafiə Məsələləri üzrə Milli Observatoriya',
    group: 'state',
    url: 'https://obs.gov.az',
    summary: 'İşarət dilini tanıyan proqram təminatı və öyrənmə üçün “Telegram bot” layihəsi; Birlik ekspert dəstəyi verib.',
    highlights: [{ dateLabel: '2021', text: 'Proqram təminatı və “Telegram bot” layihəsi' }],
    status: 'verified',
    sources: [S.apaTelegramBot],
  },

  // Sport
  {
    slug: 'deflimpiya',
    onHome: true,
    name: 'Azərbaycan Deflimpiya Komitəsi',
    group: 'sport',
    url: 'https://deflimpiya.az',
    summary: 'Eşitmə məhdudiyyətli idmançılar üçün əlçatan idman mühitinin yaradılmasına dair memorandum.',
    highlights: [{ dateLabel: '2024', text: 'Əməkdaşlıq memorandumu' }],
    status: 'verified',
    sources: [S.deflimpiyaMemo],
  },
  {
    slug: 'karate',
    name: 'Azərbaycan Milli Karate Federasiyası',
    group: 'sport',
    url: 'https://karate.az',
    summary: 'Eşitmə məhdudiyyətli gənclərin karateyə cəlb olunması üçün “Səssiz Dünya” İB ilə birlikdə üçtərəfli memorandum.',
    highlights: [{ dateLabel: '2020', text: 'Üçtərəfli memorandum' }],
    status: 'verified',
    sources: [S.karateMemo],
  },

  // Public associations
  {
    slug: 'sessiz-dunya',
    name: '“Səssiz Dünya” İctimai Birliyi',
    group: 'ngo',
    summary: 'İşarət dilində danışan idmançılara dəstək göstərən birlik; karate üzrə üçtərəfli memorandumun tərəfi.',
    highlights: [{ dateLabel: '2020', text: 'Üçtərəfli memorandum' }],
    status: 'verified',
    sources: [S.karateMemo],
  },
  {
    slug: 'umid-var',
    onHome: true,
    name: '“Ümid Var” İnklüziv Yaradıcılıq Birliyi',
    group: 'ngo',
    url: 'https://www.instagram.com/umid_var/',
    summary: 'Eşitmə Məhdudiyyətli Şəxslərin II Mədəniyyət Festivalının təşkilatçılarından.',
    highlights: [{ dateLabel: '2026', text: 'II Mədəniyyət Festivalı' }],
    status: 'verified',
    sources: [S.serqqapisiFestival, S.igUmidVarFestival],
  },
  {
    slug: 'xosbext-gelecek',
    name: '“Uşaqların Xoşbəxt Gələcəyi” İctimai Birliyi',
    group: 'ngo',
    summary: 'II Mədəniyyət Festivalının birgə təşkilatçısı.',
    highlights: [{ dateLabel: '2026', text: 'II Mədəniyyət Festivalı' }],
    status: 'verified',
    sources: [S.serqqapisiFestival, S.caliberFestival],
  },
  {
    slug: 'sosial-yardim',
    name: '“Eşitmə və Nitq Məhdudiyyətli Şəxslərə Sosial Yardım” İctimai Birliyi',
    group: 'ngo',
    summary: 'II Mədəniyyət Festivalının birgə təşkilatçısı.',
    highlights: [{ dateLabel: '2026', text: 'II Mədəniyyət Festivalı' }],
    status: 'verified',
    sources: [S.serqqapisiFestival, S.caliberFestival],
  },
];
