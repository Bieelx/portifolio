import Contact from '../components/Contact';
import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { NotFound } from './NotFound';
import { projects } from '../data/projects';
import { imagesFor } from '../data/images';
import { site } from '../data/site';
import { Arrow, Cover, Reveal } from '../components/ui';
import type { ProjectText } from '../components/Work';
import s from './CasePage.module.css';

export default function CasePage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;

  const tx = t(`projects.${project.slug}`, { returnObjects: true }) as ProjectText;
  const screenshots = imagesFor(project.slug).slice(1);
  const order = project.galleryOrder ?? screenshots.map((_, i) => i);
  const gallery = order.map(i => screenshots[i]);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className={`container ${s.page}`}>
      <Link to="/#trabalho" className={`muted small ${s.back}`}>
        <span aria-hidden="true">←</span> {t('work.back')}
      </Link>

      <header className={s.head}>
        <h1>{tx.title}</h1>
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
        <Gallery key={project.slug} images={gallery} project={{ ...tx, gallery: order.map(i => tx.gallery?.[i] ?? '') }} mobile={project.mobile} />
      )}

      <Contact project={tx} />

      <Link to={`/projetos/${next.slug}/`} className={s.next}>
        <span className="muted small">{t('work.next')}</span>
        <span className={s.nextTitle}>
          {t(`projects.${next.slug}.title`)} <Arrow size={28} />
        </span>
      </Link>
    </article>
  );
}

function Gallery({ images, project, mobile }: { images: string[]; project: ProjectText; mobile?: boolean }) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<React.Touch | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const label = (i: number) => project.gallery?.[i] ?? `${project.title} · ${t('work.gallery')} ${i + 1}`;
  const move = (step: number) => {
    setSelected((i) => i === null ? null : (i + step + images.length) % images.length);
  };

  return (
    <section className={s.gallery} data-mobile={mobile}>
      <h2 className="muted small">{t('work.gallery')}</h2>
      <div>
        {images.map((src, i) => (
          <Reveal key={src} delay={(i % 2) * 0.1}>
            <button
              type="button"
              className={s.thumbnail}
              aria-haspopup="dialog"
              onClick={() => {
                setSelected(i);
                dialog.current?.showModal();
              }}
            >
              <img src={src} alt="" loading="lazy" decoding="async" />
              <span className="small muted">{label(i)}</span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label={`${t('work.gallery')} · ${project.title}`}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
        onTouchStart={(event) => {
          touch.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start || (window.visualViewport?.scale ?? 1) !== 1) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.clientX;
          if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.clientY))) move(dx < 0 ? 1 : -1);
        }}
      >
        <button type="button" className={s.close} aria-label={t('work.closeGallery')} onClick={() => dialog.current?.close()}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M5 19L19 5" />
          </svg>
        </button>
        {selected !== null && (
          <>
            <img key={images[selected]} src={images[selected]} alt={label(selected)} />
            <div className={s.controls}>
              <button type="button" aria-label={t('work.previousImage')} onClick={() => move(-1)}>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <p aria-live="polite" aria-atomic="true">
                {label(selected)}
                <span className="small muted">{selected + 1} / {images.length}</span>
              </p>
              <button type="button" aria-label={t('work.nextImage')} onClick={() => move(1)}>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
