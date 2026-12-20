import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { imagesFor } from '../data/images';
import photo from '../img/eu.webp';
import { Arrow, CountUp, Reveal, Words } from './ui';
import s from './Hero.module.css';

type Stat = { value: string; label: string };

const EASE = [0.22, 1, 0.36, 1] as const;
// Baralho: os quatro primeiros cases que têm print.
const DECK = projects.map((p) => ({ slug: p.slug, src: imagesFor(p.slug)[0] })).filter((c) => c.src).slice(0, 4);

// Índice que avança sozinho a cada `ms`. Para com `paused`.
function useCycle(length: number, ms: number, paused: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => clearInterval(id);
  }, [length, ms, paused]);
  return index;
}

// Posição no baralho: 0 é a carta da frente; a última posição é "saiu de cena".
function slot(pos: number, last: number) {
  if (pos === last) return { x: '34%', y: 24, rotate: 12, scale: 0.94, opacity: 0 };
  return { x: '0%', y: pos * -26, rotate: [0, -3.5, 3.5][pos] ?? 0, scale: 1 - pos * 0.07, opacity: 1 };
}

export default function Hero() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const stats = t('stats', { returnObjects: true }) as Stat[];
  const rotating = t('hero.rotating', { returnObjects: true }) as string[];

  const word = useCycle(rotating.length, 2600, reduced);
  const [hovering, setHovering] = useState(false);
  const top = useCycle(DECK.length, 3400, reduced || hovering);
  const front = DECK[top];

  // O baralho inclina de leve na direção do cursor.
  const mx = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const rotateY = useTransform(mx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(my, [-0.5, 0.5], [7, -7]);
  const tilt = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - box.left) / box.width - 0.5);
    my.set((event.clientY - box.top) / box.height - 0.5);
  };
  const rest = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <header className={`container ${s.hero}`} onMouseMove={tilt} onMouseLeave={rest}>
      <div className={s.top}>
        <div>
          <Reveal>
            <div className={s.who}>
              <img src={photo} alt="" width="44" height="44" />
              <h1>{site.name}</h1>
              <p className={`small ${s.status}`}>{t('hero.status')}</p>
            </div>
          </Reveal>

          <p className={s.tagline}>
            <span className="sr-only">{t('hero.tagline')}</span>
            <span aria-hidden="true">
              <span className="muted">
                <Words text={t('hero.lead')} delay={0.15} />
              </span>
              {/* a última parte da frase troca sozinha */}
              <motion.span className={s.rotator} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={word}
                    initial={{ y: '45%', opacity: 0, filter: 'blur(10px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-45%', opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {rotating[word]}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </span>
          </p>

          <Reveal delay={0.7}>
            <div className={s.actions}>
              <Link to="/#trabalho" className="btn">
                {t('hero.cta')} <Arrow />
              </Link>
              <Link to="/#contato" className="btn btn--ghost">
                {t('nav.contact')}
              </Link>
              {site.cv && (
                <a href={site.cv} className="btn btn--ghost" download>
                  {t('hero.cv')}
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* baralho de cases: a carta da frente sai e a próxima assume */}
        {front && (
          <motion.div
            className={s.stage}
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <span className={s.glow} aria-hidden="true" />
            <motion.div className={s.deck} style={{ rotateX, rotateY }}>
              {DECK.map((card, i) => {
                const last = DECK.length - 1;
                const pos = (i - top + DECK.length) % DECK.length;
                return (
                  <motion.div
                    key={card.slug}
                    className={s.card}
                    style={{ zIndex: pos === last ? DECK.length + 1 : DECK.length - pos }}
                    initial={false}
                    animate={slot(pos, last)}
                    transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                  >
                    <img src={card.src} alt="" />
                  </motion.div>
                );
              })}
            </motion.div>

            <Link to={`/projetos/${front.slug}`} className={s.caption}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={front.slug} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.25 }}>
                  {t(`projects.${front.slug}.title`)}
                </motion.span>
              </AnimatePresence>
              <span className="muted small">
                {t('work.viewCase')} <Arrow size={11} />
              </span>
            </Link>
          </motion.div>
        )}
      </div>

      <ul className={s.stats}>
        {stats.map((stat, i) => (
          <li key={stat.label}>
            <Reveal delay={0.85 + i * 0.1}>
              <p className={s.value}>
                <CountUp to={Number(stat.value)} />
              </p>
              <p>{stat.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </header>
  );
}
