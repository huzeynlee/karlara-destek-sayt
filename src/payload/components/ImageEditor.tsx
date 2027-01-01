'use client';

/*
 * "Şəkli redaktə et" under the file box of Media and Avatars (a `ui` field, first in both collections): crop, turn,
 * straighten, mirror and small colour changes, before the upload or on a photo already in the library.
 * The window itself is image-editor/EditorDialog.
 *
 * How the result gets into Payload's form (read in @payloadcms/ui 3.96, elements/Upload and forms/Form): the form's
 * 'file' field holds the File that will be sent, for a new document and for an old one alike, and a file sent for
 * an old document replaces its file under a new name. So putting the edited File there is enough. Payload's file box
 * keeps its own picture of the first file (or of the saved one) and cannot be told from outside, so the edited photo
 * is shown here, and styles/image-editor.scss hides or dims the old one.
 * ShrinkUploads is not involved: it listens to file inputs, and the result is small enough already (picture.ts).
 */
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SlidersHorizontal, Undo2 } from 'lucide-react';
import { toast, useAuth, useConfig, useDocumentDrawerContext, useDocumentInfo, useField, useForm, useFormFields, useFormModified, useRouteTransition, useTranslation } from '@payloadcms/ui';
import { copy, langOf } from './image-editor/copy';
import { EditorDialog } from './image-editor/EditorDialog';
import { focusAfter, focusBefore } from './image-editor/focus';
import type { Edits } from './image-editor/geometry';
import { canEdit } from './image-editor/picture';
import { useObjectUrl } from './image-editor/useObjectUrl';

/**
 * What an edited File was made from: editing again starts from the original, and "Ləğv et" brings it back.
 * size: the original's pixels; focus: its crop focus, and where that place went in the edited photo ('' when cut away)
 */
type Made = { from: File; edits: Edits; saved: boolean; size: [number, number]; focus: { from: string; to: string } };
/** Kept outside the component: in a bulk upload the form is taken down while another photo is open */
const made = new WeakMap<File, Made>();
/** Originals brought back by "Ləğv et": a form rebuilt in a bulk upload still shows the edited one in Payload's box, so they too are shown here */
const returned = new WeakSet<File>();

/** One text in every language, without the empty ones (Payload refuses an empty required text) */
const filled = (texts: Record<string, string | null> | null | undefined) => {
  const some = Object.entries(texts ?? {}).filter(([, text]) => text);
  return some.length ? Object.fromEntries(some) : undefined;
};

/** The original under the name typed since */
const original = ({ from }: Made, name: string) => (from.name === name ? from : new File([from], name, { type: from.type }));

