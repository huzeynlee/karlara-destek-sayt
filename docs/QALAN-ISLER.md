# Karlara Dəstək saytı: qalan işlər

Son yenilənmə: 01.01.2027. Bu fayl saytın təhvilindən əvvəl görüləcək işlərin siyahısıdır.
Evdə (orijinal `huzeynlee` hesabı ilə) Claude-dan kömək istəyəndə bu faylı ona göstərin.

> **Claude üçün:** işə başlamazdan əvvəl bu faylı bütünlüklə oxu. "Bu gün əlavə olunanlar" nəyin harada olduğunu, "Seçim gələndə" bölməsi isə istifadəçi "X-i seçdik" deyəndə addım-addım nə ediləcəyini göstərir. İstifadəçiyə işi yenidən izah etdirmə. Ümumi qaydalar 5-ci bölmədədir.

## Vəziyyət

- Faza 1–4 bitib: analiz, səhifələrin düzəlişi, tərəfdaşlar və portallar, üç dil (AZ, EN, RU). PR #1 merge olunub, sayt canlıdadır.
- **PR #2 merge olunub** (liquid glass dizaynı): https://github.com/huzeynlee/karlara-destek-sayt/pull/2. İçində:
  - liquid glass dizaynı bütün saytda (şüşə header, kartlar, formalar, footer, əlçatanlıq paneli);
  - iOS tipli seçim linzası menyularda;
  - header mətn ölçüsünə görə özünü uyğunlaşdırır, dil seçimi hər ölçüdə "AZ ⌄" düyməsidir;
  - əlçatanlıq düzəlişləri (rahat oxu, ən böyük mətn, telefon daşmaları);
  - performans düzəlişi: sürüşmə 60fps.
- **PR #3 merge olunub** (backend və admin panel): https://github.com/huzeynlee/karlara-destek-sayt/pull/3.
- **18.12.2026-nın işləri fork-a push edilib, PR hələ açılmayıb:** commit `5c445e1` (+ bu faylın yenilənməsi), `huz3yn/karlara-destek-sayt`, budaq `backend`. Sayta çatması üçün `huz3yn:backend → huzeynlee:main` PR-ı açılmalı və merge olunmalıdır (aşağıda "Evdə ilk iş").

## 0. Evdə ilk iş

