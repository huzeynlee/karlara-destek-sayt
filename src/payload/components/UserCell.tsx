import type { DefaultServerCellComponentProps } from 'payload';
import { AvatarArt, styleFor } from './avatars';

type Photo = { url?: string | null; sizes?: { thumb?: { url?: string | null } } };
type Row = { id?: string | number; name?: string | null; email?: string | null; photo?: Photo | number | string | null; avatarStyle?: string | null };

/**
 * The person in the users list (Users "name" column, the list's first): their photo, else their default
 * avatar, with the name and the e-mail under it, so the team is recognised at a glance. Links to the profile,
 * as the first column of a Payload list does. Server cell: reads the photo itself when the list gives its id.
 */
export async function UserCell({ rowData, payload, link, collectionSlug }: DefaultServerCellComponentProps) {
  const row = rowData as Row;
  let photo = row.photo;
  if (photo && typeof photo !== 'object') {
    photo = (await payload.findByID({ collection: 'avatars', id: photo, depth: 0, overrideAccess: true }).catch(() => null)) as Photo | null;
  }
  const url = photo && typeof photo === 'object' ? photo.sizes?.thumb?.url || photo.url : null;
  const body = (
    <>
      <span className="kd-user-cell__avatar">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element -- the admin panel has no next/image loader setup
          <img src={url} alt="" width={40} height={40} loading="lazy" decoding="async" />
        ) : (
          <AvatarArt style={styleFor(row.avatarStyle, row.id)} size={40} />
        )}
      </span>
      <span className="kd-user-cell__text">
        <span className="kd-user-cell__name">{row.name || row.email}</span>
        {row.name && row.email && <span className="kd-user-cell__email">{row.email}</span>}
      </span>
    </>
  );
  if (!link || row.id == null) return <span className="kd-user-cell">{body}</span>;
  return (
    <a className="kd-user-cell" href={`${payload.config.routes.admin}/collections/${collectionSlug}/${row.id}`}>
      {body}
    </a>
  );
}

const roles = {
  admin: { az: 'Administrator', en: 'Administrator', ru: 'Администратор' },
  editor: { az: 'Redaktor', en: 'Editor', ru: 'Редактор' },
} as const;

/** The role as a small badge (Users "role" column): administrators stand out from editors */
export function RoleCell({ cellData, i18n }: DefaultServerCellComponentProps) {
  const role = cellData === 'admin' ? 'admin' : 'editor';
  const lang = (['az', 'en', 'ru'].includes(i18n?.language) ? i18n.language : 'az') as 'az' | 'en' | 'ru';
  return (
    <span className="kd-role" data-role={role}>
      {roles[role][lang]}
    </span>
  );
}