export function ImageEditor() {
  const { i18n, t: panel } = useTranslation();
  const lang = langOf(i18n.language);
  const t = copy[lang];
  const { config } = useConfig();
  const { id, collectionSlug, data, hasSavePermission } = useDocumentInfo();
  const { drawerSlug, onSave } = useDocumentDrawerContext();
  const { value, setValue, disabled } = useField<File | null | undefined>({ path: 'file' });
  const focus = useFormFields(([fields]) => fields?.focus?.value as string | null | undefined) || '';
  const { dispatchFields, getFields, setModified } = useForm();
  const modified = useFormModified();
  const { refreshCookieAsync } = useAuth();
  const router = useRouter();
  const { startRouteTransition } = useRouteTransition();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const source = useRef<File | null>(null);
  const last = useRef<File | null>(null);

  const file = value instanceof File ? value : null;
  // Typing a new name in Payload's file box makes a new File of the same picture: what is known of it stays
  const before = last.current;
  if (file && before && file !== before && file.size === before.size && file.lastModified === before.lastModified) {
    if (made.has(before) && !made.has(file)) made.set(file, made.get(before)!);
    if (returned.has(before)) returned.add(file);
  }
  last.current = file;
  const edited = file ? made.get(file) : undefined;
  const shownHere = file && (edited || returned.has(file)) ? file : null;
  const preview = useObjectUrl(shownHere);
  // null: the saved file was taken out of the form with its "x"
  const url = value === null ? undefined : (data?.url as string | undefined);
  const type = file ? file.type : url && data?.mimeType;
  const saved = file ? Boolean(edited?.saved) : Boolean(url);

  // After a save Payload leaves the sent File in the form (mergeServerFormState) and would send it again next time
  const stamp = data?.updatedAt as string | undefined;
  const seen = useRef(stamp);
  useEffect(() => {
    if (seen.current === stamp) return;
    const wasSaved = Boolean(seen.current);
    seen.current = stamp;
    if (!wasSaved || !(value instanceof File)) return;
    setValue(undefined, true);
    // The top bar (components/Avatar) shows the user's photo by its file, and that one is gone now
    if (collectionSlug === 'avatars') void refreshCookieAsync();
  }, [stamp, value, setValue, collectionSlug, refreshCookieAsync]);

  if (!canEdit(type) || hasSavePermission === false) return null;

  const load = async () => {
    if (file) return (source.current = edited ? original(edited, file.name) : file);
    const res = await fetch(url!, { credentials: 'include' });
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return (source.current = new File([await res.blob()], String(data?.filename), { type: String(data?.mimeType) }));
  };
  // The crop focus is a place in the picture: it goes along when the picture is cropped or turned, and back
  const setFocus = (to: string) => to !== focus && dispatchFields({ type: 'UPDATE', path: 'focus', value: to });
  const focusOfOriginal = () => {
    if (!edited) return focus;
    return focus === edited.focus.to ? edited.focus.from : focusBefore(focus, edited.edits, ...edited.size);
  };

  const revert = () => {
    if (!file || !edited) return;
    const back = original(edited, file.name);
    returned.add(back);
    // undefined, not null: to Payload's file box null is "no file", and it refuses to save
    setValue(edited.saved ? undefined : back);
    const point = focusOfOriginal();
    setFocus(point);
    // All as it was saved: then the form has nothing to ask about when the page is left
    const { file: _, focus: place, ...rest } = getFields();
    if (edited.saved && point === (place?.initialValue || '') && Object.values(rest).every((f) => f.value === f.initialValue)) setModified(false);
  };
  const onUse = (result: File | null, edits: Edits, size: [number, number]) => {
    if (!result) return revert();
    const from = focusOfOriginal();
    const to = focusAfter(from, edits, ...size);
    made.set(result, { from: source.current!, edits, saved, size, focus: { from, to } });
    setValue(result);
    setFocus(to);
  };

  /** A new document with the texts of this one in every language; then it is opened */
  const onCopy = async (result: File, edits: Edits, size: [number, number]) => {
    const api = `${config.serverURL || ''}${config.routes.api}/${collectionSlug}`;
    const all = 'locale=all&depth=0';
    const old = await fetch(`${api}/${id}?${all}`, { credentials: 'include' });
    if (!old.ok) throw new Error(`${old.status}`);
    const { alt, context, source: origin, focus: point } = await old.json();
    const body = new FormData();
    body.append('file', result);
    body.append('_payload', JSON.stringify({ alt: filled(alt), context: filled(context), source: origin, focus: focusAfter(point || '', edits, ...size) || undefined }));
    const res = await fetch(`${api}?${all}`, { method: 'POST', credentials: 'include', headers: { 'Accept-Language': i18n.language }, body });
    if (!res.ok) throw new Error(`${res.status}`);
    const { doc } = await res.json();
    // In a drawer the page under it is somebody's unfinished news item: never leave it
    if (!drawerSlug) {
      toast.success(t.copied);
      const page = `${config.routes.admin}/collections/${collectionSlug}/${doc.id}`;
      // With something unsaved here a full page load, so the browser asks first. Otherwise the panel's own way: the message stays
      if (modified) window.location.assign(page);
      else startRouteTransition(() => router.push(page));
      return;
    }
    toast.success(t.copiedDrawer);
    if (!modified) void onSave?.({ doc, operation: 'create', result: doc } as unknown as Parameters<typeof onSave>[0]);
  };

  return (
    <>
      <div className="field-type kd-photo" data-edited={edited ? '' : undefined} data-shown={shownHere ? '' : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a picture from the browser's memory */}
        {shownHere && preview && <img src={preview} alt="" />}
        <div className="kd-photo__body">
          <div role="status">
            {edited && (
              <>
                <strong>{t.ready}</strong>
                <p>{edited.saved ? t.readySaved(panel('general:save')) : t.readyPicked}</p>
                {edited.focus.from && !edited.focus.to && !focus && <p>{t.focusCleared}</p>}
              </>
            )}
          </div>
          <div className="kd-photo__actions">
            <button ref={button} type="button" className="kd-photo__open" disabled={disabled} onClick={() => setOpen(true)}>
              <SlidersHorizontal size={18} aria-hidden /> {edited ? t.again : t.open}
            </button>
            {edited ? (
              <button type="button" className="kd-photo__cancel" disabled={disabled} onClick={() => { revert(); button.current?.focus(); }}>
                <Undo2 size={18} aria-hidden /> {t.cancel}
              </button>
            ) : (
              <span>{t.openHint}</span>
            )}
          </div>
        </div>
      </div>
      {open && (
        <EditorDialog
          lang={lang}
          load={load}
          start={edited?.edits}
          saved={saved}
          // A profile photo is used through its user: a copy of it would belong to nobody
          onCopy={saved && collectionSlug === 'media' ? onCopy : undefined}
          onUse={onUse}
          onClose={() => setOpen(false)}
          // Under 500 px wide the site's news cards leave a photo out (components/ui/NewsCover)
          tooSmall={(w, h) => (collectionSlug === 'avatars' ? Math.max(w, h) < 160 : Math.max(w, h) < 600 || w < 500)}
        />
      )}
    </>
  );
}
