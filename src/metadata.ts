import { resources } from './i18n';
import { site } from './data/site';

export function metadata(pathname: string, english: boolean) {
  const copy = resources[english ? 'en' : 'pt'].translation;
  const slug = pathname.split('/')[2] as keyof typeof copy.projects;
  const project = Object.hasOwn(copy.projects, slug) ? copy.projects[slug] : null;
  const path = project ? `/projetos/${slug}/` : '/';
  const pt = site.url + path;
  const en = site.url + '/en' + path;
  const url = english ? en : pt;
  const title = project ? `${project.seoTitle} · ${site.name}` : copy.meta.title;
  const description = project?.summary ?? copy.meta.description;
  const image = project && !['mondrian-charts', 'monitor-de-lojas'].includes(slug)
    ? `${site.url}/og/${slug}.jpg`
    : `${site.url}/og/home-${english ? 'en' : 'pt'}.jpg`;
  const person = {
    '@type': 'Person', '@id': site.url + '/#gabriel', name: site.name, alternateName: 'bieelx',
    url: site.url + '/', jobTitle: copy.hero.status, sameAs: [site.github, site.linkedin],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'FIAP' },
    makesOffer: copy.about.areas.map(area => ({
      '@type': 'Offer', itemOffered: { '@type': 'Service', name: area.title, description: area.desc },
    })),
    knowsAbout: ['React', 'TypeScript', 'Shopify', 'Python', 'SQL', 'Design Systems', 'SEO'],
  };
  const schema = {
    '@context': 'https://schema.org',
    ...(project ? {
      '@type': 'CreativeWork', name: project.title, description, image, url,
      [slug === 'nexus' || slug === 'neurobalance' ? 'creator' : 'contributor']: person,
    } : { '@type': 'ProfilePage', url, mainEntity: person }),
    inLanguage: english ? 'en' : 'pt-BR',
  };
  const tags = {
    description, 'og:title': title, 'og:description': description, 'og:image': image, 'og:url': url,
    'og:locale': english ? 'en_US' : 'pt_BR',
    'twitter:title': title, 'twitter:description': description, 'twitter:image': image,
  };
  return { title, url, tags, schema, alternates: { 'pt-BR': pt, en, 'x-default': pt } };
}
