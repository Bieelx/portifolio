import { useTranslation } from 'react-i18next';
import photo from '../img/eu.webp';
import { Reveal, Section } from './ui';
import s from './About.module.css';

type Area = { title: string; desc: string };

export default function About() {
  const { t } = useTranslation();
  const text = t('about.text', { returnObjects: true }) as string[];
  const areas = t('about.areas', { returnObjects: true }) as Area[];

  return (
    <Section id="sobre" title={t('about.title')}>
      <div className={s.intro}>
        <Reveal className={s.photo}>
          <img src={photo} alt={t('about.photoAlt')} width="900" height="1200" loading="lazy" decoding="async" />
        </Reveal>
        <div className={s.text}>
          {text.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <ul className={s.areas}>
        {areas.map((area, i) => (
          <li key={area.title}>
            <Reveal delay={i * 0.1} className={s.area}>
              <h3>{area.title}</h3>
              <p className="muted small">{area.desc}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
