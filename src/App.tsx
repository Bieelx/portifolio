import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CasePage from './pages/CasePage';

// Troca de rota volta pro topo; links com hash (/#trabalho) rolam até a seção.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR';
  }, [i18n.resolvedLanguage]);

  return (
    <>
      <ScrollManager />
      <Navbar />
      {/* key por rota: cada página entra com um fade curto */}
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<CasePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
      <Footer />
    </>
  );
}
