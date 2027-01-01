'use client';

/*
 * The "Kəsim nöqtəsi" (focus) field of an image, picked by a click instead of typed as "50% 28%".
 * Payload's own image editor offers only a destructive crop here (no image sizes), so this field shows the
 * photo, a dot where the focus is, and how three crops of the site will look (portrait 4:5, square,
 * wide 16:9). Arrow keys move the dot by 2%. Empty = the site's default for that place.
 * Stored as the same text the site already reads (Media.focus → object-position).
 * The photo shown is the one that will be saved: just picked, or changed in the photo editor (ImageEditor, which
 * also moves the point when it crops or turns the photo).
 */
import { useDocumentInfo, useField, useFormFields, useTranslation } from '@payloadcms/ui';
import { useEffect, type KeyboardEvent, type MouseEvent } from 'react';
import { focusText, parseFocus } from './image-editor/focus';
import { useObjectUrl } from './image-editor/useObjectUrl';

const copy = {
  az: {
    label: 'Kəsim nöqtəsi',
    hint: 'Şəklin ən vacib yerinə (adətən üzə) basın: sayt şəkli kəsəndə bu nöqtə görünən hissədə qalır.',
    noImage: 'Əvvəl şəkli seçin, sonra nöqtəni göstərin.',
    reset: 'Sıfırla',
    auto: 'Seçilməyib: sayt öz qaydası ilə kəsir.',
    picked: 'Seçilib',
    previews: ['Portret (komanda)', 'Kvadrat', 'Geniş'],
    keys: 'Kəsim nöqtəsi: ox düymələri ilə dəyişin',
  },
  en: {
    label: 'Crop focus',
    hint: 'Click the most important part of the photo (usually a face): when the site crops the photo, this point stays in view.',
    noImage: 'Choose the image first, then pick the point.',
    reset: 'Reset',
    auto: 'Not set: the site crops in its own way.',
    picked: 'Set to',
    previews: ['Portrait (board)', 'Square', 'Wide'],
    keys: 'Crop focus: move it with the arrow keys',
  },
  ru: {
    label: 'Точка кадрирования',
    hint: 'Нажмите на самое важное место фото (обычно лицо): при обрезке на сайте эта точка останется видна.',
    noImage: 'Сначала выберите изображение, затем укажите точку.',
    reset: 'Сбросить',
    auto: 'Не выбрана: сайт обрезает по-своему.',
    picked: 'Выбрано',
    previews: ['Портрет (правление)', 'Квадрат', 'Широкое'],
    keys: 'Точка кадрирования: меняйте стрелками',
  },
} as const;

export function FocusPicker({ path }: { path: string }) {
  const { value, setValue } = useField<string>({ path });
  // The File that waits for "Saxla"; null: the photo was taken out of the form with its "x"
  const file = useFormFields(([fields]) => fields?.file?.value) as File | null | undefined;
  const { data } = useDocumentInfo();
  const picked = useObjectUrl(file instanceof File ? file : null);
  const url = picked || (file === undefined ? (data?.url as string | undefined) : undefined);
  const { i18n } = useTranslation();
  const t = copy[(i18n.language as keyof typeof copy) in copy ? (i18n.language as keyof typeof copy) : 'az'];
  const point = parseFocus(value);
  const set = (x: number, y: number) => setValue(focusText(x, y));
  // A point of a photo that was taken out says nothing about the next one
  useEffect(() => {
    if (file === null && value) setValue('');
  }, [file, value, setValue]);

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
