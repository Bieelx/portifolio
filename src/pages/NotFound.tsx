import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

export function NotFound() {
  const { t } = useTranslation();
  return <section className="container section">
    <h1 className="section__title">404 · {t('meta.notFound')}</h1>
    <Link className="btn" to="/">{t('work.back')}</Link>
  </section>;
}
