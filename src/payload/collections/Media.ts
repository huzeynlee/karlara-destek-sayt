import path from 'node:path';
import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access.ts';
import { t } from '../fields.ts';
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate.ts';

/**
 * Photos (src/content/types Media). The site resizes them itself (next/image), so no extra sizes are stored.
 * In production the files go to Vercel Blob (payload.config.ts); locally to .data/media.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: t('Şəkil', 'Image', 'Изображение'), plural: t('Şəkillər', 'Images', 'Изображения') },
  admin: { group: t('Məzmun', 'Content', 'Контент'), useAsTitle: 'alt', defaultColumns: ['filename', 'alt', 'context', 'updatedAt'], listSearchableFields: ['alt', 'context', 'filename'] },
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  upload: {
    staticDir: path.resolve(process.cwd(), '.data/media'),
    mimeTypes: ['image/*'],
    // Payload's editor would cut the file itself ("Məhsul"); the site crops on display, by the focus field
    crop: false,
    // ... and its "Edit Image" (only a focal point, which the site does not read) would stand beside our own editor
    // (components/ImageEditor). The focalX and focalY columns stay: resizeOptions keeps them, no migration.
    focalPoint: false,
    // Server-side limit for files that arrive large anyway (the browser already shrinks them: ShrinkUploads).
    // Same format, never enlarged; only new uploads change.
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
  },
  fields: [
    // "Şəkli redaktə et": crop, turn and colours, before the upload or later (components/ImageEditor); stores nothing
    { name: 'editor', type: 'ui', admin: { disableListColumn: true, disableBulkEdit: true, components: { Field: '/payload/components/ImageEditor#ImageEditor' } } },
    // The site path a photo was copied from by /api/seed: how a repeated copy recognises it, even when
    // storage renamed the file (x.jpg → x-1.jpg). Empty for photos uploaded in the panel.
    { name: 'seedSrc', type: 'text', index: true, admin: { hidden: true, disableBulkEdit: true } },
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      label: t('Təsvir (alt mətn)', 'Description (alt text)', 'Описание (alt)'),
      admin: { description: t('Görmə məhdudiyyətli istifadəçilər üçün şəkildə nə olduğunu yazın.', 'Say what the photo shows, for people who cannot see it.', 'Опишите, что на фото, для незрячих пользователей.') },
    },
    {
      name: 'context',
      type: 'text',
      localized: true,
      label: t('Harada, nə vaxt', 'Where and when', 'Где и когда'),
      admin: { description: t('Böyük şəkillərin altında görünür, məsələn: "II Mədəniyyət Festivalı, 4 iyun 2026".', 'Shown under large photos, e.g. "2nd Culture Festival, 4 June 2026".', 'Показывается под крупными фото.') },
    },
    {
      name: 'focus',
      type: 'text',
      label: t('Kəsim nöqtəsi', 'Crop focus', 'Точка кадрирования'),
      // Picked by a click on the photo (components/FocusPicker); stored as "x% y%", read by the site as object-position
      // Not offered when many photos are edited together: a point belongs to one picture
      admin: { disableBulkEdit: true, components: { Field: '/payload/components/FocusPicker#FocusPicker' } },
    },
    {
      name: 'source',
      type: 'group',
      label: t('Mənbə', 'Source', 'Источник'),
      fields: [
        { name: 'label', type: 'text', label: t('Ad', 'Title', 'Название') },
        { name: 'url', type: 'text', label: t('Ünvan (URL)', 'URL', 'Адрес (URL)') },
        { name: 'accessed', type: 'text', label: t('Baxılma tarixi', 'Accessed', 'Дата обращения') },
      ],
    },
  ],
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
};
