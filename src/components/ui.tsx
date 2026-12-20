import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { imagesFor } from '../data/images';

const EASE = [0.22, 1, 0.36, 1] as const;

// Entrada ao rolar: sobe, desfoca e assenta. Uma vez só.
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// Texto que entra palavra por palavra. Leitores de tela recebem a frase inteira.
export function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.045, delayChildren: delay }}
      >
        {text.split(' ').map((word, i) => (
          <motion.span
            key={i}
            style={{ display: 'inline-block', whiteSpace: 'pre' }}
            variants={{
              hidden: { opacity: 0, y: '0.35em', filter: 'blur(10px)' },
              visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {word + ' '}
          </motion.span>
        ))}
      </motion.span>
    </>
  );
}

// Número que conta de 0 até o valor quando entra na tela.
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (value) => {
        if (ref.current) ref.current.textContent = String(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [inView, reduced, to]);
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {to}
    </span>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2 className="section__title">
          <Words text={title} />
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 11 11 3M4.5 3H11v6.5" />
    </svg>
  );
}

const BARS = [34, 52, 44, 68, 58, 82, 72, 100];
const vars = (v: Record<string, string | number>) => v as CSSProperties;

// Capa do case. Projeto interno sem print público ganha uma capa animada desenhada em CSS.
export function Cover({ slug, eager }: { slug: string; eager?: boolean }) {
  const src = imagesFor(slug)[0];
  return (
    <div className="cover">
      {src ? (
        <img src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      ) : slug === 'monitor-de-lojas' ? (
        <div className="art art--scan" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} style={vars({ '--i': (i % 6) + Math.floor(i / 6) })} />
          ))}
        </div>
      ) : (
        <div className="art art--bars" aria-hidden="true">
          {BARS.map((h, i) => (
            <span key={i} style={vars({ '--h': `${h}%`, '--i': i })} />
          ))}
        </div>
      )}
    </div>
  );
}
