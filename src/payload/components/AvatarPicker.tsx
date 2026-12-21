'use client';

/*
 * Account page: choose one of the five default avatars (components/avatars), shown while no profile photo
 * is uploaded. A radio group of pictures; the users field "avatarStyle" stores the choice.
 */
import { useField, useFormFields, useTranslation } from '@payloadcms/ui';
import { AvatarArt, avatarNames, avatarStyles, styleFor } from './avatars';

const copy = {
  az: { label: 'Avatar', hint: 'Profil şəkli yükləmədikdə bu görünür.', photo: 'Profil şəkli yüklənib: avatar onu silsəniz görünəcək.' },
  en: { label: 'Avatar', hint: 'Shown while no profile photo is uploaded.', photo: 'A profile photo is set: the avatar shows if you remove it.' },
  ru: { label: 'Аватар', hint: 'Показывается, пока фото профиля не загружено.', photo: 'Фото профиля загружено: аватар появится, если его удалить.' },
} as const;

export function AvatarPicker({ path }: { path: string }) {
  const { value, setValue } = useField<string>({ path });
  const id = useFormFields(([f]) => f.id?.value);
  const photo = useFormFields(([f]) => f.photo?.value);
  const { i18n } = useTranslation();
  const lang = (i18n.language === 'en' || i18n.language === 'ru' ? i18n.language : 'az') as keyof typeof copy;
  const t = copy[lang];
  const current = styleFor(value, id);
  return (
    <fieldset className="field-type kd-avatars">
      <legend className="field-label">{t.label}</legend>
      <p className="kd-avatars__hint">{photo ? t.photo : t.hint}</p>
      <div className="kd-avatars__list" role="radiogroup" aria-label={t.label}>
        {avatarStyles.map((s) => (
          <label key={s} className="kd-avatars__item" data-on={current === s ? '' : undefined}>
            <input type="radio" name={path} value={s} checked={current === s} onChange={() => setValue(s)} />
            <AvatarArt style={s} size={64} className="kd-avatars__art" />
            <span>{avatarNames[s][lang]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
