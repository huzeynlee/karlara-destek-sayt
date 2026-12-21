import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

/** Leaves draft view (the bar's link): back to the published site, on the same page */
export async function GET(req: Request) {
  (await draftMode()).disable();
  const path = new URL(req.url).searchParams.get('path') ?? '/';
  redirect(path.startsWith('/') && !path.startsWith('//') && !path.includes('\\') ? path : '/');
}
