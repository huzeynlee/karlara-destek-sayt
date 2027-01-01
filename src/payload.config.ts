/**
 * Payload CMS: the site's backend and admin panel, inside this Next.js app. The panel's address is
 * /<ADMIN_PATH> when that is set (Vercel → Environment Variables; never in the code, the repository is
 * public), otherwise /admin. The middleware serves it from app/(payload)/admin and answers /admin with 404.
 *
 * - Database: Postgres. Locally `npm run db:local` (scripts/db-local.mjs); in production Neon on Vercel.
 *   Schema changes are pushed automatically in development only; production runs committed migrations
 *   (src/migrations, `npm run payload migrate`), see docs/QALAN-ISLER.md.
 * - Content is translated per field: Azerbaijani is the default, English and Russian fall back to it.
 * - Images: Vercel Blob when BLOB_READ_WRITE_TOKEN is set (production), otherwise .data/media on disk.
 * - The site keeps working without a database: src/lib/content.ts reads Payload only when DATABASE_URI
 *   is set and the collection has content, and otherwise uses the files in src/content.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { az } from '@payloadcms/translations/languages/az';
import { en } from '@payloadcms/translations/languages/en';
import { ru } from '@payloadcms/translations/languages/ru';
import sharp from 'sharp';
import { Users } from './payload/collections/Users.ts';
import { Avatars } from './payload/collections/Avatars.ts';
import { Media } from './payload/collections/Media.ts';
import { News } from './payload/collections/News.ts';
import { Activities, Courses, Events, Faq, History, Partners, Platforms, Projects, Team } from './payload/collections/Content.ts';
import { Submissions } from './payload/collections/Submissions.ts';
import { SocialPosts } from './payload/collections/SocialPosts.ts';
import { Texts } from './payload/collections/Texts.ts';
import { SiteGlobal } from './payload/globals/Site.ts';
import { CalendarGlobal } from './payload/globals/Calendar.ts';
import { editedByField, history, readableArrays } from './payload/fields.ts';

/** Content with a version history (the last 30 saves, each with who saved it); News also has drafts */
const withHistory = new Set(['projects', 'activities', 'courses', 'events', 'partners', 'platforms', 'faq', 'team', 'history', 'texts']);

const dirname = path.dirname(fileURLToPath(import.meta.url));

const adminPath = process.env.ADMIN_PATH?.replace(/^\/+|\/+$/g, '');

