/*
 * Colour changes of the photo editor (ImageEditor.tsx), on plain pixel data: Safari has no canvas filter.
 * One function for the preview and the saved file, so both look the same. Sliders go from -100 to 100, 0 changes
 * nothing. Black and white stay in place (no washed-out or burnt areas), so the sliders are safe to pull far.
 */

export type Colour = { light: number; contrast: number; colour: number; warmth: number };

export const colourless = (c: Colour) => !c.light && !c.contrast && !c.colour && !c.warmth;

/** What each of the 256 levels of red, green and blue becomes (warmth, then light, then contrast) */
export function curves({ light, contrast, warmth }: Colour): [Float32Array, Float32Array, Float32Array] {
  const gamma = 2 ** (-light / 100);
  const k = contrast / 100;
  const w = warmth / 100;
  const tone = (v: number) => {
    const lit = Math.min(1, v) ** gamma;
    if (k > 0) return lit + k * (lit * lit * lit * (lit * (lit * 6 - 15) + 10) - lit);
    return 0.5 + (lit - 0.5) * (1 + 0.6 * k);
  };
  const curve = (gain: number) => Float32Array.from({ length: 256 }, (_, i) => 255 * tone((i / 255) * gain));
  return [curve(1 + 0.2 * w), curve(1 + 0.04 * w), curve(1 - 0.2 * w)];
}

/** Changes RGBA pixels in place; transparency is left alone */
export function recolour(px: Uint8ClampedArray, c: Colour) {
  if (colourless(c)) return;
  const [red, green, blue] = curves(c);
  const s = 1 + (c.colour < 0 ? c.colour : 0.9 * c.colour) / 100;
  for (let i = 0; i < px.length; i += 4) {
    const r = red[px[i]];
    const g = green[px[i + 1]];
    const b = blue[px[i + 2]];
    const grey = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    px[i] = grey + (r - grey) * s;
    px[i + 1] = grey + (g - grey) * s;
    px[i + 2] = grey + (b - grey) * s;
  }
}
