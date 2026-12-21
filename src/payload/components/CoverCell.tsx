import type { DefaultServerCellComponentProps } from 'payload';

/**
 * Small photo in a list (news "Üz şəkli" column), so items are recognised at a glance. Server cell: it
 * reads the image's address itself when the list gives only its id. Fixed size and lazy, since the stored
 * photos are full-size originals.
 */
export async function CoverCell({ cellData, payload }: DefaultServerCellComponentProps) {
  let doc = cellData as { url?: string; alt?: string } | number | string | null | undefined;
  if (doc && typeof doc !== 'object') {
    // no field selection: the address (url) is computed from the stored file name
    doc = (await payload.findByID({ collection: 'media', id: doc, depth: 0, overrideAccess: true }).catch(() => null)) as { url?: string; alt?: string } | null;
  }
  const url = doc && typeof doc === 'object' ? doc.url : undefined;
  if (!url) return <span className="kd-cover-cell kd-cover-cell--empty" aria-hidden />;
  // eslint-disable-next-line @next/next/no-img-element -- the admin panel has no next/image loader setup
  return <img className="kd-cover-cell" src={url} alt="" width={56} height={40} loading="lazy" decoding="async" />;
}