1. [x] **Əvvəl PR-ı açıb merge edin** (20.12.2026: PR #4 merge olunub) ki, bu fayl və bugünkü işlər əsas repoya (`huzeynlee`) düşsün. Bunu etməsəniz evdəki kompüterdə köhnə versiya qalır:
   - brauzerdə https://github.com/huz3yn/karlara-destek-sayt → **Contribute → Open pull request** (`huz3yn:backend → huzeynlee:main`), sonra **Merge**;
   - və ya Claude-a deyin: `gh pr create --repo huzeynlee/karlara-destek-sayt --head huz3yn:backend --base main`.
2. [x] Evdəki kompüterdə `git checkout main && git pull`. Claude-a deyin: "`docs/QALAN-ISLER.md`-ni oxu". Merge olunanda Vercel 4 yeni miqrasiyanı bazaya özü tətbiq edir: `site_texts`, `activities_gallery_news`, `submissions_course`, `courses`.
3. [ ] Merge-dən sonra canlı saytda `/api/seed` → "Köçür". Yeni "Sayt yazıları" bazaya düşür. Bu düymə mövcud məzmunun üzərinə **yazmır**: canlı baza 18.12-dən əvvəl doldurulubsa, bunları admin paneldə əl ilə yeniləyin:
   - Fəaliyyətlər → **Təlim**: yeni mətn (peşə təlimləri; kodda `src/content/activities.ts` → `telim`), qalereyaya 4 şəkil (`telim-mektebi-tort`, `telim-mektebi-motorcu`, `telim-mektebi-qrup`, `modelyer-dizayner-telim`), "Əlaqəli layihələr" boş, "Əlaqəli xəbərlər": `telim-mektebi-yekunlari`, `nar-telim-mektebi-yeni-merhele`, `pese-emek-reabilitasiya-merkezi-ile-muqavile`. EN/RU mətni `src/content/i18n/{en,ru}/core.ts`-dədir.
   - Digər fəaliyyətlərin "Əlaqəli xəbərlər"i: İşarət dili → `jestdili-az-iii-merhele-cekilisleri`, `jestdili-az-tam-yenilendi`, `isaret-dili-telegram-bot`; Sosial layihələr → `ii-medeniyyet-festivalindan-goruntuler`, `karate-memorandumu`, `deflimpiya-komitesi-ile-memorandum`; Maarifləndirmə → `itv-sabahin-xeyir-azerbaycan`, `azertac-musahibe-heyder-rehimli`, `deflimpiya-komitesi-dost-tv` (Maarifləndirmənin "Əlaqəli layihələr"i boş).
   - Sayt yazıları → `activities.description` = "Nə edirik" / "What we do" / "Что мы делаем".
4. [ ] Admin → **Kurslar**: real qrupları əlavə edin (bölmə boş başlayır; qrup yoxdursa Dərslər səhifəsi "Hazırda açıq qrup yoxdur" göstərir).

## Bu gün (18.12.2026) əlavə olunanlar: nə, harada

- **Chevir bölməsi** (ana səhifə, Jestdili bölməsindən sonra, ağ fon): `src/components/home/ChevirStory.tsx`, pəncərə `src/components/projects/ChevirPreview.tsx`, Chevir-in öz qeydə alınmış jestləri `ChevirHands.tsx` + `chevirAssets.ts` (uydurma jest yoxdur). "Pilot tərəfdaş olun" → chevirapp.com/#pilot.
- **Hamar sürüşdürmə** (Lenis 1.3.26): `src/components/motion/SmoothScroll.tsx`. Öz sürüşən hissələrdə `data-lenis-prevent`; yana sürüşən sıralarda `data-lenis-prevent-horizontal` (adi `data-lenis-prevent` siçan üstündə olanda səhifəni dayandırır).
- **"Təsdiq gözləyir" qeydləri silindi** (mətnlər admin paneldən yoxlanılacaq).
- **Admin formalarının yazarkən boşalması düzəldi** (`src/middleware.ts`: `kd-gate` kukisi yalnız səhifə yüklənəndə qoyulur).
- **Menyu linzası** bütün brauzerlərdə sadə şüşədir (`NavLens.tsx`, `.kd-lens--plain`); sınma effekti 20.12.2026-da söndürüldü (aşağıda "20.12.2026").
- **Sayt yazıları admin paneldə** (`src/payload/collections/Texts.ts`): bütün interfeys mətnləri AZ/EN/RU. Bazadakı mətn koddakı lüğətdən üstündür (`src/i18n/dictionaries.ts` → `loadEditedTexts`). **Diqqət:** kodda `src/i18n/*.ts` mətnini dəyişəndə bazada köhnə mətn qalırsa saytda köhnəsi görünür, onu admin → Sayt yazıları-da da dəyişin.
- **Kurslar:**
  - admin → Kurslar (`Courses`, `src/payload/collections/Content.ts`); oxuyan: `getCourses`/`getOpenCourses` (`src/lib/content.ts`). Koddakı nümunə qruplar yoxdur, saytda saxta qiymət görünməz.
  - **Dərslər səhifəsi** `/dersler` (`src/app/[locale]/dersler/page.tsx`): hero (qiymət, son qeydiyyat günü, son 7 gündə geri sayım), "Kursun sonunda bacaracaqsınız" (qrupun "Nə öyrənəcəksiniz" siyahısı; istifadəçi təsdiqləyib), "Kimlər üçün", qrup kartları, tünd bağlanış zolağı, suallar. Açıq qrup yoxdursa tünd zolaq "Hazırda açıq qrup yoxdur" yazır.
  - **Ana səhifədə üzən kart** (`CourseFloat.tsx`): kompüterdə kart, telefonda tək sətir; bağlananda 7 gün görünmür.
  - **Qeydiyyat forması** `/qosul?forma=istirak&kurs=<slug>` seçilmiş qrupu göstərir, kurs admin → Müraciətlər-də "Kurs qrupu" sahəsinə yazılır.
- **"Fəaliyyətimiz" açılan menyu** (siçanla hover, planşetdə ilk toxunuş, telefonda ox): içində 4 fəaliyyət, "Dərslər" və "Bütün fəaliyyətlər". Açılan siyahılar şüşədir.
- **Fəaliyyət səhifələri yenidən quruldu** (`src/app/[locale]/fealiyyetimiz/[slug]/page.tsx`): yığcam hero (foto yanda), təkliflər kart kimi, qalereya (tam ekran baxıcı, oxlar, sürüşdürmə), hər fəaliyyətin öz xəbərləri, şəkilli "Digər istiqamətlər", mənbələr səhifənin sonunda. Adminə fəaliyyətlər üçün "Qalereya" və "Əlaqəli xəbərlər" sahələri əlavə olundu. **Təlim** artıq kar insanlar üçün peşə təlimləridir; eşidənlər üçün işarət dili kursları yalnız Dərslər səhifəsindədir.
- **Responsivlik:** 9 səhifə × 320–1440px × 3 dil yoxlandı; planşet düzəlişləri edildi.
- **Rəhbərlik kartları:** 20.12.2026-da 7-ci variant seçildi və Haqqımızda səhifəsinə qoyuldu; `/numune-rehberlik` silindi (aşağıda A).

## 20.12.2026-da əlavə olunanlar

- **Bölmənin adı "İdarə heyəti"** (EN "Board", RU "Правление"): saytda (`t.about.team`), admin paneldə və seed səhifəsində.
- **Admin paneldə İdarə heyətinin fotosu:** üzvün "Foto" sahəsi (`Team.photo`, miqrasiya `20261220_124337_team_photo`). Saytda 4:5 ölçüdə kəsilir (21.12.2026-dan); kəsimi şəklin "Kəsim nöqtəsi" sahəsi dəyişir. Seed Heydər Rəhimlinin müvəqqəti fotosunu da köçürür. Ayrıca "qrup" sahəsi əlavə olunmadı: bölmənin hamısı idarə heyətidir.
- **Admin panelin dili** hər brauzerdə azərbaycancadır (`src/middleware.ts` → `panelRequest`); başqa dil Hesab bölməsindən seçilir və yadda qalır.
- **Telefonda performans** (iPhone videosundakı FPS düşmələri):
  - menyu dairə ilə yox, yumşaq görünmə ilə açılır, sətirlər CSS animasiyası ilə qalxır;
  - toxunma ekranlarında sürüşən şüşədə canlı blur yoxdur (`globals.css` → "Touch screens"), header kapsulu keçidsiz dəyişir;
  - Lenis telefonda işə düşmür;
  - seçim linzası telefonda yalnız sabit zolaqdır (əyri durma və keçiddən sonra qalan ağ zolaq düzəldi).
  
  Kompüterdə telefon emulyasiyası ilə ölçülüb; əsl iPhone-da yoxlanmalıdır.
- **Desktop linza:** mətni əyən sınma effekti söndürüldü, hər brauzerdə sadə şüşə damlasıdır.
- **Lokal iş, baza ilə:** `npm run db:local`, sonra Claude-un `karlara-dev-db` serveri (port 3101, build qovluğu `.next-dev`, `NEXT_DIST_DIR`), beləcə `npm run start` (3100) eyni vaxtda işləyə bilir. Lokal açarlar `.env.local`-dadır (gitə düşmür).
- Videolar (`docs/*.mp4`) gitə düşmür; sifarişçiyə göndərilib.

## 21.12.2026-da əlavə olunanlar

- **İdarə heyəti bölməsinin yeni düzəni** (beş nümunədən "5" seçildi): tünd zolaq, barmaq izi fonu, başlıq ayrıca sətirdə. Geniş ekranda solda profil kartı (vəzifə, ad, iş sahəsi, oxlar və "02 / 08" sayğacı), sağda foto karuseli; kart ilə ortadakı foto eyni xətdən başlayır və eyni hündürlükdədir. Fotonun altında ad və vəzifə yazılır (ortadakı fotoda yox, çünki kart onu deyir; telefonda hamısında), karuselin altında hər şəxs üçün nöqtə. Mənbələr saytda göstərilmir (admin paneldə qalır). Kod: `src/components/people/TeamCarousel.tsx`, `CenterRow.tsx`, CSS `globals.css` → "Board section". Bütün nümunə kodu (`?duzen=`, "Ad Soyad" yer tutanları, seçilməyən düzənlər) silinib.
- **"Karusel bu şəxsdən başlasın"** qeyd qutusu: admin panel → İdarə heyəti → üzv → sağ sütun (`Team.startHere`, miqrasiya `20261221_100949_team_start_here`). Karusel açılanda bu şəxs ortada olur, sıra dəyişmir. Kodda (bazasız versiya) Heydər Rəhimlidə qoyulub.
  - **Canlı saytda bir dəfə əl ilə:** deploy-dan sonra admin paneldə Heydər Rəhimlini açın, bu qutunu işarələyin, yadda saxlayın. Seed mövcud siyahıya toxunmur.
- **Admin paneldə qaranlıq rejim:** yuxarı zolaqdakı ay/günəş düyməsi (`src/payload/components/ThemeToggle.tsx`); seçim edilməyənə qədər panel cihazın rejiminə uyğun açılır, seçim yadda qalır (Hesab səhifəsində "Avtomatik" də var). Rənglər `src/app/(payload)/custom.scss`-də hər iki rejim üçün.
- **Admin panel telefonda:** yuxarı zolaq ekrandan çıxmır (yolda yalnız cari səhifə), "Son dəyişdirildi" sətri sığır, bölmə tabları barmaqla sürüşür, cədvəllər öz kartında sürüşür, səhifə yana sürüşmür, panel kartları bir sütunda.

- **Admin paneldə rahatlıq (8 dəyişiklik):**
  1. Hər redaktə səhifəsində **"Saytda bax"** düyməsi: həmin xəbəri və ya səhifəni saytda, redaktə olunan dildə açır.
  2. **Şəklin kəsim nöqtəsi** rəqəm yazmaqla yox, şəklin üstünə basmaqla seçilir (Şəkillər → şəkil → "Kəsim nöqtəsi"); yanında portret, kvadrat və geniş kəsimlərin görünüşü var. Payload-un şəkli kəsən redaktoru söndürüldü.
  3. Ünvan (slug), sıra və vəziyyət formanın son tabına, **"Ətraflı"**ya köçdü (mənbələrlə birlikdə).
  4. Panelin ana səhifəsində **"Son dəyişikliklər"** (son 6 element) və **"Tərcüməsi yarımçıq"** (EN və ya RU mətni boş olanlar, birbaşa həmin dildə açılır).
  5. **Xəbər siyahısı:** kiçik şəkil sütunu, bölmə üzrə filtr düymələri, ən yeni xəbər yuxarıda, tarixsizlər sonda (saytdakı kimi). Bunun üçün gizli sıralama tarixi və miqrasiya `20261221_111835_news_sort_date` (köhnə yadda qalmış "Tarix" sıralamasını da təmizləyir).
  6. **Müraciətlər:** siyahıda bir kliklə "Baxılıb", müraciətin yuxarısında "Cavab ver" (e-poçt, WhatsApp, zəng).
  7. **Sayt yazıları:** bölmə üzrə filtr düymələri, "Saytda bax" yazının göründüyü səhifəni açır.
  8. **Profil şəkli:** Hesab səhifəsində hər istifadəçi öz şəklini yükləyə və ya 5 avatardan birini seçə bilər (Okean, Barmaq izi, Orbit, Dağlar, Mozaika); yuxarı zolaqda görünür. Şəkillər gizlidir: yalnız sahibi və administrator görür. Miqrasiya `20261221_115050_user_avatars`; canlıda şəkillər Vercel Blob-a gedir.
  9. **Qaralama və dərc vaxtı (xəbərlər):** "Qaralamayı yadda saxla" saytda dəyişiklik etmir, "Dəyişiklikləri dərc et" dərc edir. "Saytda bax" qaralamanı sarı zolaqlı qaralama görünüşündə açır. "Dərc vaxtı" gələcək vaxtdırsa, xəbər o vaxtdan (10 dəqiqəyə qədər gecikmə ilə) görünür.
  10. **Versiya tarixçəsi:** bütün məzmunda (xəbər, layihə, fəaliyyət, kurs, tədbir, tərəfdaş, platforma, sual, idarə heyəti, tarixçə, sayt yazıları, sayt məlumatları) son 30 saxlanış qalır; "Versiyalar" tabından istənilən birinə qayıtmaq olur; "Son dəyişən" kimin saxladığını göstərir.
  11. **Böyük fotolar** yükləmədən əvvəl brauzerdə 2400 px-ə kiçildilir (14.5 MB-lıq test fotosu 1.6 MB oldu) və düz döndərilir; əvvəl 4.5 MB-dan böyük fotolar Vercel-də ümumiyyətlə yüklənmirdi.
  - Miqrasiya `20261221_120710_drafts_history` əl ilə düzəldilib (Payload-un yaratdığı SQL sırası səhv idi); boş bazada irəli və geri sınanıb. Bütün mövcud xəbərlər "dərc olunmuş" qalır.
- **Əyləncəli toxunuşlar** (6 təklifin hamısı seçildi): günün vaxtına görə salam kartı, hər bölmənin öz rəngi, günün ipucu, yavaş hərəkət edən fon işığı, şirin boş siyahılar, toxunuşa cavab verən düymələr (`components/DayGreeting.tsx`, `Welcome.tsx`, `custom.scss` → "Fun touches").
  - Deploy-da miqrasiyalar özü işləyir. Redaktorlardan biri sütunları özü dəyişibsə, yeni şəkil sütunu onda "Sütunlar" menyusundan açılır.

## 01.01.2027-də əlavə olunanlar

- **Şəkil redaktoru** (`src/payload/components/image-editor/`): Şəkillər və profil şəkli səhifəsində "Şəkli redaktə et": kəsmək (hazır nisbətlər, o cümlədən story 9:16), çevirmək, güzgü, düzləndirmək, işıq, kontrast, rəng, istilik. "Bu şəkli dəyiş" saytda həmin şəklin olduğu hər yerə təsir edir, "Yeni şəkil kimi saxla" əslinə toxunmur. Kəsim nöqtəsi şəkillə birlikdə köçür.
- **Sosial media bölməsi** (`/sosial-media`, `src/payload/social/`): "Bu həftə", yaxınlaşan günlər, aylıq plan (paylaşımlar və story-lər), vəziyyət, mətni köçürmək. İllik plan koddadır (`social/plan/q1–q4.ts`, 201 ideya), bir düymə ilə istənilən ilə əlavə olunur, ikinci dəfə basanda təkrarlanmır.
- **Özəl günlər təqvimi** (`src/payload/calendar/days.ts`, 41 gün, mənbələri ilə). Ramazan və Qurbanın rəsmi tarixi fərqli olsa, paneldə **Təqvim**-dən düzəldilir: tema, xatırlatma və paylaşılmamış postlar yeni tarixə keçir. 2029-dakı çərşənbə tarixləri o il yoxlanmalıdır.
- **30 gün üçün panel teması** (`src/payload/season/`, `styles/season-*.scss`). Özü başlayır, özü bitir; baxmaq üçün panelin ünvanına `?kd-tema=novruz` (günün açarı). Matəm günlərində təbrik sözü və arxa fonda hərəkət yoxdur.
- **Tərəfdaşlar bir yerdən idarə olunur:** ad, loqo, qrup ("Şirkətlər" yenidir), "Ana səhifədə göstər", "Haqqımızda səhifəsində göstər", "Saytda gizlət". Ana səhifə, /terefdaslar, /haqqimizda və layihə səhifələri eyni siyahını oxuyur. Hər dilin adı ayrıca dəyişdirilir; xəbər və tarixçə mətnlərinin içindəki adlar özü dəyişmir.
- **Saytda:** "Missiyamız" yazısı böyüdü, kart üzərinə gələndə ox görünür, "Chevir-ə keçin" düyməsi Jestdili düyməsinin şüşə dizaynındadır, klaviatura fokusu şüşə düymə və kartlarda da görünür.
- **Tarix sahələri** rəqəmlə yazılır (`14.01.2027 12:30`, `5.3.2027`): ay adı ilə yazılan tarix səhvən 1 yanvar kimi yadda qalırdı (`typedDate`, `src/payload/fields.ts`).
- Miqrasiya `20270101_141130_panel_yenilikleri` (nüsxə bazada irəli, geri və yenidən irəli sınanıb).
  - **Sonrakı miqrasiya lazımdır:** layihələrdə əl ilə yazılmış tərəfdaş adları hələ bazada qalır, çünki deploy zamanı köhnə versiya onları oxuyur. Bu versiya canlıya çıxandan sonra siyahıdakı tərəfdaşla üst-üstə düşən `projects_partners` sətirləri silinməlidir; o vaxta qədər tərəfdaşın adı dəyişsə, layihə səhifəsində iki dəfə görünər.
  - **Canlıda bir dəfə əl ilə:** `/sosial-media` → "İllik planı əlavə et (2027)"; bp və AzeriCard-ı "Şirkətlər" qrupuna keçirmək; loqoları yükləmək.

## Seçim gələndə nə edilməli

### A. İdarə heyəti karuseli: edildi (20–21.12.2026), qalanlar

Seçim: 20.12-də **7, mərkəzdəki kart önə çıxır**; 21.12-də bölmə **düzən 5**-ə keçdi (yuxarıda "21.12.2026-da əlavə olunanlar"). Haqqımızda səhifəsində (`src/app/[locale]/haqqimizda/page.tsx`) `TeamCarousel` və `CenterRow` (`src/components/people/`). Yan fotoya klik onu ortaya gətirir, siçanla sürükləmək olur. CSS: `globals.css` → "Leadership carousel" və "Board section".

Qalanlar:
1. [ ] **Heydər Rəhimlinin vəzifəsini təsdiqləyin:** saytda "Sədr müavini", İctimai TV kadrında isə "Karlara Dəstək İctimai Birliyinin sədri" yazılıb.
2. [ ] **Fotolar:** Heydər Rəhimlinin fotosu müvəqqətidir (AZƏRTAC müsahibəsindən, `public/media/rehberlik/heyder-rehimli-azertac.jpg`, kodda `src/content/site.ts` → `team[].photo`). Birliyin öz fotosu ilə əvəz edin. Kamran Abasovun fotosu yoxdur (baş hərflər görünür).
3. [x] **Admin paneldə foto sahəsi** (20.12.2026): İdarə heyəti → üzv → "Foto". "Qrup" sahəsi lazım olmadı: bölmənin adı artıq "İdarə heyəti"dir.
4. [ ] İdarə heyətinin üzvləri (ad, vəzifə, iş sahəsi, foto) gələndə admin paneldən əlavə edin: karusel 10+ nəfərə hazırdır. Hazırda 2 nəfər var, ona görə geniş ekranda karuselin sağı boş qalır; üzvlər əlavə olunanda dolacaq.
5. [ ] Canlı saytda Heydər Rəhimlidə "Karusel bu şəxsdən başlasın" qutusunu işarələyin (yuxarıda).

### B. Kurslar
- Real qruplar admin → Kurslar-a yazılır (tarix, qiymət, yer sayı, "Nə öyrənəcəksiniz" 3 mövzu).
- **WhatsApp nömrəsi:** qrupda boş qalsa saytın WhatsApp-ı işlədilir, bu isə Jestdili.az-ın nömrəsidir (+994 55 999 88 77). Kurslar üçün başqa nömrə varsa, hər qrupa yazılsın.
- **Dərslər hero fotosu:** indi `NM.rusEviSign` (Jestdili təqdimatı, dərs deyil): `src/app/[locale]/dersler/page.tsx` → `const photo`. Real dərs fotosu gələndə dəyişin (ən yaxşısı: Sayt məlumatları → Səhifə şəkilləri-nə yeni sahə).

### C. Jestdili.az-ın yenilənməsi (ayrıca layihə)
Jestdili.az "Karlara Dəstək" brendinin məhsulu kimi görünməlidir (birəbir surət yox). Bunun üçün hazırlanmış prompt `docs/jestdili-yenilenme-promptu.md`-dədir. Jestdili.az-ın kodu bu repoda deyil.


## 1. Evdə görüləcəklər

- [x] **PR #2-ni merge edin.** Fork-dan gələn PR-da Vercel əvvəlcədən önizləmə (preview) qurmur, ona görə yoxlama merge-dən sonra olur. Deploy uğursuz olsa, canlı sayt dəyişmir: Vercel əvvəlki işlək versiyanı saxlayır. Merge-dən sonra Vercel → Deployments bölməsində build-in uğurlu olduğuna baxın.
- [ ] **Brauzerdə yoxlayın:** ana səhifə, menyu, dil seçimi, telefonda burger menyu, sol aşağıdakı əlçatanlıq paneli.
- [ ] **Vercel planı.** Vercel-in pulsuz Hobby planı qaydalara görə yalnız şəxsi və qeyri-kommersiya istifadə üçündür. Qeyri-kommersiya təşkilatları üçün ayrıca bənd yoxdur. Vercel dəstəyinə yazıb Birliyin saytı üçün Hobby planının uyğun olduğuna yazılı təsdiq alın. Təsdiq olmasa, Pro plana keçmək lazımdır (aylıq ödəniş; qiyməti vercel.com/pricing-də).
- [ ] EN və RU mətnlərinə baxın. Backend qoşulandan sonra məzmun mətnləri admin paneldən (dil menyusu ilə) düzəldilir; interfeys mətnləri və backend-dən əvvəlki vəziyyət üçün fayllar:
  - interfeys (menyu, düymələr, formlar): `src/i18n/en.ts`, `src/i18n/ru.ts`
  - əsas məzmun: `src/content/i18n/en/core.ts`, `src/content/i18n/ru/core.ts`
  - xəbərlər: `src/content/i18n/en/news.ts`, `src/content/i18n/ru/news.ts`
  - dəyişiklikdən sonra yoxlama: `node scripts/check-i18n.mjs`
- [ ] Rəsmi mənbə ilə tutuşdurulmamış adlar:
  - rus yazılışı: Рахиля Гасратова, Джошгун Алиев;
  - rəsmi EN/RU adları: Peşə-əmək Reabilitasiyası Mərkəzi, Əmək Bazarı və Sosial Müdafiə üzrə Milli Observatoriya, ADA Universitetinin İT fakültəsi;
  - Nar-ın «Təlim Məktəbi» proqramının rusca adı.

## 2. Backend və admin panel

**Hazırdır: PR #3** (`huz3yn/backend` budağı). Seçilən yol: **Payload CMS**. Bu CMS elə Next.js layihəsinin içində işləyir. Məlumat **Neon Postgres**-də saxlanır (pulsuz plan: 1 GB), şəkillər **Vercel Blob**-da. Domendən başqa heç nə almaq lazım deyil; yeganə şərt Vercel planıdır, 1-ci bölməyə baxın.

**Admin paneldə idarə olunanlar** (`/admin`):
- xəbərlər, layihələr, fəaliyyətlər, tədbirlər, tərəfdaşlar, platformalar, suallar, şəkillər;
- **Kurslar:** işarət dili kurslarının qrupları. Bu bölmə evdə boş başlayır, nümunə qruplar köçürülmür: real qrupları paneldə özün əlavə edirsən. Qrup olmayanda Dərslər səhifəsi "Hazırda açıq qrup yoxdur" yazır.
- **Sayt yazıları:** menyu, düymələr, başlıqlar, forma mətnləri və s. (318 mətn, üç dildə; {…} içindəki dəyişən yerləri panel qoruyur);
- rəhbərlik və tarixçə;
- "Sayt məlumatları": ad, missiya, dəyərlər, əlaqə kanalları, ofis ünvanı və səhifə şəkilləri (ana səhifə hero və digərləri);
- formalardan gələn müraciətlər.

Hər mətn üç dildədir. Tərcümə olmayan dil saytda azərbaycanca göstərilir. Ünvan (slug) başlıqdan avtomatik yaranır, tarixlər təqvimdən seçilir. Rollar: administrator və redaktor.

**Baza qoşulmayana qədər sayt indiki kimi işləyir.** Ona görə merge etmək təhlükəsizdir: yeni məzmun bazadan, baza yoxdursa koddakı fayllardan gəlir.

### Evdə ediləcəklər, bu sıra ilə

PR #2 (dizayn) artıq merge olunub. Bu addımlar backend PR-ı üçündür.

1. [ ] **Vercel → layihə → Storage → Create Database → Neon (Postgres).** Pulsuz planı seçin və layihəyə qoşun. Vercel `DATABASE_URL` dəyişənini özü əlavə edir.
2. [ ] **Vercel → Storage → Create → Blob.** Layihəyə qoşun; `BLOB_READ_WRITE_TOKEN` özü əlavə olunur.
3. [ ] **Vercel → Settings → Environment Variables** (Production və Preview üçün):
   - `PAYLOAD_SECRET`: uzun təsadüfi açar. Yaratmaq üçün: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `ADMIN_EMAIL`: ilk administratorun e-poçtu;
   - `ADMIN_PASSWORD`: ilk administratorun parolu (güclü olsun);
   - `ADMIN_PATH`: admin panelin gizli ünvanı, məsələn `idare-7k3pq9` (kiçik hərf, rəqəm, "-"; təxmin edilməyən bir şey seçin). Bu ünvanı bilməyən `/admin` yazanda "Səhifə tapılmadı" görür.

   Parolu heç vaxt koda yazmayın: repo açıqdır (public).
4. [ ] **Backend PR-ı merge edin.** Vercel build zamanı bazada cədvəlləri özü yaradır (`scripts/build.mjs` → `payload migrate`). Build-in uğurlu olduğuna Vercel → Deployments bölməsindən baxın.
5. [ ] **Admin panelə girin:** admin panel `saytın-ünvanı/<ADMIN_PATH>` ünvanındadır (məsələn `https://karlaradestek.vercel.app/idare-7k3pq9`). `/admin` heç vaxt açılmır, sizin üçün də. 3-cü addımdakı e-poçt və parolla daxil olun; hesab sayt ilk açılanda avtomatik yaradılır. Bu ünvanı əlfəcinlərə (bookmark) əlavə edin.
6. [ ] **Saytın ünvanında `/api/seed` səhifəsini açın və "Köçür" düyməsinə basın.** Bütün indiki məzmun və şəkillər üç dildə panelə köçür. Təkrar basmaq təhlükəsizdir.
7. [ ] **Parolu dəyişin:** paneldə sağ yuxarıda hesab → parol. Sonra `ADMIN_PASSWORD`-u Vercel-dən silə bilərsiniz.
8. [ ] **Digər istifadəçiləri əlavə edin:** İstifadəçilər → Yeni. Rol: Redaktor (məzmun) və ya Administrator.

**Təhlükəsizlik:**
- Admin panel yalnız gizli ünvanda işləyir: `/admin` hamıya, o cümlədən administratora, "Səhifə tapılmadı" göstərir. Payload-un API-si yalnız gizli ünvanı açmış brauzerə cavab verir.
- 5 səhv parol cəhdindən sonra hesab 15 dəqiqəlik kilidlənir.
- Giriş 8 saat sonra bitir; panel istifadə olunduqca uzanır.
- Giriş kukisi yalnız HTTPS ilə göndərilir. Admin səhifələri axtarış sistemlərində görünmür.

Gizli ünvanı və parolu yalnız etibar etdiyiniz şəxslərlə bölüşün. Ünvan yayılarsa, Vercel-də `ADMIN_PATH`-u dəyişib yenidən deploy edin: köhnə ünvan və köhnə icazələr işləməz olur.

Problem olarsa: deploy uğursuz olsa, canlı sayt dəyişmir, Vercel əvvəlki işlək versiyanı saxlayır. Bu faylı və Vercel-dəki xəta mətnini Claude-a göstərin.

### Texniki qeydlər (Claude üçün)

- Lokal iş: `npm run db:local` (Postgres 17, `.data/pg`) və `npm run dev`. Dəyişənlər üçün `.env.example`-ə baxın.
- Kolleksiyada sahə dəyişəndə: `npm run migrate:create <ad>`. Yaranan fayl `src/migrations`-a düşür və commit olunur. Vercel build zamanı tətbiq edir.
- Payload CLI `--disable-transpile` ilə işləyir: Node-un öz TypeScript dəstəyi. Payload-un tsx yükləyicisi Node 26-da undici ilə sınır.

## 3. Sizdən gözlənilən məlumat

- [ ] **Domen.** İndi sayt karlaradestek.vercel.app ünvanındadır; canonical, sitemap və paylaşım linkləri bu ünvanı avtomatik götürür. karlaradestek.org qumar saytına yönləndirir, istifadə olunmur. Domen alınanda Vercel-də qoşulur və `NEXT_PUBLIC_SITE_URL=https://...` yazılır.
- [ ] **Google Search Console:** domen gələndən sonra sayt qeydiyyatdan keçirilir və `sitemap.xml` göndərilir.
- [ ] **Formlar:** backend qoşulandan sonra müraciətlər admin paneldə (Müraciətlər) saxlanır, webhook məcburi deyil. Əlavə olaraq e-poçta və ya Google Sheets-ə də getsin istəsəniz: `FORMS_WEBHOOK_URL` (və lazım olsa `FORMS_WEBHOOK_TOKEN`).
- [ ] **Admin istifadəçilər:** paneldə kimlər işləyəcək (ad, e-poçt, rol).
- [ ] **Chevir:** Heydər Rəhimlinin layihədəki rolu (açıq mənbələrdə yoxdur; "təsisçi" yazılmayıb). Admin paneldə Platformalar → Chevir → "İnsanlar və rolları".
- [ ] **Ofis ünvanı:** admin paneldə Sayt məlumatları → Əlaqə → Ofis ünvanı. Ünvan yazılanda Əlaqə səhifəsində xəritə görünür.
- [ ] **@jestdili.az Instagram hesabının** onlara aid olduğunun təsdiqi.
- [ ] **Loqolar:** saytın loqosunun böyük faylı (indi yalnız 150 px var; 512 px ikon üçün lazımdır), Nar və bp loqoları.

## 4. Yoxlama (texniki)

- [ ] Səhv xəbər/layihə ünvanı (`/xeberler/olmayan`) 404 əvəzinə 200 qaytarır. Səbəb `src/app/[locale]/loading.tsx`-dir.
- [ ] Xəta səhifəsi (`src/app/[locale]/error.tsx`): dizayn və üç dildə mətn.
- [ ] Son əlçatanlıq yoxlaması: klaviatura ilə gəzmək və ekran oxuyucu etiketləri. Ölçülər, rejimlər və kontrast 16.12.2026-da yoxlanıb.
- [ ] Domen və webhook qurulandan sonra canlı saytda formların və paylaşım şəklinin yoxlanması.
- [ ] Safari və Firefox-da baxış. Yalnız Edge/Chrome-da (Chromium) yoxlanıb. Əsl iPhone-da menyunun və sürüşmənin axıcılığına baxın.

## 5. Ümumi qaydalar (Claude üçün)

- **Commit/push yalnız istifadəçi deyəndə.** Fork `huz3yn` → PR `huzeynlee`. Repo açıqdır: parol, gizli admin ünvanı (`ADMIN_PATH`), açarlar heç vaxt koda yazılmır (yalnız Vercel env və `.env.local`).
- **İstənməyən element əlavə etmə.** Öz təklifini ayrıca soruş (məs. telefonda yapışqan qeydiyyat düyməsi istifadəçi istəmədən əlavə edilib, silinib).
- "məncə" / "fikrimcə" ilə yazılan mesaj = əvvəl ekspert fikri, sonra təsdiq; digər mesajlar = birbaşa tapşırıq.
- Seçim nümunələrini skrinşot yox, canlı və ya interaktiv göstər (istifadəçi skrinşotla seçim etmək istəmir).
- Məlumat yalnız `src/lib/content.ts` getter-lərindən; yeni mətnlər `src/i18n` və ya `src/content`-ə (komponentdə hard-code yox). EN/RU tərcüməni Claude edir, mənaca.
- Azərbaycan İşarət Dilinin jestlərini uydurma və çəkmə. karlaradestek.org-a link vermə (qumar saytına yönləndirir). Heydər Rəhimlinin Chevir-dəki rolunu ("təsisçi" və s.) yazma.
- Yalnız transform/opacity animasiyası; hərəkəti azaltma rejiminə hörmət.
- Lokal: `npm run db:local` (Postgres 5433, kompüter yenidən başlayanda dayanır) + `npm run dev` (3100). Kompüterdə RAM azdır: bir brauzer, ağır yoxlamalar ardıcıl.
- Lokal baza dev rejimində "push" ilə sinxronlaşır: lokalda `npm run migrate` işə salma (data itkisi soruşur); yeni sahə üçün yalnız `migrate:create`, production özü tətbiq edir.
