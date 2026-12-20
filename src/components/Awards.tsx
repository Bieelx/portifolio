import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { awards } from '../data/awards';
import { Arrow, Reveal, Section } from './ui';
import s from './Awards.module.css';

type AwardText = { title: string; badge: string; text: string };

export default function Awards() {
  const { t } = useTranslation();

  return (
    <Section id="reconhecimentos" title={t('awards.title')}>
      <ul className={s.list}>
        {awards.map((award, i) => {
          const tx = t(`awards.items.${award.id}`, { returnObjects: true }) as AwardText;
          const content = (
            <>
              <h3>{tx.title}</h3>
              <p className="muted small">{tx.text}</p>
              <span className="chip">{tx.badge}</span>
              {award.project && <Arrow />}
            </>
          );
          return (
            <li key={award.id}>
              <Reveal delay={i * 0.04}>
                {award.project ? (
                  <Link to={`/projetos/${award.project}/`} className={s.row}>
                    {content}
                  </Link>
                ) : (
                  <div className={s.row}>{content}</div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
