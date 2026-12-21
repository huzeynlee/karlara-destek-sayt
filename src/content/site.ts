import type { ContactChannel, Person } from './types';
import { S } from './sources';

export const site = {
  name: 'Karlara Dəstək',
  legalName: '“Karlara Dəstək” İctimai Birliyi',
  englishName: 'Support For The Deaf',
  shortName: 'Karlara Dəstək İB',
  // On Vercel the production address is filled in automatically when NEXT_PUBLIC_SITE_URL is not set
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3100'),

  /** Verified: Instagram bio, 2026-12-12 */
  mission: 'Eşitmə məhdudiyyətli şəxslərin sosial və mədəni inteqrasiyasına dəstək',
  /** Verified: Instagram bio lists exactly these four areas */
  focusAreas: ['İşarət dili', 'Təlim', 'Sosial layihələr', 'Maarifləndirmə'],
  /** Verified: line printed on the organization's 2026 festival post template */
  socialLine: 'Birlikdə eşidirik, birlikdə güclüyük!',
  /**
   * Proposed primary message (needs approval). Azerbaijani rendering of
   * "Different ways of communicating. Equal opportunities to belong."
   */
  message: 'Ünsiyyətin yolu fərqli ola bilər. Cəmiyyətdə yerimiz bərabərdir.',

  /** Proposed narrative for the home page and About, needs approval */
  narrative:
    'Biz eşitmə məhdudiyyətli insanlara kömək gözləyən tərəf kimi baxmırıq. Onlar öz dili, istedadı və planları olan həmvətənlərimizdir. Bizim işimiz ünsiyyətin önündəki maneələri götürməkdir: lüğət yaratmaq, səhnə açmaq, ekranda danışmaq.',

  /** Proposed, needs approval */
  vision:
    'Eşitmə məhdudiyyətli insanların təhsildə, mədəniyyətdə, idmanda və peşə həyatında bərabər iştirak etdiyi, Azərbaycan İşarət Dilinin hər yerdə tanındığı və anlaşıldığı cəmiyyət.',

  /** Proposed brand pillars, needs approval */
  values: [
    { title: 'İnsan ləyaqəti', text: 'Eşitmə məhdudiyyətli insanlar mərhəmət obyekti deyil. Biz onları öz həyatının müəllifi kimi təqdim edirik.' },
    { title: 'Bərabər imkan', text: 'Təhsil, iş, mədəniyyət və idmana çıxış eşitmə qabiliyyətindən asılı olmamalıdır.' },
    { title: 'Maneəsiz ünsiyyət', text: 'İşarət dili tam hüquqlu dildir. Onu öyrənmək və istifadə etmək hər kəs üçün əlçatan olmalıdır.' },
    { title: 'Təhsil və inkişaf', text: 'Lüğətlər, video materiallar və təlimlər insanların öz imkanlarını genişləndirməsinə xidmət edir.' },
    { title: 'Sosial inklüziya', text: 'Səhnədə, ekranda və ictimai həyatda eşitmə məhdudiyyətli insanların səsi görünməlidir.' },
  ],

  socials: [
    { label: 'Instagram', handle: '@karlaradestek.az', href: 'https://www.instagram.com/karlaradestek.az/' },
    { label: 'Jestdili.az Instagram', handle: '@jestdili.az', href: 'https://www.instagram.com/jestdili.az/' },
  ],

  /** The official domain karlaradestek.org currently redirects to an unrelated gambling site. Do not link it. */
  domainWarning: true,
} as const;

export const contactChannels: ContactChannel[] = [
  {
    kind: 'instagram',
    label: 'Instagram',
    value: '@karlaradestek.az',
    href: 'https://www.instagram.com/karlaradestek.az/',
    owner: 'birlik',
    status: 'verified',
    sources: [S.igProfile],
  },
  {
    kind: 'web',
    label: 'Jestdili.az platforması',
    value: 'jestdili.az',
    href: 'https://jestdili.az/az',
    owner: 'jestdili',
    status: 'verified',
    sources: [S.jdHome],
  },
  {
    kind: 'phone',
    label: 'Telefon',
    value: '+994 70 888 83 33',
    href: 'tel:+994708888333',
    owner: 'jestdili',
    status: 'verified',
    sources: [S.jdHome],
  },
  {
    kind: 'whatsapp',
    label: 'WhatsApp',
    value: '+994 55 999 88 77',
    href: 'https://wa.me/994559998877',
    owner: 'jestdili',
    status: 'verified',
    sources: [S.jdHome],
  },
  {
    kind: 'email',
    label: 'E-poçt',
    value: 'info@jestdili.az',
    href: 'mailto:info@jestdili.az',
    owner: 'jestdili',
    status: 'verified',
    sources: [S.jdHome],
  },
];

/**
 * Physical address: not published by the organization in any source checked on 2026-12-12.
 * Fill this in to show the address block and the map on /elaqe.
 */
export const address: null | {
  street: string;
  district: string;
  city: string;
  lat: number;
  lng: number;
} = null;

export const team: Person[] = [
  {
    name: 'Kamran Abasov',
    role: 'İctimai Birliyin sədri',
    note: 'Jestdili.az layihəsinin rəhbəri',
    status: 'verified',
    sources: [S.jdNar2021, S.jdHome],
  },
  {
    name: 'Heydər Rəhimli',
    role: 'Sədr müavini',
    note: 'Jestdili.az layihəsinin koordinatoru',
    // Temporary: from the AZƏRTAC interview, until the Association sends its own portrait
    photo: { src: '/media/rehberlik/heyder-rehimli-azertac.jpg', width: 480, height: 600, alt: 'Heydər Rəhimli', focus: '50% 28%' },
    startHere: true,
    status: 'verified',
    sources: [S.igAzertag, S.azertag, S.jdHome],
  },
];

// Partners and sponsors live in partners.ts.
