/*
 * The crop focus ("x% y%", FocusPicker.tsx) is a place in one picture. When the photo editor crops, turns or tilts
 * that picture, the same place has other numbers: here they are counted there and back, so the point stays on the
 * same face. Pure functions, like geometry.ts.
 */
import { cropOf, orient, reshaped, toPicture, toScreen, turnedSize, type Edits } from './geometry';

export const parseFocus = (v: unknown): [number, number] | null => {
  const m = typeof v === 'string' ? v.match(/^\s*(\d+(?:\.\d+)?)%\s+(\d+(?:\.\d+)?)%\s*$/) : null;
  return m ? [Number(m[1]), Number(m[2])] : null;
};
const percent = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
export const focusText = (x: number, y: number) => `${percent(x)}% ${percent(y)}%`;

/** A focus of the original (w × h pixels) in the edited picture; empty when that place was cut away */
export function focusAfter(text: string, e: Edits, w: number, h: number) {
  const [W, H] = turnedSize(w, h, e.turns);
  const point = parseFocus(text);
  if (!reshaped(e, W, H)) return text;
  if (!point) return '';
  const crop = cropOf(e, W, H);
  const [a, b, c, d, left, top] = orient(e.turns, e.mirror, w, h);
  const [x, y] = [(point[0] / 100) * w, (point[1] / 100) * h];
  const [dx, dy] = toScreen(a * x + c * y + left - crop.x, b * x + d * y + top - crop.y, e.angle);
  const [fx, fy] = [50 + (dx / crop.w) * 100, 50 + (dy / crop.h) * 100];
  return Math.min(fx, fy) < 0 || Math.max(fx, fy) > 100 ? '' : focusText(fx, fy);
}

/** And back: a focus picked on the edited picture, in the original */
export function focusBefore(text: string, e: Edits, w: number, h: number) {
  const [W, H] = turnedSize(w, h, e.turns);
  const point = parseFocus(text);
  if (!point || !reshaped(e, W, H)) return text;
  const crop = cropOf(e, W, H);
  const [a, b, c, d, left, top] = orient(e.turns, e.mirror, w, h);
  const [dx, dy] = toPicture((point[0] / 100 - 0.5) * crop.w, (point[1] / 100 - 0.5) * crop.h, e.angle);
  const [x, y] = [crop.x + dx - left, crop.y + dy - top];
  // orient() only swaps and mirrors the axes, so its inverse is its transpose
  return focusText(((a * x + b * y) / w) * 100, ((c * x + d * y) / h) * 100);
}
