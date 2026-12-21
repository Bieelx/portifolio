import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { coverSources, imagesFor } from '../data/images';
import photo from '../img/eu.webp';
import { Arrow } from './ui';
import s from './Hero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;
// A primeira fila da vitrine já aparece junto da abertura em telas grandes.
const DECK = projects
  .filter((project) => project.featured)
  .slice(2)
  .map(({ slug }) => ({ slug, src: imagesFor(slug)[0] }))
  .filter((card) => card.src);

// Índice que avança sozinho a cada `ms`. Para com `paused`.
function useCycle(length: number, ms: number, paused: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => clearInterval(id);
  }, [length, ms, paused]);
  return [index, setIndex] as const;
}

// Posição no baralho: 0 é a carta da frente; a última posição é "saiu de cena".
function slot(pos: number, last: number) {
  if (last > 0 && pos === last) return { x: '34%', y: 24, rotate: 12, scale: 0.94, opacity: 0 };
  return { x: '0%', y: pos * -18, rotate: [0, -3.5, 3.5, -2][pos] ?? 0, scale: 1 - pos * 0.07, opacity: 1 };
}

export default function Hero() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const rotating = t('hero.rotating', { returnObjects: true }) as string[];

  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const [paused, setPaused] = useState(false);
  const [word] = useCycle(rotating.length, 3200, paused || reduced);
  const [hovering, setHovering] = useState(false);
  const [top, setTop] = useCycle(DECK.length, 3400, paused || reduced || hovering);
  function step(delta: number) {
    setPaused(true);
    setTop(i => (i + delta + DECK.length) % DECK.length);
  }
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
    <header className={s.hero} onMouseMove={reduced ? undefined : tilt} onMouseLeave={rest}>
      <div className={`container ${s.top}`}>
        <div>
          <div className={s.who}>
            <img src={photo} alt="" width="44" height="44" />
            <h1>{site.name}</h1>
            <p className={`small ${s.status}`}>{t('hero.status')}</p>
          </div>

          <p className={s.tagline}>
            <span className="sr-only">{t('hero.tagline')}</span>
            <span aria-hidden="true">
              <span className="muted">{t('hero.lead')}</span>
              <span className={s.rotator}>
                <AnimatePresence initial={false}>
                  <motion.span
                    key={word}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {rotating[word]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </p>

          <p className={`muted ${s.intro}`}>{t('hero.intro')}</p>
          <div className={s.actions}>
            <Link to="/#trabalho" className="btn">
              {t('hero.cta')} <Arrow />
            </Link>
            <Link to="/#contato" className="btn btn--ghost">
              {t('hero.talk')}
            </Link>
            {site.cv && (
              <a href={site.cv} className="btn btn--ghost" download>
                {t('hero.cv')}
              </a>
            )}
          </div>
        </div>

        {/* baralho de cases: a carta da frente sai e a próxima assume */}
        {front && (
          <div className={s.stage}>
            <span className={s.glow} aria-hidden="true" />
            <Link to={`/projetos/${front.slug}/`} className={s.project}
              onFocus={() => setHovering(true)} onBlur={() => setHovering(false)}
              onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
            >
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
                      {(ready || i === 0) && <img {...coverSources(card.slug, card.src)} src={card.src} alt="" />}
                    </motion.div>
                  );
                })}
              </motion.div>

              <div className={s.caption}>
                {t(`projects.${front.slug}.title`).split(' (')[0]} <Arrow size={12} />
              </div>
            </Link>
            <div className={s.controls}>
              <button aria-label={t('hero.prev')} onClick={() => step(-1)}>←</button>
              {(!ready || !reduced) && <button aria-label={t(paused ? 'hero.play' : 'hero.pause')} onClick={() => setPaused(!paused)}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d={paused ? 'M4 2L14 8L4 14Z' : 'M4 2h3v12H4zm5 0h3v12H9z'} />
                </svg>
              </button>}
              <button aria-label={t('hero.next')} onClick={() => step(1)}>→</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
