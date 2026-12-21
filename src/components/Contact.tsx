import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import { Arrow } from './ui';
import s from './Contact.module.css';

export default function Contact({ project }: { project?: { title: string; inquiry: string } }) {
  const { t } = useTranslation();
  const subject = project ? '?subject=' + encodeURIComponent(t('contact.subject', { title: project.title })) : '';
  return (
    <section id="contato" className={project ? s.inquiry : 'section'}>
      <div className={project ? undefined : 'container'}>
        <p className="muted small">{t('contact.title')}</p>
        <h2 className={s.heading}>{project?.inquiry ?? t('contact.heading')}</h2>
        <p className={`muted ${s.hint}`}>{t('contact.hint')}</p>
        <div className={s.list}>
          <a href={`mailto:${site.email}${subject}`} className="btn">{t('contact.email')} <Arrow /></a>
          <a href={site.linkedin} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
          {!project && <a href={site.github} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}
          {site.cv && <a href={site.cv} className="btn btn--ghost" download>{t('contact.cv')}</a>}
        </div>
      </div>
    </section>
  );
}
