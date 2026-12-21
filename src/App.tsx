import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { metadata } from './metadata';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CasePage from './pages/CasePage';
import { NotFound } from './pages/NotFound';

export default function App() {
  const { i18n } = useTranslation();
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  useEffect(() => {
    const page = metadata(pathname, i18n.language === 'en');
    document.documentElement.lang = page.schema.inLanguage;
    document.title = page.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', page.url);
    for (const [lang, href] of Object.entries(page.alternates)) {
      document.querySelector(`link[hreflang="${lang}"]`)?.setAttribute('href', href);
    }
    for (const [name, value] of Object.entries(page.tags)) {
      document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.setAttribute('content', value);
    }
    const json = document.querySelector('script[type="application/ld+json"]');
    if (json) json.textContent = JSON.stringify(page.schema);
  }, [pathname, i18n.language]);

  return (
    <>
      <Navbar />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<CasePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
