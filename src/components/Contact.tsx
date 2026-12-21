import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import { Arrow } from './ui';
import s from './Contact.module.css';

export default function Contact({ project }: { project?: { title: string; inquiry: string } }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState('');
  const subject = project ? '?subject=' + encodeURIComponent(t('contact.subject', { title: project.title })) : '';
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus(t('contact.copied'));
      setTimeout(() => setStatus(''), 2500);
    } catch {
      setStatus(site.email);
    }
  }

  return (
    <section id="contato" className={project ? s.inquiry : 'section'}>
      <div className={project ? undefined : 'container'}>
        <p className="muted small">{t('contact.title')}</p>
        <h2 className={s.heading}>{project?.inquiry ?? t('contact.heading')}</h2>
        <p className={`muted ${s.hint}`}>{t('contact.hint')}</p>
        <div className={s.list}>
          <a href={`mailto:${site.email}${subject}`} className="btn">{t('contact.email')} <Arrow /></a>
          <button className="btn btn--ghost" type="button" onClick={copy} aria-live="polite">
            {status && status !== site.email ? status : t('contact.copy')}
          </button>
          <a href={site.linkedin} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
          {!project && <a href={site.github} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}
          {site.cv && <a href={site.cv} className="btn btn--ghost" download>{t('contact.cv')}</a>}
        </div>
        {status === site.email && <p role="status" className={s.hint}>{site.email}</p>}
      </div>
    </section>
  );
}
