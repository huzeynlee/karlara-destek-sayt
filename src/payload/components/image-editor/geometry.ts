/*
 * The photo editor's geometry (ImageEditor.tsx): pure functions, no canvas, so they can be tested alone.
 *
 * "The turned picture" is the photo after the quarter turns and mirroring, W × H pixels of the original file.
 * The crop is a rectangle in those pixels, kept by its centre. When the photo is straightened, the crop stays
 * upright on the screen and the picture tilts under it, so in the picture's own pixels it is a tilted rectangle:
 * it must lie inside W × H, otherwise the result would have empty corners. fit() makes it so.
 */

export type Crop = { x: number; y: number; w: number; h: number };
export type RatioKey = 'free' | 'square' | 'portrait' | 'wide' | 'classic' | 'story';
export type Edits = {
  /** quarter turns to the right, done after the mirroring */
  turns: number;
  mirror: boolean;
  /** straightening, degrees to the right */
  angle: number;
  /** what the user chose; null is the whole picture. What is really cut is cropOf(): smaller when tilted */
  crop: Crop | null;
  ratio: RatioKey;
  light: number;
  contrast: number;
  colour: number;
  warmth: number;
};

export const untouched: Edits = { turns: 0, mirror: false, angle: 0, crop: null, ratio: 'free', light: 0, contrast: 0, colour: 0, warmth: 0 };
/** Width divided by height; 0 is any shape */
export const ratios: Record<RatioKey, number> = { free: 0, square: 1, portrait: 4 / 5, wide: 16 / 9, classic: 4 / 3, story: 9 / 16 };

const rad = (deg: number) => (deg * Math.PI) / 180;
const clamp = (n: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, n)));

/** A screen direction (right, down) in the tilted picture's own pixels */
export function toPicture(dx: number, dy: number, angle: number): [number, number] {
  const c = Math.cos(rad(angle));
  const s = Math.sin(rad(angle));
  return [dx * c + dy * s, dy * c - dx * s];
}
/** And back: a direction in the picture's pixels as it is seen on the screen */
export const toScreen = (dx: number, dy: number, angle: number) => toPicture(dx, dy, -angle);

export const turnedSize = (w: number, h: number, turns: number): [number, number] => (turns % 2 ? [h, w] : [w, h]);

/** How far the tilted crop reaches from its centre, along the picture's sides */
const reach = (c: Crop, angle: number): [number, number] => {
  const cos = Math.abs(Math.cos(rad(angle)));
  const sin = Math.abs(Math.sin(rad(angle)));
  return [(c.w * cos + c.h * sin) / 2, (c.w * sin + c.h * cos) / 2];
};

const inside = (c: Crop, angle: number, W: number, H: number) => {
  const [rx, ry] = reach(c, angle);
  const slack = 1e-6 * Math.max(W, H);
  return c.x - rx >= -slack && c.y - ry >= -slack && c.x + rx <= W + slack && c.y + ry <= H + slack;
};

/** The nearest crop of the same shape with no empty corners: no smaller than needed, moved no further than needed */
export function fit(c: Crop, angle: number, W: number, H: number): Crop {
  const [rx, ry] = reach(c, angle);
  const k = Math.min(1, W / (2 * rx), H / (2 * ry));
  return { w: c.w * k, h: c.h * k, x: clamp(c.x, rx * k, W - rx * k), y: clamp(c.y, ry * k, H - ry * k) };
}

const whole = (W: number, H: number): Crop => ({ x: W / 2, y: H / 2, w: W, h: H });

/** What is cut from a turned picture of W × H */
export const cropOf = (e: Pick<Edits, 'crop' | 'angle'>, W: number, H: number) => fit(e.crop ?? whole(W, H), e.angle, W, H);

/** Smallest side of a crop: still wide enough on the screen to be held by a finger */
const minSide = (W: number, H: number) => Math.min(W, H, Math.max(24, 0.1 * Math.max(W, H)));

/** Moves the frame by a screen direction; it slides along the picture's edges */
export function move(c: Crop, dx: number, dy: number, angle: number, W: number, H: number): Crop {
  const [px, py] = toPicture(dx, dy, angle);
  return fit({ ...c, x: c.x + px, y: c.y + py }, angle, W, H);
}

/** Smaller or larger around its centre, same shape */
export function scale(c: Crop, k: number, angle: number, W: number, H: number): Crop {
  const min = minSide(W, H);
  const factor = k < 1 ? Math.min(1, Math.max(k, min / c.w, min / c.h)) : k;
  return fit({ ...c, w: c.w * factor, h: c.h * factor }, angle, W, H);
}

/**
 * Drags a side (hx or hy is 0) or a corner by a screen direction: hx, hy say which one (-1 left/top, 1 right/bottom).
 * The opposite side stays where it is. Stops at the picture's edge; a free corner slides along it.
 */
