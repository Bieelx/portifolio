import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Hero from '../components/Hero';
import Work from '../components/Work';
import About from '../components/About';
import Trajectory from '../components/Trajectory';
import Awards from '../components/Awards';
import Contact from '../components/Contact';

export default function Home() {
  const { t } = useTranslation();
  const title = t('meta.title');
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <Hero />
      <Work />
      <About />
      <Trajectory />
      <Awards />
      <Contact />
    </>
  );
}
