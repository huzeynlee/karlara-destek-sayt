import type { CollectionConfig } from 'payload';
import { adminField, adminOnly, selfOrAdmin, signedIn } from '../access.ts';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { az: 'İstifadəçi', en: 'User', ru: 'Пользователь' }, plural: { az: 'İstifadəçilər', en: 'Users', ru: 'Пользователи' } },
  auth: {
    // After 5 wrong passwords the account is locked for 15 minutes (guessing attacks)
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    // A sign-in expires after 8 hours; the panel renews it while it is in use
    tokenExpiration: 8 * 60 * 60,
    cookies: { secure: process.env.NODE_ENV === 'production', sameSite: 'Lax' },
  },
  admin: {
    useAsTitle: 'email',
    // The team at a glance: photo, name and e-mail in one column (components/UserCell), the role as a badge
    defaultColumns: ['name', 'role'],
    listSearchableFields: ['name', 'email'],
    group: { az: 'Sistem', en: 'System', ru: 'Система' },
  },
  access: {
    // Only administrators add accounts. The very first one comes from Payload's own "create first user"
    // screen on /admin, which works only while there are no users; the hook below makes it the administrator.
    create: adminOnly,
    // Everyone signed in sees the team's profiles (name, photo, role); each edits only their own
    read: signedIn,
    update: selfOrAdmin,
    delete: adminOnly,
  },
  fields: [
    { name: 'name', type: 'text', label: { az: 'Ad', en: 'Name', ru: 'Имя' }, admin: { components: { Cell: '/payload/components/UserCell#UserCell' } } },
    {
      // Own photo (collection Avatars: private, the user's own uploads only), shown in the top bar
      name: 'photo',
      type: 'upload',
      relationTo: 'avatars',
      label: { az: 'Profil şəkli', en: 'Profile photo', ru: 'Фото профиля' },
      admin: { description: { az: 'Kvadrat kəsilir. JPG, PNG və ya WebP.', en: 'Cropped to a square. JPG, PNG or WebP.', ru: 'Обрезается до квадрата. JPG, PNG или WebP.' } },
    },
    {
      // One of the five default avatars (components/avatars), shown while there is no photo; empty = picked from the id
      name: 'avatarStyle',
      type: 'select',
      label: { az: 'Avatar', en: 'Avatar', ru: 'Аватар' },
      options: ['okean', 'iz', 'orbit', 'dag', 'mozaika'],
      admin: { components: { Field: '/payload/components/AvatarPicker#AvatarPicker' } },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      label: { az: 'Rol', en: 'Role', ru: 'Роль' },
      options: [
        { value: 'admin', label: { az: 'Administrator', en: 'Administrator', ru: 'Администратор' } },
        { value: 'editor', label: { az: 'Redaktor', en: 'Editor', ru: 'Редактор' } },
      ],
      access: { update: adminField },
      // Not on the "create first user" screen: that account always becomes the administrator. In the list: a badge.
      admin: { condition: (_data, _sibling, { user }) => Boolean(user), components: { Cell: '/payload/components/UserCell#RoleCell' } },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ req, operation, data }) => {
        // The first user of an empty site is the administrator, whatever the form said
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req });
          if (totalDocs === 0) return { ...data, role: 'admin' };
        }
        return data;
      },
    ],
  },
};
