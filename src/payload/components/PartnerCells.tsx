'use client';

/*
 * Columns of the partners list (collections/Content.ts Partners).
 * - PartnerNameCell: the logo on its white plate, or the initials, with the name, so a partner is recognised
 *   at a glance and a missing logo shows; a hidden partner says so under its name. Links to the partner.
 * - PartnerSwitchCell: "on the home page", "on the About page" and "hidden" as switches that save through the
 *   REST API in one click, without opening the partner (like HandledCell); the site follows at once.
 */
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Link, useConfig, useListRelationships, useTranslation } from '@payloadcms/ui';
import { getTranslation } from '@payloadcms/translations';
import { EyeOff } from 'lucide-react';
import type { CheckboxFieldClient, DefaultCellComponentProps, TextFieldClient } from 'payload';
import { partnerInitials } from '../../components/ui/PartnerLogo';

const copy = {
  az: { hidden: 'Saytda gizlidir', unnamed: 'Adsız', fail: 'Saxlanmadı' },
  en: { hidden: 'Hidden on the site', unnamed: 'No name', fail: 'Not saved' },
  ru: { hidden: 'Скрыт на сайте', unnamed: 'Без названия', fail: 'Не сохранено' },
} as const;
const useCopy = () => {
  const { i18n } = useTranslation();
  return copy[(i18n.language as keyof typeof copy) in copy ? (i18n.language as keyof typeof copy) : 'az'];
};

/** The list does not fall back to Azerbaijani: a name not translated yet is empty there, its address is not */
const nameOf = (row: Record<string, unknown>) => String(row.name || row.slug || '');

export function PartnerNameCell({ rowData, link, linkURL, collectionSlug }: DefaultCellComponentProps<TextFieldClient>) {
  const { config } = useConfig();
  const t = useCopy();
  // The list gives the logo as an id; Payload's own loader fetches all of a list's related images in one request
  const { documents, getRelationships } = useListRelationships();
  const logo = rowData.logo as number | string | { id: number | string } | null | undefined;
  const id = logo && typeof logo === 'object' ? logo.id : logo;
  useEffect(() => {
    if (id) getRelationships([{ relationTo: 'media', value: id }]);
  }, [id, getRelationships]);
  const doc = id ? (documents.media?.[id] as { url?: string | null } | false | null | undefined) : null;
  const url = doc ? doc.url : null;
  const name = nameOf(rowData) || t.unnamed;
  const body = (
    <>
      <span className="kd-partner-cell__logo" data-empty={url ? undefined : ''} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element -- the admin panel has no next/image loader setup */}
        {url ? <img src={url} alt="" loading="lazy" decoding="async" /> : id ? null : partnerInitials(name)}
      </span>
      <span className="kd-partner-cell__text">
        <span className="kd-partner-cell__name">{name}</span>
        {rowData.hidden && (
          <span className="kd-partner-cell__hidden">
            <EyeOff size={13} aria-hidden /> {t.hidden}
          </span>
        )}
      </span>
    </>
  );
  const look = { className: 'kd-partner-cell', 'data-hidden': rowData.hidden ? '' : undefined };
  if (!link || rowData.id == null) return <span {...look}>{body}</span>;
  return (
    <Link {...look} prefetch={false} href={linkURL || `${config.routes.admin}/collections/${collectionSlug}/${rowData.id}`}>
      {body}
    </Link>
  );
}

export function PartnerSwitchCell({ cellData, rowData, field, collectionSlug }: DefaultCellComponentProps<CheckboxFieldClient>) {
  const { config } = useConfig();
  const { i18n } = useTranslation();
  const t = useCopy();
  const router = useRouter();
  const saved = Boolean(cellData);
  const [on, setOn] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // The list was refreshed with another value (changed elsewhere): show that one
  useEffect(() => setOn(saved), [saved]);

  const toggle = async () => {
    if (busy) return;
    const next = !on;
    setBusy(true);
    setFailed(false);
    setOn(next);
    try {
      const res = await fetch(`${config.routes.api}/${collectionSlug}/${rowData.id}?depth=0`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field.name]: next }),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.refresh();
    } catch {
      setOn(!next);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const label = field.label ? getTranslation(field.label, i18n) : field.name;
  // aria-disabled, not disabled: a disabled button would lose the keyboard focus while it saves
  return (
    <span className="kd-pswitch-cell">
      <button type="button" role="switch" aria-checked={on} aria-disabled={busy || undefined} aria-label={`${label}: ${nameOf(rowData) || t.unnamed}`} title={label} className="kd-pswitch" data-field={field.name} onClick={toggle}>
        <span className="kd-pswitch__track" aria-hidden><span /></span>
      </button>
      <span role="status" className="kd-pswitch__fail">{failed ? t.fail : ''}</span>
    </span>
  );
}
