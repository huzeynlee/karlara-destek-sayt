'use client';

/**
 * A carousel that centres one card (the board carousel, used by TeamCarousel). Each item gets --d, its
 * distance from the centre (0 centred, 1 one card away or more); CSS scales and fades by it (transform and
 * opacity only). The row itself takes keyboard focus, so the arrow keys scroll it; a vertical wheel still
 * scrolls the page. The parent moves it through apiRef (go: one card either way, goTo: a given card) and
 * hears which card is centred through onActive.
 *
 * The card nearest the centre gets data-active (full-colour photo, see globals.css); clicking another card
 * brings it to the centre. A mouse can drag the row (touch and trackpads scroll it natively); on release it
 * settles on the nearest card, and the click that ends a drag is swallowed so it does not pick a card. The
 * row's ends fade into the page instead of being cut.
 *
 * `startIndex` opens the row on another card (the order stays as given): it is centred before the first
 * paint, without animation.
 */
import { useEffect, useLayoutEffect, useRef } from 'react';

/** apiRef lets the parent move the row with its own buttons */
export type CenterRowApi = { go: (dir: number) => void; goTo: (index: number) => void };
type Props = { children: React.ReactNode; labelledBy?: string; startIndex?: number; onActive?: (index: number) => void; apiRef?: React.MutableRefObject<CenterRowApi | null> };

export function CenterRow({ children, labelledBy, startIndex = 0, onActive, apiRef }: Props) {
  const onActiveRef = useRef(onActive);
  onActiveRef.current = onActive;
  const ref = useRef<HTMLUListElement>(null);
  // Centre the start card before the first paint (no visible jump, no animation)
  useLayoutEffect(() => {
    const el = ref.current;
    const li = el?.children[startIndex] as HTMLElement | undefined;
    if (!el || !li || startIndex <= 0) return;
    el.scrollLeft = li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2;
  }, [startIndex]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      const items = Array.from(el.children) as HTMLElement[];
      let best = 0;
      let bestD = Infinity;
      items.forEach((li, i) => {
        const dist = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        li.style.setProperty('--d', Math.min(1, dist / (li.offsetWidth + 24)).toFixed(3));
        if (dist < bestD) { bestD = dist; best = i; }
      });
      items.forEach((li, i) => li.toggleAttribute('data-active', i === best));
      onActiveRef.current?.(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const go = (dir: number) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const goTo = (index: number) => {
    const el = ref.current;
    const li = el?.children[index] as HTMLElement | undefined;
    if (!el || !li) return;
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  if (apiRef) apiRef.current = { go, goTo };
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = ref.current;
    const d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) { d.moved = true; el.setAttribute('data-dragging', ''); el.setPointerCapture(e.pointerId); }
    el.scrollLeft = d.left - dx;
  };
  const onPointerUp = () => {
    const el = ref.current;
    const d = drag.current;
    if (!el || !d) return;
    if (d.moved) {
      // settle on the card nearest the centre, then hand back to CSS snapping
      const mid = el.scrollLeft + el.clientWidth / 2;
      const items = Array.from(el.children) as HTMLElement[];
      const near = items.reduce((a, b) => (Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - mid) ? b : a));
      el.scrollTo({ left: near.offsetLeft + near.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth() });
      window.setTimeout(() => el.removeAttribute('data-dragging'), 450);
      window.setTimeout(() => { drag.current = null; }, 0);
    } else drag.current = null;
  };
  // a click on a card beside the centre brings it to the centre; links inside cards still work as links
  const onClick = (e: React.MouseEvent<HTMLUListElement>) => {
    if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); return; }
    const el = ref.current;
    const li = (e.target as HTMLElement).closest('li');
    if (!el || !li || li.parentElement !== el || li.hasAttribute('data-active') || (e.target as HTMLElement).closest('a')) return;
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <div className="kd-center relative">
      <ul
        ref={ref}
        tabIndex={0}
        aria-labelledby={labelledBy}
        data-lenis-prevent-horizontal
        onClick={onClick}
        onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDragStart={(e) => e.preventDefault()}
        className="kd-person-row kd-center-row relative z-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-14 pt-6 outline-none focus-visible:ring-2 focus-visible:ring-sky"
      >
        {children}
      </ul>
    </div>
  );
}
