'use client';

/*
 * "Plana qayıt" beside the save button of a post's form (collections/SocialPosts): to the month the post stands
 * in on the social media page. Payload's own breadcrumb leads to the plain list, and after a new post is saved
 * the browser's Back opens the empty form again.
 */
import { useConfig, useFormFields, useTranslation } from '@payloadcms/ui';
import { CalendarDays } from 'lucide-react';
import { langOf } from '../components/sections';

const copy = { az: 'Plana qayıt', en: 'Back to the plan', ru: 'Вернуться к плану' } as const;

export function BackToPlan() {
  const { config } = useConfig();
  const { i18n } = useTranslation();
  const date = useFormFields(([fields]) => fields?.date?.value);
  // YYYY-MM in Baku, like bakuDay in calendar.ts, which is for the server only
  const time = typeof date === 'string' || date instanceof Date ? new Date(date) : null;
  const [year, month] = time && !Number.isNaN(time.getTime()) ? time.toLocaleDateString('sv-SE', { timeZone: 'Asia/Baku' }).split('-').map(Number) : [];
  return (
    <a className="kd-back-plan" href={`${config.routes.admin}/sosial-media${year ? `?il=${year}&ay=${month}` : ''}`}>
      <CalendarDays size={18} aria-hidden /> {copy[langOf(i18n.language)]}
    </a>
  );
}
