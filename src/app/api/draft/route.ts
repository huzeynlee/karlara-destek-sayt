import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@payload-config';

/**
 * Draft view for signed-in editors ("Saytda bax" on a news item): turns on Next.js draft mode, so the site
 * reads the latest drafts and unpublished items (lib/cms), then opens the page. Only for a user signed in
 * to the admin panel; only addresses on this site (no open redirect). A bar on the site leaves draft view.
 */
export async function GET(req: Request) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: req.headers });
  if (!user) return new Response('Sign in to the admin panel first.', { status: 401 });
  const path = new URL(req.url).searchParams.get('path') ?? '/';
  const safe = path.startsWith('/') && !path.startsWith('//') && !path.includes('\\') ? path : '/';
  (await draftMode()).enable();
  redirect(safe);
}
