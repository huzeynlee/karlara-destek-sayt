'use client';

/*
 * The "Kəsim nöqtəsi" (focus) field of an image, picked by a click instead of typed as "50% 28%".
 * Payload's own image editor offers only a destructive crop here (no image sizes), so this field shows the
 * photo, a dot where the focus is, and how three crops of the site will look (portrait 4:5, square,
 * wide 16:9). Arrow keys move the dot by 2%. Empty = the site's default for that place.
 * Stored as the same text the site already reads (Media.focus → object-position).
 */
import { useField, useFormFields, useTranslation } from '@payloadcms/ui';
import type { KeyboardEvent, MouseEvent } from 'react';

const copy = {
  az: {
    label: 'Kəsim nöqtəsi',
    hint: 'Şəklin ən vacib yerinə (adətən üzə) basın: sayt şəkli kəsəndə bu nöqtə görünən hissədə qalır.',
    noImage: 'Əvvəl şəkli yükləyib saxlayın, sonra nöqtəni seçin.',
    reset: 'Sıfırla',
    auto: 'Seçilməyib: sayt öz qaydası ilə kəsir.',
    picked: 'Seçilib',
    previews: ['Portret (komanda)', 'Kvadrat', 'Geniş'],
    keys: 'Kəsim nöqtəsi: ox düymələri ilə dəyişin',
  },
  en: {
    label: 'Crop focus',
    hint: 'Click the most important part of the photo (usually a face): when the site crops the photo, this point stays in view.',
    noImage: 'Upload and save the image first, then pick the point.',
    reset: 'Reset',
    auto: 'Not set: the site crops in its own way.',
    picked: 'Set to',
    previews: ['Portrait (board)', 'Square', 'Wide'],
    keys: 'Crop focus: move it with the arrow keys',
  },
  ru: {
    label: 'Точка кадрирования',
    hint: 'Нажмите на самое важное место фото (обычно лицо): при обрезке на сайте эта точка останется видна.',
    noImage: 'Сначала загрузите и сохраните изображение, затем выберите точку.',
    reset: 'Сбросить',
    auto: 'Не выбрана: сайт обрезает по-своему.',
    picked: 'Выбрано',
    previews: ['Портрет (правление)', 'Квадрат', 'Широкое'],
    keys: 'Точка кадрирования: меняйте стрелками',
  },
} as const;

const parse = (v: unknown): [number, number] | null => {
  const m = typeof v === 'string' ? v.match(/^\s*(\d+(?:\.\d+)?)%\s+(\d+(?:\.\d+)?)%\s*$/) : null;
  return m ? [Number(m[1]), Number(m[2])] : null;
};
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

export function FocusPicker({ path }: { path: string }) {
  const { value, setValue } = useField<string>({ path });
  const url = useFormFields(([fields]) => fields.url?.value as string | undefined);
  const { i18n } = useTranslation();
  const t = copy[(i18n.language as keyof typeof copy) in copy ? (i18n.language as keyof typeof copy) : 'az'];
  const point = parse(value);
  const set = (x: number, y: number) => setValue(`${clamp(x)}% ${clamp(y)}%`);

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (!step) return;
    e.preventDefault();
    const [x, y] = point ?? [50, 50];
    set(x + step[0], y + step[1]);
  };
  const pos = point ? `${point[0]}% ${point[1]}%` : '50% 50%';

  return (
    <div className="field-type kd-focus">
      <span className="field-label">{t.label}</span>
      <p className="kd-focus__hint">{t.hint}</p>
      {url ? (
        <div className="kd-focus__body">
          <button type="button" className="kd-focus__pick" onClick={onClick} onKeyDown={onKey} aria-label={`${t.keys}. ${value || t.auto}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the admin panel has no next/image loader setup */}
            <img src={url} alt="" draggable={false} />
            {point && <span className="kd-focus__dot" style={{ left: `${point[0]}%`, top: `${point[1]}%` }} aria-hidden />}
          </button>
          <div className="kd-focus__side">
            <p className="kd-focus__value">{point ? `${t.picked}: ${value}` : t.auto}</p>
            {point && (
              <button type="button" className="kd-focus__reset" onClick={() => setValue('')}>
                {t.reset}
              </button>
            )}
            <ul className="kd-focus__previews" aria-hidden>
              {(['4 / 5', '1 / 1', '16 / 9'] as const).map((ratio, i) => (
                <li key={ratio}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="" style={{ aspectRatio: ratio, objectPosition: pos }} />
                  <small>{t.previews[i]}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="kd-focus__hint">{t.noImage}</p>
      )}
    </div>
  );
}
