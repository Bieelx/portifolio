import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { projects } from '../data/projects';
import { imagesFor } from '../data/images';
import { Arrow, Cover, Reveal, Section } from './ui';
import s from './Work.module.css';

export type ProjectText = { title: string; summary: string; body: string; features: string[]; badge?: string; gallery?: string[] };

export default function Work() {
  const { t } = useTranslation();
  const text = (slug: string) => t(`projects.${slug}`, { returnObjects: true }) as ProjectText;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  // Prévia que segue o cursor na lista de outros projetos.
  const [preview, setPreview] = useState<string | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });
  const follow = (event: MouseEvent) => {
    x.set(event.clientX);
    y.set(event.clientY);
  };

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
                  <p className={s.tags}>
                    <span className="chip">{p.org}</span>
                    {tx.badge && <span className="chip">{tx.badge}</span>}
                  </p>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal>
        <h3 className={`muted ${s.othersTitle}`}>{t('work.others')}</h3>
        <ul className={s.others} onMouseMove={follow} onMouseLeave={() => setPreview(null)}>
          {others.map((p) => {
            const tx = text(p.slug);
            return (
              <li key={p.slug} onMouseEnter={() => setPreview(imagesFor(p.slug)[0] ?? null)}>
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

      <AnimatePresence>
        {preview && (
          <motion.img
            key="preview"
            src={preview}
            alt=""
            className={s.preview}
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
