import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'motion/react';
import { coverSources, imagesFor } from '../data/images';

// A página é legível antes da hidratação. O movimento de entrada é apenas posicional.
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ y: [6, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2 className="section__title">
          {title}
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
        <img {...coverSources(slug, src, eager)} src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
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
