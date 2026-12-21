import type { GeneratePreviewURL } from 'payload';

/**
 * "Saytda bax" (View on site) button on every edit page (collection and global admin.preview): where the
 * document shows on the site, in the language being edited (AZ unprefixed, /en and /ru prefixed). Relative
 * addresses, so the button works on any domain. null hides the button (e.g. a new item without an address).
 */
const prefix = (locale?: string) => (locale && locale !== 'az' ? `/${locale}` : '');

export const previewAt = (path: string | ((doc: Record<string, unknown>) => string | null)): GeneratePreviewURL =>
  (doc, { locale }) => {
    const p = typeof path === 'function' ? path(doc) : path;
    return p == null ? null : `${prefix(locale)}${p || '/'}`;
  };

/** Item pages (/xeberler/<slug>) and anchors on a list page (/terefdaslar#<slug>) */
export const previewSlug = (base: string, sep: '/' | '#' = '/') =>
  previewAt((doc) => (typeof doc.slug === 'string' && doc.slug ? `${base}${sep}${doc.slug}` : null));

/** Site texts: the page their section belongs to (the first part of the key) */
const textPages: Record<string, string> = {
  about: '/haqqimizda',
  activities: '/fealiyyetimiz',
  projects: '/layiheler',
  partners: '/terefdaslar',
  news: '/xeberler',
  courses: '/dersler',
  contact: '/elaqe',
  joinPage: '/qosul',
  forms: '/qosul',
};
export const textPage = (group: unknown) => (typeof group === 'string' && textPages[group]) || '/';

/** Items with drafts: the page opens in draft view (app/api/draft checks the sign-in), so unpublished changes show */
export const previewDraft = (base: string): GeneratePreviewURL => (doc, { locale }) =>
  typeof doc.slug === 'string' && doc.slug ? `/api/draft?path=${encodeURIComponent(`${prefix(locale)}${base}/${doc.slug}`)}` : null;
