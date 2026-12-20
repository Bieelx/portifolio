import { site } from '../data/site';

export default function Footer() {
  return (
    <footer className="container muted small" style={{ display: 'flex', justifyContent: 'space-between', paddingBlock: 'var(--space-6)' }}>
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <a href="#top" className="link" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0 }))}>
        ↑
      </a>
    </footer>
  );
}
