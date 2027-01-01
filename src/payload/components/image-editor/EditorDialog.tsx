'use client';

/*
 * The photo editor's window (opened by ImageEditor.tsx): the photo with a crop frame, and two groups of tools,
 * "Kəsim" and "İşıq və rəng" (side by side on a computer, one at a time on a phone).
 *
 * It is a native <dialog> opened with showModal() where it stands in the page, not moved to <body>: Payload's
 * drawers hold the focus inside themselves and would pull it back out of a window placed elsewhere. The browser
 * draws it above every drawer and makes the rest of the page inert. Escape and Tab are taken before Payload
 * hears them: it would close the drawer under the editor, or move the focus there.
 * What is done to the photo is in geometry.ts, colour.ts and picture.ts. Styles: styles/image-editor.scss.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { Eye, FlipHorizontal2, FlipVertical2, ImagePlus, Minus, Plus, RotateCcw, RotateCcwSquare, RotateCwSquare, Undo2, X } from 'lucide-react';
import { colourless } from './colour';
import { copy, type Lang } from './copy';
import { cropOf, flip, largest, move, ratios, reshaped, resize, scale, turn, turnedSize, untouched, view, type Crop, type Edits, type RatioKey } from './geometry';
import { aim, checks, exportPicture, openPicture, resultSize, tint, type Picture } from './picture';

type Props = {
  lang: Lang;
  load: () => Promise<File>;
  /** Edits made before on the same photo: the window continues from them */
  start?: Edits;
  /** A photo already in the library: it can be changed, or saved as a new one */
  saved: boolean;
  /** size: of the original photo, in pixels */
  onCopy?: (file: File, edits: Edits, size: [number, number]) => Promise<void>;
  /** null: nothing is changed any more, the original stays */
  onUse: (file: File | null, edits: Edits, size: [number, number]) => void;
  onClose: () => void;
  /** Results of this size (width, height) get a warning */
  tooSmall: (w: number, h: number) => boolean;
};

/** Space around the photo, for the handles; the result's size is written under it */
const PAD = 26;
const HANDLES: [number, number][] = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const same = (a: Edits, b: Edits) => JSON.stringify(a) === JSON.stringify(b);

