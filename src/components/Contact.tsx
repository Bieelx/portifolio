import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import { Arrow, Reveal, Words } from './ui';
import s from './Contact.module.css';

export default function Contact() {
  const { t } = useTranslation();
  const links = [
    site.email && { label: t('contact.email'), href: `mailto:${site.email}` },
    { label: 'LinkedIn', href: site.linkedin },
    { label: 'GitHub', href: site.github },
    site.cv && { label: t('contact.cv'), href: site.cv },
  ].filter((link) => !!link);

  return (
    <section id="contato" className="section">
      <div className="container">
        <p className="muted small">{t('contact.title')}</p>
        <h2 className={s.heading}>
          <Words text={t('contact.heading')} />
        </h2>
        <Reveal delay={0.3}>
          <ul className={s.list}>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={link.href.startsWith('mailto:') ? 'btn' : 'btn btn--ghost'} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {link.label} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
