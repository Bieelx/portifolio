import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import s from './Navbar.module.css';

const LINKS = [
  { key: 'work', hash: 'trabalho' },
  { key: 'about', hash: 'sobre' },
  { key: 'path', hash: 'trajetoria' },
  { key: 'contact', hash: 'contato' },
];

// Seção que está cruzando o meio da tela (só existe na home).
function useActiveSection(pathname: string) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    setActive(null);
    const sections = LINKS.map((l) => document.getElementById(l.hash)).filter((el) => !!el);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return active;
}

// Troca o tema. Onde há View Transitions, o tema novo abre em círculo a partir do botão.
function toggleTheme(event: MouseEvent) {
  const root = document.documentElement;
  const apply = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* sem storage, o tema vale só pra esta visita */
    }
  };

  if (!('startViewTransition' in document) || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();

  const { clientX: x, clientY: y } = event;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
}

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { pathname, hash } = useLocation();
  const active = useActiveSection(pathname);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    // Em telas de toque, o botão pode perder o foco antes do clique.
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  const highlighted = hovered ?? active;
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'pt';

  return (
    <header className={s.bar}>
      <nav
        className={s.nav}
        ref={nav}
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <Link to="/" className={s.brand} onClick={() => setOpen(false)}>
          bieelx
        </Link>
        <button
          type="button"
          ref={menu}
          className={s.menu}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={(event) => {
            event.currentTarget.focus();
            setOpen(current => !current);
          }}
        >
          Menu
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1 8h14" />
            <path d="M1 8h14" />
          </svg>
        </button>
        <ul id="nav-links" className={s.links} onClick={() => setOpen(false)} onMouseLeave={() => setHovered(null)}>
          {LINKS.map((l) => (
            <li key={l.key} onMouseEnter={() => setHovered(l.hash)}>
              <Link to={l.hash === 'contato' ? '#contato' : `/#${l.hash}`} aria-current={active === l.hash ? 'true' : undefined}>
                {highlighted === l.hash && <motion.span layoutId="nav-pill" className={s.pill} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span>{t(`nav.${l.key}`)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <a
          className={s.control}
          href={`${lang === 'pt' ? '/en' : ''}${pathname}${hash}`}
          hrefLang={lang === 'pt' ? 'en' : 'pt-BR'}
          aria-label={t('nav.lang')}
        >
          {lang === 'pt' ? 'EN' : 'PT'}
        </a>
        <button type="button" className={`${s.control} ${s.theme}`} onClick={toggleTheme} aria-label={t('nav.theme')}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
