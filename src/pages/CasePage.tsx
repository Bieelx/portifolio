import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { projects } from '../data/projects';
import { imagesFor } from '../data/images';
import { site } from '../data/site';
import { Arrow, Cover, Reveal, Words } from '../components/ui';
import type { ProjectText } from '../components/Work';
import s from './CasePage.module.css';

export default function CasePage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const title = project ? t(`projects.${project.slug}.title`) : '';

  useEffect(() => {
    if (title) document.title = `${title} · ${site.name}`;
  }, [title]);

  if (!project) return <Navigate to="/" replace />;

  const tx = t(`projects.${project.slug}`, { returnObjects: true }) as ProjectText;
  const gallery = imagesFor(project.slug).slice(1);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className={`container ${s.page}`}>
      <Link to="/#trabalho" className={`muted small ${s.back}`}>
        <span aria-hidden="true">←</span> {t('work.back')}
      </Link>

      <header className={s.head}>
        <h1>
          <Words text={tx.title} />
        </h1>
        <Reveal delay={0.25}>
          <p className={s.summary}>{tx.summary}</p>
          <p className={s.tags}>
            <span className="chip">
              {project.org}, {project.year}
            </span>
            {tx.badge && <span className="chip">{tx.badge}</span>}
            {project.access && <span className="chip">{t(`work.${project.access}`)}</span>}
            {project.links?.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={`chip ${s.ext}`}>
                {link.label} <Arrow size={11} />
              </a>
            ))}
          </p>
        </Reveal>
      </header>

      <Reveal delay={0.35}>
        <Cover slug={project.slug} eager />
      </Reveal>

      <div className={s.content}>
        <Reveal className={s.aside}>
          <h2 className="muted small">{t('work.stack')}</h2>
          <p className={s.tags}>
            {project.stack.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </p>
        </Reveal>

        <div className={s.body}>
          {tx.body.split('\n\n').map((paragraph, i) => (
            <Reveal key={i}>
              <p>{paragraph}</p>
            </Reveal>
          ))}

          <h2 className="muted small">{t('work.built')}</h2>
          <ul className={s.features}>
            {tx.features.map((feature, i) => (
              <li key={feature}>
                <Reveal delay={i * 0.05}>{feature}</Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {gallery.length > 0 && (
        <section className={s.gallery} data-mobile={project.mobile}>
          <h2 className="muted small">{t('work.gallery')}</h2>
          <div>
            {gallery.map((src, i) => (
              <Reveal key={src} delay={(i % 2) * 0.1}>
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <figure>
                    <img
                      src={src}
                      alt={tx.gallery?.[i] ? '' : `${tx.title} · ${t('work.gallery')} ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                    {tx.gallery?.[i] && <figcaption className="small muted">{tx.gallery[i]}</figcaption>}
                  </figure>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <Link to={`/projetos/${next.slug}/`} className={s.next}>
        <span className="muted small">{t('work.next')}</span>
        <span className={s.nextTitle}>
          {t(`projects.${next.slug}.title`)} <Arrow size={28} />
        </span>
      </Link>
    </article>
  );
}
