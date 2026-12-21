'use client';

/*
 * The signed-in user's picture in the top bar (payload.config admin.avatar): their profile photo
 * (Users.photo, its 160px "thumb"), else their default avatar (Users.avatarStyle, components/avatars).
 * Replaces Payload's Gravatar, which sent every editor's e-mail hash to an outside service.
 */
import { useEffect, useState } from 'react';
import { useAuth, useConfig } from '@payloadcms/ui';
import { AvatarArt, styleFor } from './avatars';

type Photo = { url?: string; sizes?: { thumb?: { url?: string } } };
type User = { id?: string | number; photo?: Photo | number | string | null; avatarStyle?: string | null };

export function Avatar({ active }: { active?: boolean }) {
  const { user } = useAuth<User>();
  const { config } = useConfig();
  const ref = user?.photo;
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!ref) return setUrl(null);
    if (typeof ref === 'object') return setUrl(ref.sizes?.thumb?.url || ref.url || null);
    let alive = true;
    fetch(`${config.routes.api}/avatars/${ref}?depth=0`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Photo | null) => alive && setUrl(d?.sizes?.thumb?.url || d?.url || null))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [ref, config.routes.api]);
  return (
    <span className="kd-avatar" data-active={active ? '' : undefined}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element -- the admin panel has no next/image loader setup
        <img src={url} alt="" width={28} height={28} />
      ) : (
        <AvatarArt style={styleFor(user?.avatarStyle, user?.id)} size={28} />
      )}
    </span>
  );
}
