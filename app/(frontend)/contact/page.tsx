'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import { getTranslations } from '@/lib/i18n/translations';
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_URL } from '@/lib/content/contact';

export default function ContactPage() {
  const { locale } = useLocale();
  const t = getTranslations(locale);
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.contact.emailSubject)}`;

  return (
    <div className="contact-page">
      <section className="contact-header">
        <p className="contact-header__label">{t.nav.contact}</p>
        <h1 className="contact-header__headline reveal">
          {locale === 'de' ? 'Beginne das Gespräch.' : 'Begin the conversation.'}
        </h1>
        <p className="contact-header__sub">
          {locale === 'de'
            ? 'Sitzungen auf Deutsch und Englisch — persönlich und online.'
            : 'Sessions in German and English — in person and remotely.'}
        </p>
      </section>

      <section className="contact-body">
        <div className="contact-body__inner">
          <p className="contact-invite">{t.contact.invite}</p>

          <div className="contact-option">
            <a href={mailto} className="contact-option__btn">
              {t.contact.emailCta}
            </a>
            <p className="contact-option__detail">{CONTACT_EMAIL}</p>
          </div>

          <div className="contact-option">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-option__btn contact-option__btn--outline"
            >
              {t.contact.whatsappCta}
            </a>
            <p className="contact-option__detail">{WHATSAPP_NUMBER}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