export function EditorDialog({ lang, load, start, saved, onCopy, onUse, onClose, tooSmall }: Props) {
  const t = copy[lang];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const ask = useRef<HTMLDialogElement>(null);
  const stay = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [pic, setPic] = useState<Picture | null>(null);
  const [edits, setEdits] = useState<Edits>(start ?? untouched);
  const [past, setPast] = useState<Edits[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [tab, setTab] = useState<'crop' | 'colour'>('crop');
  const [before, setBefore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // One undo step for a whole drag: `step` names the running gesture, and its end (finger or key up) clears it
  const now = useRef(edits);
  const step = useRef('');
  const change = useCallback((patch: Partial<Edits>, name = '') => {
    const next = { ...now.current, ...patch };
    if (same(next, now.current)) return;
    if (!name || name !== step.current) {
      const last = now.current;
      setPast((p) => [...p.slice(-49), last]);
    }
    step.current = name;
    now.current = next;
    setEdits(next);
  }, []);
  const endStep = () => { step.current = ''; };
  const undo = () => {
    if (!past.length || busy) return;
    now.current = past[past.length - 1];
    step.current = '';
    setPast(past.slice(0, -1));
    setEdits(now.current);
  };

  // Nothing to do: also a square frame round a square photo, or a frame pulled back to the edges
  const neutral = colourless(edits) && !(pic && reshaped(edits, ...turnedSize(pic.w, pic.h, edits.turns)));
  const changed = start ? !same(edits, start) : !neutral;
  const close = () => {
    dialog.current?.close(); // the browser gives the focus back to the button that opened it
    onClose();
  };
  const askClose = () => {
    if (busy) return;
    if (!changed) return close();
    ask.current?.showModal();
    stay.current?.focus(); // Enter keeps the work
  };

  useEffect(() => {
    let gone = false;
    let opened: Picture | null = null;
    const root = document.documentElement;
    const { overflow, paddingRight } = root.style;
    const bar = window.innerWidth - root.clientWidth;
    if (!dialog.current!.open) dialog.current!.showModal();
    title.current?.focus();
    root.style.overflow = 'hidden';
    if (bar > 0) root.style.paddingRight = `${bar}px`;
    load()
      .then(openPicture)
      .then((p) => {
        opened = p;
        if (!gone) setPic(p);
        else if ('close' in p.image) p.image.close();
      })
      .catch(() => !gone && setError(t.loadFailed));
    const watch = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    watch.observe(stage.current!);
    return () => {
      gone = true;
      watch.disconnect();
      root.style.overflow = overflow;
      root.style.paddingRight = paddingRight;
      if (opened && 'close' in opened.image) opened.image.close();
    };
    // opened once per window
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Before anyone else hears the key (window, capture): Payload closes its drawer on Escape and saves on Ctrl+S
  const onKey = useRef<(e: globalThis.KeyboardEvent) => void>(() => {});
  onKey.current = (e) => {
    const command = (e.ctrlKey || e.metaKey) && !e.altKey;
    if (e.key === 'Tab') {
      // Round and round inside the window. A drawer under it must not see the key: once the focus has left the last
      // button, its own focus trap would hold every Tab and try to move to something behind the window.
      e.stopImmediatePropagation();
      const top = ask.current?.open ? ask.current : dialog.current!;
      const stops = [...top.querySelectorAll<HTMLElement>('button:enabled, input:enabled, [tabindex="0"]')].filter((el) => el.getClientRects().length);
      const at = stops.indexOf(document.activeElement as HTMLElement);
      if (at > 0 && at < stops.length - 1) return;
      if (e.shiftKey ? at > 0 : at === 0 || document.activeElement === title.current) return;
      e.preventDefault();
      stops[e.shiftKey ? stops.length - 1 : 0]?.focus();
      return;
    }
    if (e.key === 'Escape') {
      if (ask.current?.open) ask.current.close();
      else askClose();
    } else if (command && e.code === 'KeyZ') {
      if (!ask.current?.open) undo();
    } else if (!(command && e.code === 'KeyS') && !(e.key === 'Enter' && e.target instanceof HTMLInputElement)) return; // Enter in a slider would send the form
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  useEffect(() => {
    const listen = (e: globalThis.KeyboardEvent) => onKey.current(e);
    window.addEventListener('keydown', listen, true);
    return () => window.removeEventListener('keydown', listen, true);
  }, []);

  // Reload or a closed tab: the form, which asks on its own, knows nothing yet of what is done here
  const atRisk = changed && !busy;
  useEffect(() => {
    if (!atRisk) return;
    const stop = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', stop);
    return () => window.removeEventListener('beforeunload', stop);
  }, [atRisk]);

  /* ---- The stage ---- */
  const shown = before ? untouched : edits;
  const [W, H] = pic ? turnedSize(pic.w, pic.h, shown.turns) : [1, 1];
  const crop = cropOf(shown, W, H);
  const { zoom, x, y } = view(crop, shown.angle, W, H);
  const fill = Math.max(0.01, Math.min((box.w - 2 * PAD) / W, (box.h - 2 * PAD) / H, 4));
  const k = fill * zoom; // screen pixels per pixel of the photo
  const centre = [box.w / 2 + x * fill, box.h / 2 + y * fill];

  const draw = () => {
    const c = canvas.current;
    if (!c || !pic || !box.w) return;
    const dense = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(box.w * dense);
    const h = Math.round(box.h * dense);
    if (c.width !== w || c.height !== h) Object.assign(c, { width: w, height: h });
    const ctx = c.getContext('2d')!;
    ctx.setTransform(dense, 0, 0, dense, 0, 0);
    ctx.clearRect(0, 0, box.w, box.h);
    ctx.imageSmoothingQuality = 'high';
    aim(ctx, pic, shown, crop, centre[0], centre[1], k);
    if (pic.seeThrough) {
      ctx.fillStyle = checks(ctx, k);
      ctx.fillRect(0, 0, pic.w, pic.h);
    }
    ctx.drawImage(before ? pic.small : pic.tinted, 0, 0, pic.w, pic.h);
  };
  const drawn = useRef(draw);
  drawn.current = draw;
  useLayoutEffect(() => drawn.current());

  // Colours are heavier than moving the photo: at most once per screen refresh while a slider is pulled
  const { light, contrast, colour, warmth } = edits;
  useEffect(() => {
    if (!pic) return;
    const wait = requestAnimationFrame(() => {
      tint(pic, now.current);
      drawn.current();
    });
    return () => cancelAnimationFrame(wait);
  }, [pic, light, contrast, colour, warmth]);

  const drag = useRef<{ id: number; x: number; y: number; k: number; crop: Crop; handle: [number, number] | null; outside: boolean } | null>(null);
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!pic || before || busy || drag.current || e.button) return;
    const el = e.target as HTMLElement;
    const handle = el.dataset.h?.split(' ').map(Number) as [number, number] | undefined;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, k, crop, handle: handle ?? null, outside: !frame.current!.contains(el) };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || d.outside) return;
    const dx = (e.clientX - d.x) / d.k;
    const dy = (e.clientY - d.y) / d.k;
    const next = d.handle ? resize(d.crop, d.handle[0], d.handle[1], dx, dy, edits.angle, ratios[edits.ratio], W, H) : move(d.crop, dx, dy, edits.angle, W, H);
    change({ crop: next }, 'drag');
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    // A tap beside the frame brings the frame there: dragging is not the only way to move it
    if (d.outside && e.type === 'pointerup' && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) {
      const r = e.currentTarget.getBoundingClientRect();
      change({ crop: move(crop, (e.clientX - r.left - centre[0]) / k, (e.clientY - r.top - centre[1]) / k, edits.angle, W, H) });
    }
  };
  const onFrameKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const way = ARROWS[e.key];
    if (!way || !pic || busy) return;
    e.preventDefault();
    const by = Math.max(1, Math.round(Math.max(W, H) / 100));
    if (!e.shiftKey) return change({ crop: move(crop, way[0] * by, way[1] * by, edits.angle, W, H) }, 'keys');
    // Right and down enlarge, left and up make smaller; at the picture's edge the opposite side grows instead
    if (edits.ratio !== 'free') return change({ crop: scale(crop, 1 + ((way[0] + way[1]) * 2 * by) / Math.max(crop.w, crop.h), edits.angle, W, H) }, 'keys');
    const [hx, hy] = [Math.abs(way[0]), Math.abs(way[1])];
    const pull = (side: 1 | -1) => resize(crop, hx * side, hy * side, way[0] * by * side, way[1] * by * side, edits.angle, 0, W, H);
    const next = pull(1);
    change({ crop: Math.abs(next.w - crop.w) + Math.abs(next.h - crop.h) > 0.5 ? next : pull(-1) }, 'keys');
  };

  /* ---- Results ---- */
  // The pressed button is disabled while the photo is made, and loses the focus: after a failure it gets it back
  const pressed = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!busy) pressed.current?.focus();
  }, [busy]);
  const run = async (finish: (file: File | null, size: [number, number]) => void | Promise<void>) => {
    if (!pic || busy) return;
    pressed.current = document.activeElement as HTMLElement | null;
    setBusy(true);
    setError('');
    await new Promise((ok) => requestAnimationFrame(() => setTimeout(ok))); // let "Hazırlanır…" appear first
    try {
      await finish(neutral ? null : await exportPicture(pic, edits), [pic.w, pic.h]);
      close();
    } catch {
      setError(t.failed);
      setBusy(false);
    }
  };
  const pickRatio = (ratio: RatioKey) => change({ ratio, crop: ratio === 'free' ? edits.crop : largest(crop, ratios[ratio], W, H) });
  const [outW, outH] = resultSize(crop);
  const off = !pic || busy || before;
  const nothing = off || (neutral && !start);

  const tool = ([short, full]: string[], icon: ReactNode, act: () => void) => (
    <button type="button" className="kd-editor__tool" onClick={act} disabled={off} aria-label={full} title={full}>
      {icon}
      <span aria-hidden>{short}</span>
    </button>
  );
  const slider = (key: 'angle' | 'light' | 'contrast' | 'colour' | 'warmth', label: string) => (
    <Slider key={key} label={label} zero={t.zero} value={edits[key]} limit={key === 'angle' ? 45 : 100} step={key === 'angle' ? 0.5 : 1} unit={key === 'angle' ? '°' : ''} snap={key === 'angle' ? 0 : 3} disabled={off} onChange={(v, gesture) => change({ [key]: v }, gesture ? key : '')} />
  );

  return (
    <dialog
      ref={dialog}
      className="kd-editor"
      aria-labelledby={`${id}-title`}
      // The phone's "back" gesture asks first; a browser that insists closes the window itself.
      // From the question itself it only closes the question
      onCancel={(e) => { if (e.target !== e.currentTarget) return; e.preventDefault(); askClose(); }}
      onClose={(e) => e.target === e.currentTarget && onClose()}
      onPointerUp={endStep}
      onKeyUp={endStep}
    >
      <div className="kd-editor__window">
        <header className="kd-editor__head">
          <h2 ref={title} id={`${id}-title`} tabIndex={-1}>{t.open}</h2>
          {/* aria-disabled, not disabled: the last undo must not throw the focus away */}
          <button type="button" className="kd-editor__quiet" onClick={undo} aria-disabled={!past.length || busy} title={`${t.undo} (Ctrl+Z)`}>
            <Undo2 size={18} aria-hidden /> <span>{t.undo}</span>
          </button>
          <button type="button" className="kd-editor__quiet" onClick={() => !neutral && !busy && change(untouched)} aria-disabled={neutral || busy} title={t.resetAll}>
            <RotateCcw size={18} aria-hidden /> <span>{t.resetAll}</span>
          </button>
          <button type="button" className="kd-editor__quiet kd-editor__close" onClick={askClose} aria-label={t.close} title={t.close}>
            <X size={20} aria-hidden />
          </button>
        </header>

        <div className="kd-editor__view">
          <div ref={stage} className="kd-editor__stage" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            <canvas ref={canvas} aria-hidden />
            {pic && !before && (
              <div
                ref={frame}
                className="kd-editor__frame"
                data-small={Math.min(crop.w, crop.h) * k < 110 ? '' : undefined}
                role="application"
                tabIndex={0}
                aria-label={t.frame}
                aria-describedby={`${id}-size`}
                onKeyDown={onFrameKey}
                style={{ width: crop.w * k, height: crop.h * k, left: centre[0] - (crop.w * k) / 2, top: centre[1] - (crop.h * k) / 2 }}
              >
                {HANDLES.map(([hx, hy]) => (
                  <i key={`${hx}${hy}`} data-h={`${hx} ${hy}`} data-side={hx && hy ? undefined : ''} style={{ '--x': hx, '--y': hy } as CSSProperties} />
                ))}
              </div>
            )}
            {pic && (
              <p className="kd-editor__size" id={`${id}-size`} aria-live="polite">
                {outW} × {outH}
                {tooSmall(outW, outH) && <span> · {t.tooSmall}</span>}
              </p>
            )}
            {!pic && !error && <p className="kd-editor__note" role="status">{t.loading}</p>}
          </div>
          <div className="kd-editor__bar">
            <div className="kd-editor__tabs" role="group" aria-label={t.open}>
              {(['crop', 'colour'] as const).map((name) => (
                <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
                  {name === 'crop' ? t.cropTab : t.colourTab}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="kd-editor__before"
              disabled={!pic || busy || neutral}
              aria-pressed={before}
              title={t.beforeHint}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setBefore(true); }}
              onPointerUp={() => setBefore(false)}
              onPointerCancel={() => setBefore(false)}
              onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setBefore(true); } }}
              onKeyUp={() => setBefore(false)}
              onBlur={() => setBefore(false)}
              onContextMenu={(e) => e.preventDefault()}
              // A screen reader presses without holding: there it switches on and off
              onClick={(e) => { if (!e.detail) setBefore((b) => !b); }}
            >
              <Eye size={18} aria-hidden /> {t.before}
            </button>
          </div>
        </div>

        <div className="kd-editor__tools" data-tab={tab}>
          <section className="kd-editor__crop" aria-label={t.cropTab}>
            <h3>{t.cropTab}</h3>
            <div className="kd-editor__ratios" role="group" aria-label={t.shape}>
              {(Object.keys(ratios) as RatioKey[]).map((r) => (
                <button key={r} type="button" aria-pressed={edits.ratio === r} disabled={off} onClick={() => pickRatio(r)}>
                  <i aria-hidden style={{ aspectRatio: ratios[r] || 1.25 }} data-free={r === 'free' ? '' : undefined} />
                  {t.ratios[r]}
                </button>
              ))}
            </div>
            {/* lucide names its flip icons by the axis, not by the movement */}
            <div className="kd-editor__turns" role="group" aria-label={t.turn}>
              {tool(t.left, <RotateCcwSquare size={20} aria-hidden />, () => change(turn(edits, -1, W, H)))}
              {tool(t.right, <RotateCwSquare size={20} aria-hidden />, () => change(turn(edits, 1, W, H)))}
              {tool(t.mirror, <FlipVertical2 size={20} aria-hidden />, () => change(flip(edits, false, W, H)))}
              {tool(t.upside, <FlipHorizontal2 size={20} aria-hidden />, () => change(flip(edits, true, W, H)))}
              {tool(t.smaller, <Minus size={20} aria-hidden />, () => change({ crop: scale(crop, 0.9, edits.angle, W, H) }))}
              {tool(t.larger, <Plus size={20} aria-hidden />, () => change({ crop: scale(crop, 1 / 0.9, edits.angle, W, H) }))}
            </div>
            {slider('angle', t.straighten)}
          </section>
          <section className="kd-editor__colour" aria-label={t.colourTab}>
            <h3>{t.colourTab}</h3>
            {slider('light', t.light)}
            {slider('contrast', t.contrast)}
            {slider('colour', t.colour)}
            {slider('warmth', t.warmth)}
          </section>
        </div>

        <footer className="kd-editor__foot">
          {error && <p className="kd-editor__error" role="alert">{error}</p>}
          {saved && onCopy && !error && <p>{t.everywhere}</p>}
          <div className="kd-editor__actions">
            {saved && onCopy ? (
              <button type="button" className="kd-editor__button" disabled={nothing || neutral} onClick={() => run((file, size) => onCopy(file!, edits, size))}>
                <ImagePlus size={18} aria-hidden /> {t.copy}
              </button>
            ) : (
              <button type="button" className="kd-editor__button" onClick={askClose} disabled={busy}>
                {t.cancel}
              </button>
            )}
            <button type="button" className="kd-editor__button kd-editor__button--main" disabled={nothing} onClick={() => run((file, size) => onUse(file, edits, size))}>
              {busy ? t.busy : saved ? t.replace : t.apply}
            </button>
          </div>
        </footer>
      </div>

      <dialog ref={ask} className="kd-editor__ask" aria-labelledby={`${id}-ask`} aria-describedby={`${id}-ask-text`}>
        <h2 id={`${id}-ask`}>{t.ask}</h2>
        <p id={`${id}-ask-text`}>{t.askText}</p>
        <div className="kd-editor__actions">
          <button type="button" className="kd-editor__button" onClick={() => { ask.current?.close(); close(); }}>
            {t.leave}
          </button>
          <button ref={stay} type="button" className="kd-editor__button kd-editor__button--main" onClick={() => ask.current?.close()}>
            {t.stay}
          </button>
        </div>
      </dialog>
    </dialog>
  );
}

