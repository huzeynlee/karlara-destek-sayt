'use client';

/*
 * "Baxılıb" column in the submissions list: a switch that marks a message handled (or not) in one click,
 * without opening it. Saves through the REST API, then refreshes the list (the unread count on the
 * dashboard follows).
 */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useConfig, useTranslation } from '@payloadcms/ui';
import { Check } from 'lucide-react';
import type { DefaultCellComponentProps } from 'payload';

const copy = {
  az: { on: 'Baxılıb', off: 'Yeni', mark: 'Baxılıb kimi işarələ', unmark: 'Yeni kimi saxla', fail: 'Saxlanmadı' },
  en: { on: 'Handled', off: 'New', mark: 'Mark as handled', unmark: 'Mark as new', fail: 'Not saved' },
  ru: { on: 'Обработано', off: 'Новое', mark: 'Отметить как обработанное', unmark: 'Вернуть в новые', fail: 'Не сохранено' },
} as const;

export function HandledCell({ cellData, rowData }: DefaultCellComponentProps) {
  const { config } = useConfig();
  const { i18n } = useTranslation();
  const router = useRouter();
  const t = copy[(i18n.language as keyof typeof copy) in copy ? (i18n.language as keyof typeof copy) : 'az'];
  const [on, setOn] = useState(Boolean(cellData));
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const toggle = async () => {
    const next = !on;
    setBusy(true);
    setFailed(false);
    setOn(next);
    try {
      const res = await fetch(`${config.routes.api}/submissions/${rowData.id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handled: next }),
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

  return (
    <button type="button" className="kd-handled" data-on={on ? '' : undefined} aria-pressed={on} disabled={busy} onClick={toggle} title={on ? t.unmark : t.mark}>
      <span className="kd-handled__box" aria-hidden>{on && <Check size={14} />}</span>
      {failed ? t.fail : on ? t.on : t.off}
    </button>
  );
}