export function resize(c: Crop, hx: number, hy: number, dx: number, dy: number, angle: number, ratio: number, W: number, H: number): Crop {
  const min = minSide(W, H);
  let w = hx ? Math.max(min, c.w + hx * dx) : c.w;
  let h = hy ? Math.max(min, c.h + hy * dy) : c.h;
  if (ratio) {
    if (hx && hy) w = Math.max(w, h * ratio);
    else if (hy) w = h * ratio;
    w = Math.max(w, min, min * ratio);
    h = w / ratio;
  }
  const at = (nw: number, nh: number): Crop => {
    const [ox, oy] = toPicture((hx * (nw - c.w)) / 2, (hy * (nh - c.h)) / 2, angle);
    return { x: c.x + ox, y: c.y + oy, w: nw, h: nh };
  };
  // The sizes that fit form a convex set around the present one: halving finds the last one on the way
  const reachTo = (fw: number, fh: number, tw: number, th: number): [number, number] => {
    if (inside(at(tw, th), angle, W, H)) return [tw, th];
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (inside(at(fw + (tw - fw) * mid, fh + (th - fh) * mid), angle, W, H)) lo = mid;
      else hi = mid;
    }
    return [fw + (tw - fw) * lo, fh + (th - fh) * lo];
  };
  let [nw, nh] = reachTo(c.w, c.h, w, h);
  if (!ratio && hx && hy) {
    [nw, nh] = reachTo(nw, nh, w, nh);
    [nw, nh] = reachTo(nw, nh, nw, h);
  }
  return fit(at(nw, nh), angle, W, H);
}

/** The largest crop of a shape, around the present centre. Kept for an upright picture: cropOf() tilts it */
export const largest = (c: Crop, ratio: number, W: number, H: number) => fit({ ...c, w: ratio * 2 * (W + H), h: 2 * (W + H) }, 0, W, H);

/** A quarter turn of everything seen: right (1) or left (-1). W × H is the picture before it */
export function turn(e: Edits, way: 1 | -1, W: number, H: number): Edits {
  const turns = (e.turns + way + 4) % 4;
  if (!e.crop) return { ...e, turns };
  const { x, y, w, h } = e.crop;
  let crop: Crop = way === 1 ? { x: H - y, y: x, w: h, h: w } : { x: y, y: W - x, w: h, h: w };
  // A chosen shape stays the chosen shape (a 4:5 post must not become 5:4)
  const r = ratios[e.ratio];
  if (r) crop = fit({ ...crop, w: Math.sqrt(w * h * r), h: Math.sqrt((w * h) / r) }, 0, H, W);
  return { ...e, turns, crop };
}

/** Mirrors everything seen: left-right, or upside down */
export function flip(e: Edits, upsideDown: boolean, W: number, H: number): Edits {
  const crop = e.crop && { ...e.crop, ...(upsideDown ? { y: H - e.crop.y } : { x: W - e.crop.x }) };
  // Mirroring swaps left and right turns; upside down is left-right plus a half turn
  return { ...e, crop, mirror: !e.mirror, angle: e.angle ? -e.angle : 0, turns: ((upsideDown ? 6 : 4) - e.turns) % 4 };
}

/** Canvas matrix (a, b, c, d, e, f) from the original file's pixels to the turned picture's */
export function orient(turns: number, mirror: boolean, w: number, h: number): [number, number, number, number, number, number] {
  const [a, b, c, d, e, f] = [
    [1, 0, 0, 1, 0, 0],
    [0, 1, -1, 0, h, 0],
    [-1, 0, 0, -1, w, h],
    [0, -1, 1, 0, 0, w],
  ][turns];
  return mirror ? [-a, -b, c, d, e + a * w, f + b * w] : [a, b, c, d, e, f];
}

/**
 * How the editor shows a crop: the picture's enlargement against the upright picture that fills the stage, and
 * the frame's centre from the stage's centre (in picture pixels times the enlargement). Straightening enlarges the
 * picture just enough that the whole-picture frame keeps its place; the frame never leaves the stage.
 */
export function view(c: Crop, angle: number, W: number, H: number): { zoom: number; x: number; y: number } {
  const cover = Math.abs(Math.cos(rad(angle))) + Math.abs(Math.sin(rad(angle))) * Math.max(W / H, H / W);
  const zoom = Math.min(cover, W / c.w, H / c.h);
  const [x, y] = toScreen((c.x - W / 2) * zoom, (c.y - H / 2) * zoom, angle);
  const freeX = (W - c.w * zoom) / 2;
  const freeY = (H - c.h * zoom) / 2;
  return { zoom, x: clamp(x, -freeX, freeX), y: clamp(y, -freeY, freeY) };
}

/** Did the crop, a turn, a flip or the straightening change what is in the picture (not only its colours)? */
export function reshaped(e: Edits, W: number, H: number) {
  if (e.turns || e.mirror || e.angle) return true;
  const c = cropOf(e, W, H);
  return W - c.w > 1 || H - c.h > 1;
}
