import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import photo from '../img/eu.webp';
import { Arrow, Reveal, Section } from './ui';
import s from './About.module.css';

type Area = { title: string; desc: string; project?: string };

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

      <h2 className={s.services}>{t('about.services')}</h2>
      <ul className={s.areas}>
        {areas.map((area) => (
          <li key={area.title}>
            <Link className={s.area} to={area.project ? `/projetos/${area.project}/` : '#contato'}>
              <h3>{area.title}</h3>
              <p className="muted small">{area.desc}</p>
              <span className="small">{area.project ? t(`projects.${area.project}.title`) : t('hero.talk')} <Arrow /></span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
