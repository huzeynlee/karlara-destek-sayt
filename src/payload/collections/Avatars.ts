import path from 'node:path';
import type { Access, CollectionConfig } from 'payload';
import { isAdmin, signedIn } from '../access.ts';
import { t } from '../fields.ts';

/**
 * Profile photos of the admin panel's users (Users.photo). Kept apart from the site's images (Media):
 * they are not public and are not listed among the site's photos. Everyone signed in sees them (profiles are
 * visible to the whole team); each user changes only their own (administrators all). Not in the panel's menu: uploaded from the account page. A 160px square copy
 * ("thumb") is made for the top bar. In production the files go to Vercel Blob like the site's images.
 */
const ownerOrAdmin: Access = ({ req }) => {
  if (!req.user) return false;
  if (isAdmin(req.user as { role?: 'admin' | 'editor' })) return true;
  return { owner: { equals: req.user.id } };
};

export const Avatars: CollectionConfig = {
  slug: 'avatars',
  labels: { singular: t('Profil şəkli', 'Profile photo', 'Фото профиля'), plural: t('Profil şəkilləri', 'Profile photos', 'Фото профилей') },
  admin: { hidden: true, useAsTitle: 'filename' },
  access: { read: signedIn, create: signedIn, update: ownerOrAdmin, delete: ownerOrAdmin },
  upload: {
    staticDir: path.resolve(process.cwd(), '.data/avatars'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    crop: false,
    focalPoint: false, // the square is cut in our own editor (components/ImageEditor); the columns stay, as in Media
    resizeOptions: { width: 800, height: 800, fit: 'inside', withoutEnlargement: true },
    imageSizes: [{ name: 'thumb', width: 160, height: 160, position: 'centre' }],
    adminThumbnail: 'thumb',
  },
  fields: [
    // "Şəkli redaktə et": crop, turn and colours, before the upload or later (components/ImageEditor); stores nothing
    { name: 'editor', type: 'ui', admin: { disableListColumn: true, disableBulkEdit: true, components: { Field: '/payload/components/ImageEditor#ImageEditor' } } },
    {
      // Whose photo it is: set to the uploader, never typed
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      index: true,
      admin: { hidden: true },
      hooks: { beforeChange: [({ req, value, operation }) => (operation === 'create' ? (req.user?.id ?? value) : value)] },
    },
  ],
};