export default buildConfig({
  routes: { admin: adminPath ? `/${adminPath}` : '/admin' },
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Karlara Dəstək', icons: [{ rel: 'icon', type: 'image/png', url: '/icon.png' }] },
    // Light and dark: follows the device until someone picks one (top-bar switch, or the account page).
    // The brand colours and glass for both are in app/(payload)/custom.scss
    theme: 'all',
    // The user's profile photo or default avatar in the top bar (no Gravatar: it sent e-mail hashes outside)
    avatar: { Component: '/payload/components/Avatar#Avatar' },
    components: {
      actions: ['/payload/components/ThemeToggle#ThemeToggle'],
      // Large photos are made smaller in the browser before upload (Vercel refuses bodies over ~4.5 MB)
      providers: ['/payload/components/ShrinkUploads#ShrinkUploads'],
      graphics: { Logo: '/payload/components/Brand#Logo', Icon: '/payload/components/Brand#Icon' },
      beforeDashboard: ['/payload/components/Welcome#Welcome'],
      beforeNavLinks: ['/payload/components/NavLinks#NavLinks'],
      // The social media plan: special days ahead and posts by month (payload/social)
      views: { socialMedia: { Component: '/payload/social/SocialView#SocialView', path: '/sosial-media', exact: true, meta: { title: 'Sosial media' } } },
    },
    // The panel's route is the secret ADMIN_PATH, but its files stay in app/(payload)/admin
    importMap: { baseDir: path.resolve(dirname), importMapFile: path.resolve(dirname, 'app/(payload)/admin/importMap.js') },
  },
  // Lists inside forms open collapsed and titled by their own text (payload/fields.ts readableArrays)
  collections: [News, Projects, Activities, Courses, Events, Partners, Platforms, Faq, Media, Team, History, Texts, SocialPosts, Submissions, Users, Avatars].map((c) =>
    withHistory.has(c.slug) ? { ...c, versions: history, fields: readableArrays([...c.fields, editedByField]) } : { ...c, fields: readableArrays(c.fields) },
  ),
  globals: [SiteGlobal, CalendarGlobal].map((g) => ({ ...g, versions: { max: 30 }, fields: readableArrays([...g.fields, editedByField]) })),
  editor: lexicalEditor(),
  // Not used by the site or the panel: one less door open (its routes are removed from app/(payload)/api)
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET || '',
  i18n: {
    supportedLanguages: { az, en, ru },
    fallbackLanguage: 'az',
    // Clearer Azerbaijani for the language tools than Payload's own ("Lokal", "Yerliyə köçürün")
    translations: {
      az: {
        general: {
          locale: 'Dil',
          locales: 'Dillər',
          allLocales: 'Bütün dillər',
          fallbackToDefaultLocale: 'Azərbaycanca mətn götürülür',
          duplicate: 'Dublikat yarat',
          confirmDuplication: 'Dublikatı təsdiqlə',
          duplicateWithoutSaving: 'Saxlamadan dublikat yarat',
          successfullyDuplicated: '{{label}}: dublikat yaradıldı.',
          restoreAsPublished: 'Dərc olunmuş versiya kimi bərpa et',
          aboutToRestoreAsDraft: '{{label}} <1>{{title}}</1> qaralama kimi bərpa olunacaq. Əminsiniz?',
          aboutToRestoreAsDraftCount: '{{count}} {{label}} qaralama kimi bərpa olunacaq.',
        },
        localization: {
          copyToLocale: 'Başqa dilə köçür',
          selectLocaleToCopy: 'Hansı dilə köçürülsün',
          selectLocaleToDuplicate: 'Dublikata daxil olacaq dillər',
          selectedLocales: '(yalnız seçilmiş dillər)',
          copyFromTo: '{{from}} → {{to}}',
          copyTo: 'Köçür',
          copyFrom: 'Haradan',
          cannotCopySameLocale: 'Eyni dilə köçürmək olmaz',
          localeToPublish: 'Dərc ediləcək dil',
        },
        error: {
          localesNotSaved_one: 'Bu dil saxlanılmadı:',
          localesNotSaved_other: 'Bu dillər saxlanılmadı:',
        },
        // The edit page's link to the site (admin.preview in each collection, payload/preview.ts), and
        // clearer wording for drafts and the version history than Payload's own ("Hazırki Layihə",
        // "Uğurla yayımlanmadı" for a successful unpublish, "nəşr" next to "dərc")
        version: {
          preview: 'Saytda bax',
          currentDraft: 'Cari qaralama',
          currentlyPublished: 'Hazırda dərc olunub',
          currentPublishedVersion: 'Hazırkı dərc olunmuş versiya',
          previouslyPublished: 'Əvvəl dərc olunub',
          previouslyDraft: 'Əvvəl qaralama idi',
          publishing: 'Dərc edilir…',
          publishIn: '{{locale}} dilində dərc et',
          publishAllLocales: 'Bütün dillərdə dərc et',
          unpublished: 'Dərc olunmayıb',
          unpublishIn: '{{locale}} dilində dərcdən çıxart',
          unpublishedSuccessfully: 'Dərcdən çıxarıldı.',
          restoreAsDraft: 'Qaralama kimi bərpa et',
          compareVersions: 'Versiyaları müqayisə et',
          draftHasPublishedVersion: 'Qaralama (dərc olunmuş versiyası var)',
        },
      },
      en: { version: { preview: 'View on site' } },
      ru: { version: { preview: 'Открыть на сайте' } },
    },
  },
  localization: {
    locales: [
      { code: 'az', label: 'Azərbaycanca' },
      { code: 'en', label: 'English' },
      { code: 'ru', label: 'Русский' },
    ],
    defaultLocale: 'az',
    fallback: true,
  },
  db: postgresAdapter({
    // DATABASE_URI, or DATABASE_URL as Vercel's Neon integration names it
    pool: { connectionString: process.env.DATABASE_URI || process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // The first administrator comes from ADMIN_EMAIL and ADMIN_PASSWORD (Vercel → Environment Variables),
  // never from the code: the repository is public. Created once, only while there are no users at all;
  // later changes to the password are made in the admin panel, and the variables can then be removed.
  // Locked out (the site sends no e-mail, so "forgot password" cannot help): set ADMIN_PASSWORD to a new
  // password and ADMIN_PASSWORD_RESET to 1, redeploy, sign in, then delete both variables. While the flag
  // is set, every start of the server sets that password again and lifts the lock after failed sign-ins.
  onInit: async (payload) => {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD?.trim(); // a space pasted into Vercel by mistake must not become part of it
    if (!email || !password) return;
    try {
      const { totalDocs } = await payload.count({ collection: 'users', overrideAccess: true });
      if (totalDocs > 0) {
        if (process.env.ADMIN_PASSWORD_RESET !== '1') return;
        let { docs } = await payload.find({ collection: 'users', overrideAccess: true, limit: 1, where: { email: { equals: email } } });
        // ADMIN_EMAIL may have been changed after the first administrator was created: then the reset takes
        // the oldest administrator and gives it this address too, so the owner of the Vercel project gets back in.
        if (!docs[0]) {
          ({ docs } = await payload.find({ collection: 'users', overrideAccess: true, limit: 1, sort: 'createdAt', where: { role: { equals: 'admin' } } }));
        }
        if (!docs[0]) {
          payload.logger.error('ADMIN_PASSWORD_RESET: no administrator found');
          return;
        }
        await payload.update({ collection: 'users', id: docs[0].id, overrideAccess: true, data: { email, password } });
        await payload.unlock({ collection: 'users', overrideAccess: true, data: { email, password } });
        payload.logger.warn(`Administrator password reset from ADMIN_PASSWORD for ${email}: delete ADMIN_PASSWORD_RESET now`);
        return;
      }
      await payload.create({ collection: 'users', overrideAccess: true, data: { email, password, name: 'Administrator', role: 'admin' } });
      payload.logger.info(`First administrator created: ${email}`);
    } catch (error) {
      payload.logger.error({ err: error, msg: 'Could not create the first administrator' });
    }
  },
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // The plugin adds its own media columns (prefix, _objectKey). Insert them even when Blob is off, so the
      // local schema, the migrations and the live database stay the same.
      alwaysInsertFields: true,
      collections: { media: true, avatars: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
});
