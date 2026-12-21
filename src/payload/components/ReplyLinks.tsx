'use client';

/*
 * Sidebar of a submission: answer it in one click (e-mail, WhatsApp, phone call). The e-mail subject is
 * in the language the visitor used on the site; the visitor's message is not copied into the reply.
 * WhatsApp shows only for a number that reads cleanly as an Azerbaijani mobile/landline (994…).
 */
import { useFormFields, useTranslation } from '@payloadcms/ui';
import { Mail, MessageCircle, Phone } from 'lucide-react';

const copy = {
  az: { title: 'Cavab ver', mail: 'E-poçtla yaz', wa: 'WhatsApp-da yaz', call: 'Zəng et', none: 'Əlaqə məlumatı yoxdur.', after: 'Cavab verdikdən sonra "Baxılıb" qutusunu işarələyin.' },
  en: { title: 'Reply', mail: 'Write an email', wa: 'Write on WhatsApp', call: 'Call', none: 'No contact details.', after: 'After replying, tick "Handled".' },
  ru: { title: 'Ответить', mail: 'Написать письмо', wa: 'Написать в WhatsApp', call: 'Позвонить', none: 'Нет контактных данных.', after: 'После ответа отметьте «Обработано».' },
} as const;

const subjects: Record<string, string> = {
  az: 'Karlara Dəstək: müraciətinizə cavab',
  en: 'Karlara Dəstək: reply to your message',
  ru: 'Karlara Dəstək: ответ на ваше обращение',
};

/** 994XXXXXXXXX from the usual ways of writing an Azerbaijani number, else null */
function waNumber(phone: string) {
  const d = phone.replace(/\D/g, '');
  if (/^994\d{9}$/.test(d)) return d;
  if (/^0\d{9}$/.test(d)) return `994${d.slice(1)}`;
  if (/^\d{9}$/.test(d)) return `994${d}`;
  return null;
}

export function ReplyLinks() {
  const email = useFormFields(([f]) => f.email?.value as string | undefined)?.trim();
  const phone = useFormFields(([f]) => f.phone?.value as string | undefined)?.trim();
  const siteLang = useFormFields(([f]) => f.locale?.value as string | undefined);
  const { i18n } = useTranslation();
  const t = copy[(i18n.language as keyof typeof copy) in copy ? (i18n.language as keyof typeof copy) : 'az'];
  const wa = phone ? waNumber(phone) : null;
  const subject = encodeURIComponent(subjects[siteLang ?? 'az'] ?? subjects.az);

  return (
    <div className="kd-reply">
      <strong>{t.title}</strong>
      {email || phone ? (
        <div className="kd-reply__links">
          {email && (
            <a href={`mailto:${email}?subject=${subject}`}>
              <Mail size={16} aria-hidden /> {t.mail}
            </a>
          )}
          {wa && (
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden /> {t.wa}
            </a>
          )}
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
              <Phone size={16} aria-hidden /> {t.call}
            </a>
          )}
        </div>
      ) : (
        <p>{t.none}</p>
      )}
      <p>{t.after}</p>
    </div>
  );
}
