import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { projects } from '../data/projects';
import { Arrow, Cover, Reveal, Section } from './ui';
import s from './Work.module.css';

export type ProjectText = { title: string; summary: string; body: string; features: string[]; badge?: string; gallery?: string[] };

export default function Work() {
  const { t } = useTranslation();
  const text = (slug: string) => t(`projects.${slug}`, { returnObjects: true }) as ProjectText;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section id="trabalho" title={t('work.title')}>
      <ul className={s.cases}>
        {featured.map((p, i) => {
          const tx = text(p.slug);
          return (
            <li key={p.slug}>
              <Reveal delay={i % 2 ? 0.1 : 0}>
                <Link to={`/projetos/${p.slug}/`} className={s.case}>
                  <div className={s.media}>
                    <Cover slug={p.slug} eager={i === 0} />
                    <span className={s.go} aria-hidden="true">
                      <Arrow size={16} />
                    </span>
                  </div>
                  <div className={s.head}>
                    <h3>{tx.title}</h3>
                    <span className="muted small">{p.year}</span>
                  </div>
                  <p className="muted">{tx.summary}</p>
                  {tx.badge && (
                    <p className={s.tags}>
                      {p.org !== tx.title && <span className="chip">{p.org}</span>}
                      <span className="chip">{tx.badge}</span>
                    </p>
                  )}
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal>
        <h3 className={`muted ${s.othersTitle}`}>{t('work.others')}</h3>
        <ul className={s.others}>
          {others.map((p) => {
            const tx = text(p.slug);
            return (
              <li key={p.slug}>
                <Link to={`/projetos/${p.slug}/`} className={s.other}>
                  <h4>{tx.title}</h4>
                  <p className="muted small">{tx.badge}</p>
                  <span className="muted small">{p.year}</span>
                  <Arrow />
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
