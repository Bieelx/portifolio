import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import pt from './locales/pt/translation.json';
import en from './locales/en/translation.json';

export const resources = { pt: { translation: pt }, en: { translation: en } };
export const basename = !import.meta.env.SSR && /^\/en(\/|$)/.test(location.pathname) ? '/en' : '/';

i18n.use(initReactI18next).init({
  resources,
  lng: basename === '/en' ? 'en' : 'pt',
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
});

export default i18n;
