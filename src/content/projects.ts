import type { Project } from './types';
import { S } from './sources';
import { M, festivalGallery } from './media';

export const projects: Project[] = [
  {
    slug: 'dogma-jest-dili',
    title: 'Doğma Jest Dili',
    subtitle: 'Jestdili.az: Azərbaycan İşarət Dilinin onlayn lüğəti',
    summary:
      'Azərbaycan dilində ilk onlayn jest dili lüğəti. Eşitmə və nitq məhdudiyyətli insanlar, onların yaxınları və işarət dilini öyrənmək istəyən hər kəs üçün pulsuz.',
    body: [
      '“Doğma jest dili” layihəsi 2019-cu ildə Heydər Əliyev Fondunun “Regional İnkişaf” İctimai Birliyinin “Sosial layihələr” müsabiqəsində qalib elan edilib. “Karlara Dəstək” İctimai Birliyinin təqdim etdiyi layihənin məqsədi eşitmə və nitq məhdudiyyətli insanların əmək fəaliyyətinə qoşulma imkanını artırmaq və ətrafdakılarla ünsiyyətini asanlaşdıran jest dili lüğəti yaratmaq idi.',
      'Lüğətin elmi-metodik düzgünlüyünü təmin etmək üçün bir neçə qurumun mütəxəssislərindən ibarət işçi qrup yaradılıb. “Nar”ın maliyyə dəstəyi ilə hazırlanan veb-saytda sözlərin jestləri video, şəkil və izahedici mətnlərlə göstərilir.',
      '2024-cü ildə ADA Universitetinin İnformasiya Texnologiyaları fakültəsinin tələbələri saytın dizaynını və axtarış sistemini yeniləyib. Yeni versiyada 4000 sözün video tərcüməsi və gündəlik həyatda işlənən 500 cümlə nümunəsi təqdim olunub.',
      'Birlik layihənin ideya müəllifi, əsas icraçısı və inkişaf istiqamətlərini müəyyən edən tərəfdir: söz və ifadələrin seçilməsi, çəkilişlərin təşkili və məzmun bazasının genişləndirilməsi onun koordinasiyası ilə aparılır.',
    ],
    period: '2019 – bu gün',
    projectStatus: 'davam edir',
    flagship: true,
    role: 'İdeya müəllifi və əsas icraçı',
    partnerOrgs: ['nar', 'ada', 'riib'],
    partners: [],
    cover: M.jestdiliNar,
    gallery: [],
    externalUrl: 'https://jestdili.az/az',
    facts: [
      { value: '3 266', label: 'söz lüğətdə', source: S.jdHome },
      { value: '45', label: 'mövzu kateqoriyası', source: S.jdHome },
      { value: '32', label: 'hərf barmaq əlifbasında', source: S.jdHome },
      { value: '500', label: 'gündəlik cümlə nümunəsi (2024 yenilənməsi)', source: S.jdRenew2024 },
    ],
    milestones: [
      {
        date: '2019-12-16', dateLabel: 'Dekabr 2019',
        title: 'Layihəyə start verildi',
        text: '“Doğma jest dili” RİİB-in “Sosial layihələr” müsabiqəsinin qalibi kimi icraya başladı.',
        source: S.jdStart2019,
      },
      {
        date: '2021-03-05', dateLabel: 'Mart 2021',
        title: '“Nar” dəstəyə qoşuldu',
        text: '“Nar”ın maliyyə dəstəyi ilə təxminən 3000 sözün jest dilində tərcüməsini göstərəcək veb-saytın hazırlanmasına başlandı.',
        source: S.jdNar2021,
      },
      {
        date: '2021-06-18', dateLabel: 'İyun 2021',
        title: '3000-dən çox söz',
        text: 'Üç ayda 3000-dən çox söz və söz birləşməsinin izahedici mətnləri, şəkilləri və videoları sayta yerləşdirildi.',
        source: S.jdProgress2021,
      },
      {
        date: '2022-12-20', dateLabel: 'Dekabr 2022',
        title: 'İki mükafat',
        text: 'Jestdili.az “NETTY 2022” milli internet mükafatına (“Elm, Təhsil və İnnovasiyalar”) və IPRA-nın “Qızıl Dünya Mükafatı”na layiq görüldü.',
        source: S.jdAwards2022,
      },
      {
        date: '2024-02-15', dateLabel: 'Fevral 2024',
        title: 'Tam yenilənmə',
        text: 'ADA Universiteti ilə birgə yenilənən sayt 4000 sözün video tərcüməsi və 500 cümlə nümunəsi ilə istifadəyə verildi.',
        source: S.jdRenew2024,
      },
      {
        date: '2026-06-25', dateLabel: 'İyun 2026',
        title: 'III mərhələ çəkilişləri',
        text: '“Nar”ın maliyyə dəstəyi ilə layihənin III mərhələsi üzrə yeni maarifləndirici videolar çəkildi.',
        source: S.igJestdili3,
      },
    ],
    status: 'verified',
    sources: [S.jdStart2019, S.jdNar2021, S.jdRenew2024, S.jdPartnerKD, S.igJestdili3],
  },
  {
    slug: 'ii-medeniyyet-festivali',
    title: 'II Mədəniyyət Festivalı',
    subtitle: 'Eşitmə Məhdudiyyətli Şəxslərin II Mədəniyyət Festivalı',
    summary:
      '100-ə yaxın eşitmə məhdudiyyətli uşaq və gənc Akademik Rus Dram Teatrının səhnəsində musiqi, rəqs və səhnə sənəti nümayiş etdirdi.',
    body: [
      'Festival 4 iyun 2026-cı ildə Akademik Rus Dram Teatrında keçirilib. Təşkilatçılar sırasında “Ümid Var” İnklüziv Yaradıcılıq Birliyi olub; tədbir Mədəniyyət Nazirliyi və Elm və Təhsil Nazirliyinin rəsmi dəstəyi ilə təşkil edilib.',
      'Eşitmə məhdudiyyətli ifaçılar tanınmış sənətçilərlə eyni səhnəni bölüşüb. Proqramda “Paris Notr-Dama ithaf” tamaşasından bir hissə ilk dəfə jest dili müşayiəti ilə nümayiş olunub.',
      '“Karlara Dəstək” İctimai Birliyi festivalda iştirak edib. Birliyin sədr müavini Heydər Rəhimli festivalın məqsədləri barədə İctimai Televiziyada danışıb, festival günü isə AZƏRTAC-a müsahibə verib.',
    ],
    period: '4 iyun 2026',
    projectStatus: 'iştirak',
    role: 'İştirakçı təşkilat',
    partnerOrgs: ['umid-var'],
    partners: [],
    cover: M.festivalStage,
    gallery: festivalGallery,
    facts: [
      { value: '100-ə yaxın', label: 'eşitmə məhdudiyyətli uşaq və gənc ifaçı', source: S.igUmidVarFestival },
    ],
    milestones: [],
    status: 'verified',
    sources: [S.igFestival, S.igItv, S.igUmidVarFestival, S.azertag],
  },
];
