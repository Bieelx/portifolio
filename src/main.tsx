import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { MotionConfig } from 'motion/react';
import { basename } from './i18n';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';
import { site } from './data/site';

if (location.origin === site.url) {
  document.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (!link) return;
    const target = link.origin === location.origin && link.pathname.split('/projetos/')[1]?.split('/')[0];
    const action = link.protocol === 'mailto:' ? 'email' : link.href === site.linkedin ? 'linkedin' : 'project';
    if (action === 'project' && (!target || link.pathname === location.pathname)) return;
    const page = location.pathname.split('/projetos/')[1]?.split('/')[0] || 'home';
    const params = new URLSearchParams({ action, page });
    if (target) params.set('target', target);
    navigator.sendBeacon?.('/.netlify/functions/event?' + params);
  }, true);
}

const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
