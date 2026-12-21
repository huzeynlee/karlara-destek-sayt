'use client';

/*
 * Shown only in draft view (app/api/draft: signed-in editors previewing unpublished news): a bar at the
 * bottom of every page that says the page may show unpublished changes, with a link back to the published
 * site on the same page (app/api/draft/exit).
 */
import { usePathname } from 'next/navigation';

export function DraftBar({ text, exit }: { text: string; exit: string }) {
  const path = usePathname() || '/';
  return (
    <div className="kd-draftbar" role="status">
      <span>{text}</span>
      <a href={`/api/draft/exit?path=${encodeURIComponent(path)}`}>{exit}</a>
    </div>
  );
}
