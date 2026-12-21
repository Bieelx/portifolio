import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useScroll } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { certifications, experiences, skills } from '../data/experience';
import { Reveal, Section } from './ui';
import s from './Trajectory.module.css';

type ExperienceText = { role: string; team: string; period: string; description: string };
type Soft = { title: string; proof: string };

// Mantém o conteúdo nativo visível até o fim do fechamento, inclusive no WebKit.
function toggleDetails(event: MouseEvent<HTMLElement>) {
  const details = event.currentTarget.closest('details');
  const list = details?.querySelector('ul');
  if (!details || !list || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();

  const opening = !details.open || details.hasAttribute('data-closing');
  const height = details.open ? list.offsetHeight : 0;
  const opacity = details.open ? Number(getComputedStyle(list).opacity) : 0;
  list.getAnimations().forEach(animation => animation.cancel());
  details.open = true;
  details.toggleAttribute('data-closing', !opening);
  const animation = list.animate(
    [
      { height: height + 'px', opacity },
      { height: (opening ? list.scrollHeight : 0) + 'px', opacity: opening ? 1 : 0 },
    ],
    { duration: 260, easing: getComputedStyle(details).getPropertyValue('--ease').trim() },
  );
  animation.onfinish = () => {
    details.open = opening;
    details.removeAttribute('data-closing');
  };
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className={s.block}>
      <h3 className="muted small">{title}</h3>
      <div>{children}</div>
    </Reveal>
  );
}

export default function Trajectory() {
  const { t } = useTranslation();
  const soft = t('path.soft', { returnObjects: true }) as Soft[];
  const languages = t('path.languageItems', { returnObjects: true }) as string[];

  // A linha do tempo se desenha conforme a rolagem.
  const timeline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 70%', 'end 55%'] });

  return (
    <Section id="trajetoria" title={t('path.title')}>
      <div className={s.block}>
        <h3 className="muted small">{t('path.experience')}</h3>
        <div ref={timeline} className={s.timeline}>
          <motion.span className={s.progress} style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          <ol>
            {experiences.map((exp, i) => {
              const tx = t(`experience.${exp.id}`, { returnObjects: true }) as ExperienceText;
              return (
                <li key={exp.id}>
                  <Reveal delay={i * 0.05}>
                    <span className={s.dot} aria-hidden="true" />
                    <p className="muted small">{tx.period}</p>
                    <h4>{tx.role}</h4>
                    <p className="muted small">{[exp.company, tx.team].filter(Boolean).join(', ')}</p>
                    <p className={s.desc}>{tx.description}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <Block title={t('path.education')}>
        <h4>{t('path.educationItem.degree')}</h4>
        <p className="muted small">
          {t('path.educationItem.school')}, {t('path.educationItem.period')}
        </p>
      </Block>

      <Block title={t('path.hardSkills')}>
        <p>{skills.join(' · ')}</p>
      </Block>

      <details className={s.more}>
        <summary onClick={toggleDetails}>{t('path.softSkills')}</summary>
        <ul className={s.rows}>
          {soft.map(item => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p className="muted small">{item.proof}</p>
            </li>
          ))}
        </ul>
      </details>

      <details className={s.more}>
        <summary onClick={toggleDetails}>{t('path.certifications')}</summary>
        <ul className={s.rows}>
          {certifications.map(cert => (
            <li key={cert.name}>
              <h4>{cert.name}</h4>
              <p className="muted small">{cert.issuer}</p>
            </li>
          ))}
        </ul>
      </details>

      <Block title={t('path.languages')}>
        <p>{languages.join(', ')}</p>
      </Block>
    </Section>
  );
}
