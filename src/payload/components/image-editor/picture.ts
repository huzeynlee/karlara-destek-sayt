/*
 * The photo editor's canvas work (ImageEditor.tsx): opens a photo, draws it in the preview, writes the result.
 * The preview and the saved file go through the same aim() and recolour(). The result is at most 2400 px on its
 * long side, like every upload (ShrinkUploads, Media.resizeOptions), and under Vercel's request limit.
 */
import { recolour } from './colour';
import { cropOf, orient, turnedSize, type Crop, type Edits } from './geometry';

const MAX_SIDE = 2400;
const PREVIEW_SIDE = 1280;
const QUALITY = 0.9;
/** Vercel refuses request bodies over about 4.5 MB */
const MAX_BYTES = 4 * 1024 * 1024;
const PNG_LIMIT = 3 * 1024 * 1024;

/** Formats the editor can read and write back: a GIF would lose its movement, an SVG its sharpness */
export const canEdit = (type: unknown) => typeof type === 'string' && /^image\/(jpe?g|png|webp|avif)$/.test(type);

export type Picture = {
  image: ImageBitmap | HTMLImageElement;
  w: number;
  h: number;
  name: string;
  type: string;
  /** a reduced copy for the preview, as it was and with the colour changes */
  small: HTMLCanvasElement;
  tinted: HTMLCanvasElement;
  pixels: ImageData;
  /** has transparent parts: the preview shows them on light and dark squares */
  seeThrough: boolean;
};

const canvasOf = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
const brush = (c: HTMLCanvasElement) => {
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  return ctx;
};

const opaque = (px: Uint8ClampedArray) => {
  for (let i = 3; i < px.length; i += 4) if (px[i] < 255) return false;
  return true;
};

async function decode(file: Blob): Promise<ImageBitmap | HTMLImageElement> {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' }); // upright, by the camera's data
  } catch {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    try {
      await img.decode();
      return img;
    } finally {
      URL.revokeObjectURL(img.src);
    }
  }
}

export async function openPicture(file: File): Promise<Picture> {
  const image = await decode(file);
  const [w, h] = image instanceof HTMLImageElement ? [image.naturalWidth, image.naturalHeight] : [image.width, image.height];
  const k = Math.min(1, PREVIEW_SIDE / Math.max(w, h));
  const small = canvasOf(w * k, h * k);
  const ctx = brush(small);
  ctx.drawImage(image, 0, 0, small.width, small.height);
  const tinted = canvasOf(small.width, small.height);
  brush(tinted).drawImage(small, 0, 0);
  const pixels = ctx.getImageData(0, 0, small.width, small.height);
  return { image, w, h, name: file.name, type: file.type, small, tinted, pixels, seeThrough: !opaque(pixels.data) };
}

/** Puts the colour changes into the preview's copy */
export function tint(p: Picture, e: Edits) {
  const px = new ImageData(new Uint8ClampedArray(p.pixels.data), p.pixels.width, p.pixels.height);
  recolour(px.data, e);
  brush(p.tinted).putImageData(px, 0, 0);
}

/** Aims the canvas so that the photo drawn at (0, 0, w, h) comes out turned and tilted, the crop's centre on (x, y) */
export function aim(ctx: CanvasRenderingContext2D, p: Pick<Picture, 'w' | 'h'>, e: Edits, crop: Crop, x: number, y: number, k: number) {
  ctx.translate(x, y);
  ctx.rotate((e.angle * Math.PI) / 180);
  ctx.scale(k, k);
  ctx.translate(-crop.x, -crop.y);
  ctx.transform(...orient(e.turns, e.mirror, p.w, p.h));
}

/** Squares behind transparent parts, 8 px on the screen whatever the enlargement */
export function checks(ctx: CanvasRenderingContext2D, k: number) {
  const tile = canvasOf(16, 16);
  const t = brush(tile);
  t.fillStyle = '#eef2f6';
  t.fillRect(0, 0, 16, 16);
  t.fillStyle = '#c3cdd8';
  t.fillRect(0, 0, 8, 8);
  t.fillRect(8, 8, 8, 8);
  const pattern = ctx.createPattern(tile, 'repeat')!;
  pattern.setTransform(new DOMMatrix().scale(1 / k));
  return pattern;
}

/** Size of the result in pixels */
export function resultSize(crop: Crop): [number, number] {
  const k = Math.min(1, MAX_SIDE / Math.max(crop.w, crop.h));
  return [Math.max(1, Math.round(crop.w * k)), Math.max(1, Math.round(crop.h * k))];
}

const toBlob = (c: HTMLCanvasElement, type: string) =>
  new Promise<Blob>((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error('canvas: no image'))), type, QUALITY));
const extension: Record<string, string> = { 'image/png': '.png', 'image/webp': '.webp', 'image/jpeg': '.jpg' };

/** The edited photo as a new file: same name, same format (AVIF becomes JPEG or PNG: browsers cannot write it) */
export async function exportPicture(p: Picture, e: Edits): Promise<File> {
  const [W, H] = turnedSize(p.w, p.h, e.turns);
  let crop = cropOf(e, W, H);
  if (!e.angle) {
    // Whole pixels, so an upright crop is cut and not blurred
    const w = Math.max(1, Math.round(crop.w));
    const h = Math.max(1, Math.round(crop.h));
    crop = { w, h, x: Math.round(crop.x - w / 2) + w / 2, y: Math.round(crop.y - h / 2) + h / 2 };
  }
  const [w, h] = resultSize(crop);
  let canvas = canvasOf(w, h);
  const ctx = brush(canvas);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  // A tilted picture is drawn a pixel and a half over every side: its smoothed edge must not show in the corners
  if (e.angle) ctx.scale(1 + 3 / w, 1 + 3 / h);
  aim(ctx, p, e, crop, 0, 0, w / crop.w);
  ctx.drawImage(p.image, 0, 0, p.w, p.h);
  ctx.restore();
  const px = ctx.getImageData(0, 0, w, h);
  recolour(px.data, e);
  ctx.putImageData(px, 0, 0);

  const solid = opaque(px.data);
  const wanted = p.type === 'image/jpg' ? 'image/jpeg' : p.type;
  const type = wanted in extension ? wanted : solid ? 'image/jpeg' : 'image/png';
  let blob = await toBlob(canvas, type); // Safari cannot write WebP and gives PNG: the name follows blob.type
  if (solid && blob.type === 'image/png' && blob.size > PNG_LIMIT) blob = await toBlob(canvas, 'image/jpeg');
  while (blob.size > MAX_BYTES && Math.max(canvas.width, canvas.height) > 600) {
    const less = canvasOf(canvas.width * 0.8, canvas.height * 0.8);
    brush(less).drawImage(canvas, 0, 0, less.width, less.height);
    canvas = less;
    blob = await toBlob(canvas, blob.type);
  }
  return new File([blob], p.name.replace(/\.[a-z0-9]+$/i, '') + (extension[blob.type] ?? '.jpg'), { type: blob.type });
}
