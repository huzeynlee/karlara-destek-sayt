/*
 * The five default avatars of the admin panel (users who have not uploaded a photo), drawn in the site's
 * colours: navy #0A1D3D/#102B55, ocean #1769AA, electric #319ED0, sky #83D5E8, ice #E5F3FA. Abstract on
 * purpose: no faces, and no hands (the site never draws sign language). Square SVGs; made round by CSS.
 */
import { useId } from 'react';

export const avatarStyles = ['okean', 'iz', 'orbit', 'dag', 'mozaika'] as const;
export type AvatarStyle = (typeof avatarStyles)[number];

export const avatarNames: Record<AvatarStyle, { az: string; en: string; ru: string }> = {
  okean: { az: 'Okean', en: 'Ocean', ru: 'Океан' },
  iz: { az: 'Barmaq izi', en: 'Fingerprint', ru: 'Отпечаток' },
  orbit: { az: 'Orbit', en: 'Orbit', ru: 'Орбита' },
  dag: { az: 'Dağlar', en: 'Mountains', ru: 'Горы' },
  mozaika: { az: 'Mozaika', en: 'Mosaic', ru: 'Мозаика' },
};

/** A user without a chosen style still gets a steady one of the five, from their id */
export const styleFor = (style: unknown, id: unknown): AvatarStyle => {
  if (typeof style === 'string' && (avatarStyles as readonly string[]).includes(style)) return style as AvatarStyle;
  const n = String(id ?? '').split('').reduce((s, c) => s + c.charCodeAt(0), 0);
  return avatarStyles[n % avatarStyles.length];
};

export function AvatarArt({ style, size = 40, className }: { style: AvatarStyle; size?: number; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const g = (n: string) => `${uid}-${n}`;
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 80 80" aria-hidden focusable="false">
      {style === 'okean' && (
        <>
          <defs>
            <linearGradient id={g('a')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#102B55" />
              <stop offset="1" stopColor="#1769AA" />
            </linearGradient>
          </defs>
          <rect width="80" height="80" fill={`url(#${g('a')})`} />
          <circle cx="56" cy="22" r="9" fill="#83D5E8" opacity="0.9" />
          <path d="M0 46c10-7 20-7 30 0s20 7 30 0 14-6 20-3v37H0z" fill="#319ED0" opacity="0.75" />
          <path d="M0 56c10-6 20-6 30 0s20 6 30 0 14-5 20-2v26H0z" fill="#83D5E8" opacity="0.55" />
          <path d="M0 66c10-5 20-5 30 0s20 5 30 0 14-4 20-2v16H0z" fill="#E5F3FA" opacity="0.85" />
        </>
      )}
      {style === 'iz' && (
        <>
          <rect width="80" height="80" fill="#0A1D3D" />
          <g fill="none" stroke="#83D5E8" strokeLinecap="round" strokeWidth="2.4">
            {[8, 14, 20, 26, 32, 38].map((r, i) => (
              <path key={r} d={`M${40 - r} ${46 + i * 0.6}a${r} ${r * 1.12} 0 0 1 ${r * 2} 0`} opacity={1 - i * 0.12} strokeDasharray={i % 2 ? '18 6' : undefined} />
            ))}
            <path d="M40 46v12" opacity="0.9" />
          </g>
          <circle cx="40" cy="46" r="2.6" fill="#319ED0" />
        </>
      )}
      {style === 'orbit' && (
        <>
          <defs>
            <radialGradient id={g('b')} cx="0.3" cy="0.25" r="0.9">
              <stop offset="0" stopColor="#319ED0" />
              <stop offset="1" stopColor="#102B55" />
            </radialGradient>
          </defs>
          <rect width="80" height="80" fill={`url(#${g('b')})`} />
          <g fill="none" stroke="#E5F3FA" strokeWidth="1.6" opacity="0.7">
            <ellipse cx="40" cy="40" rx="30" ry="12" transform="rotate(-25 40 40)" />
            <ellipse cx="40" cy="40" rx="30" ry="12" transform="rotate(35 40 40)" opacity="0.6" />
          </g>
          <circle cx="40" cy="40" r="9" fill="#83D5E8" />
          <circle cx="64" cy="27" r="3.4" fill="#E5F3FA" />
          <circle cx="20" cy="58" r="2.6" fill="#83D5E8" />
        </>
      )}
      {style === 'dag' && (
        <>
          <defs>
            <linearGradient id={g('c')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E5F3FA" />
              <stop offset="1" stopColor="#83D5E8" />
            </linearGradient>
          </defs>
          <rect width="80" height="80" fill={`url(#${g('c')})`} />
          <circle cx="58" cy="24" r="8" fill="#319ED0" opacity="0.85" />
          <path d="M-4 80 24 38l12 16 10-12 38 38z" fill="#1769AA" />
          <path d="M24 38l7 10-5-1-4 5-3-6z" fill="#E5F3FA" opacity="0.9" />
          <path d="M18 80 48 50l36 30z" fill="#102B55" />
        </>
      )}
      {style === 'mozaika' && (
        <>
          <rect width="80" height="80" fill="#102B55" />
          {[
            ['#83D5E8', 0, 0], ['#319ED0', 1, 0], ['#17407A', 2, 0], ['#1769AA', 3, 0],
            ['#1769AA', 0, 1], ['#E5F3FA', 1, 1], ['#83D5E8', 2, 1], ['#319ED0', 3, 1],
            ['#319ED0', 0, 2], ['#17407A', 1, 2], ['#319ED0', 2, 2], ['#E5F3FA', 3, 2],
            ['#17407A', 0, 3], ['#83D5E8', 1, 3], ['#1769AA', 2, 3], ['#83D5E8', 3, 3],
          ].map(([c, x, y]) => (
            <rect key={`${x}-${y}`} x={6 + (x as number) * 17.5} y={6 + (y as number) * 17.5} width="15" height="15" rx={(x as number) + (y as number) === 3 ? 7.5 : 4} fill={c as string} />
          ))}
        </>
      )}
    </svg>
  );
}
