import { useTranslation } from 'react-i18next';
import { site } from '../data/site';

export default function Footer() {
  const { i18n } = useTranslation();
  return (
    <footer className="container muted small" style={{ display: 'flex', justifyContent: 'space-between', paddingBlock: 'var(--space-6)' }}>
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <a aria-label={i18n.language === 'en' ? 'Back to top' : 'Voltar ao topo'} href="#top" className="link" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0 }))}>
        ↑
      </a>
    </footer>
  );
}