type SliderProps = { label: string; zero: string; value: number; limit: number; step: number; unit: string; snap: number; disabled: boolean; onChange: (v: number, gesture: boolean) => void };

/** -limit … limit with 0 in the middle; double click, or the number beside it, goes back to 0 */
function Slider({ label, zero, value, limit, step, unit, snap, disabled, onChange }: SliderProps) {
  const id = useId();
  const held = useRef(false);
  const text = `${value > 0 ? '+' : ''}${value}${unit}`.replace('-', '−');
  const at = (n: number) => `${50 + (n / limit) * 50}%`;
  return (
    <div className="kd-editor__slider">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="range"
        min={-limit}
        max={limit}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={text}
        style={{ '--from': at(Math.min(0, value)), '--to': at(Math.max(0, value)) } as CSSProperties}
        onPointerDown={() => { held.current = true; }}
        onPointerUp={() => { held.current = false; }}
        onPointerCancel={() => { held.current = false; }}
        // Under a finger the middle is a little sticky, so 0 is easy to find again
        onChange={(e) => onChange(held.current && Math.abs(e.target.valueAsNumber) <= snap ? 0 : e.target.valueAsNumber, true)}
        onDoubleClick={() => onChange(0, false)}
      />
      <button type="button" aria-disabled={!value || disabled} aria-label={`${label} ${text}, ${zero}`} title={zero} onClick={() => value && onChange(0, false)}>
        {text}
        <RotateCcw size={13} aria-hidden />
      </button>
    </div>
  );
}
