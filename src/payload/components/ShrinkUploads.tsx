'use client';

/*
 * Large photos are made smaller in the browser before they are uploaded (admin.components.providers).
 * Phone photos are often 4-12 MB, and Vercel refuses request bodies over about 4.5 MB, so the server
 * never sees them; smaller files also keep Blob storage and the site light. Every image picked in a file
 * field or dropped on one is redrawn at most 2400 px on its long side (turned upright by its camera data),
 * as JPEG 86% (PNG stays PNG unless it has no transparency and is still large; WebP stays WebP where the
 * browser can write it). Small images pass unchanged. The server keeps its own limit (Media.resizeOptions).
 */
import { useEffect, type ReactNode } from 'react';
import { useTranslation } from '@payloadcms/ui';

const MAX_SIDE = 2400;
const SMALL_ENOUGH = 1.5 * 1024 * 1024;
const PNG_LIMIT = 3 * 1024 * 1024;
const QUALITY = 0.86;
const busyText = { az: 'Şəkil hazırlanır…', en: 'Preparing the image…', ru: 'Подготовка изображения…' } as const;

const toBlob = (c: HTMLCanvasElement, type: string) => new Promise<Blob | null>((ok) => c.toBlob(ok, type, QUALITY));
const rename = (name: string, type: string) => name.replace(/\.[a-z0-9]+$/i, '') + (type === 'image/png' ? '.png' : type === 'image/webp' ? '.webp' : '.jpg');

async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  if (scale === 1 && file.size <= SMALL_ENOUGH) return file;
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  let type = file.type === 'image/png' ? 'image/png' : file.type;
  let blob = await toBlob(c, type);
  if (blob && blob.type !== type) type = blob.type; // the browser could not write WebP: it gave PNG
  if (blob && type === 'image/png' && blob.size > PNG_LIMIT) {
    // a big PNG photo without transparency is better as JPEG
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let opaque = true;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 255) { opaque = false; break; }
    if (opaque) { type = 'image/jpeg'; blob = await toBlob(c, type); }
  }
  if (!blob || (scale === 1 && blob.size >= file.size)) return file;
  return new File([blob], rename(file.name, type), { type, lastModified: file.lastModified });
}

const needsWork = (files: FileList | File[]) => [...files].some((f) => /^image\/(jpeg|png|webp)$/.test(f.type));

export function ShrinkUploads({ children }: { children?: ReactNode }) {
  const { i18n } = useTranslation();
  useEffect(() => {
    const lang = (i18n.language === 'en' || i18n.language === 'ru' ? i18n.language : 'az') as keyof typeof busyText;
    const pill = (on: boolean) => {
      let el = document.getElementById('kd-shrinking');
      if (on && !el) {
        el = document.createElement('div');
        el.id = 'kd-shrinking';
        el.className = 'kd-shrinking';
        el.setAttribute('role', 'status');
        el.textContent = busyText[lang];
        document.body.appendChild(el);
      } else if (!on) el?.remove();
    };
    const prepare = async (files: FileList) => {
      pill(true);
      try {
        const out = await Promise.all([...files].map((f) => shrink(f).catch(() => f)));
        const dt = new DataTransfer();
        out.forEach((f) => dt.items.add(f));
        return dt;
      } finally {
        pill(false);
      }
    };
    const handled = new WeakSet<Event>();

    const onChange = async (e: Event) => {
      const input = e.target as HTMLInputElement;
      if (handled.has(e) || input?.type !== 'file' || !input.files?.length || !needsWork(input.files)) return;
      e.stopImmediatePropagation();
      const dt = await prepare(input.files);
      input.files = dt.files;
      const again = new Event('change', { bubbles: true });
      handled.add(again);
      input.dispatchEvent(again);
    };
    const onDrop = async (e: DragEvent) => {
      const files = e.dataTransfer?.files;
      if (handled.has(e) || !files?.length || !needsWork(files)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const target = e.target as Element;
      const dt = await prepare(files);
      const again = new DragEvent('drop', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY, dataTransfer: dt });
      handled.add(again);
      target.dispatchEvent(again);
    };
    document.addEventListener('change', onChange, true);
    document.addEventListener('drop', onDrop, true);
    return () => {
      document.removeEventListener('change', onChange, true);
      document.removeEventListener('drop', onDrop, true);
    };
  }, [i18n.language]);
  return <>{children}</>;
}
