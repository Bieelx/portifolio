import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { MotionConfig } from 'motion/react';
import App from './App';
import { projects } from './data/projects';
import i18n, { resources } from './i18n';
import { site } from './data/site';
import { metadata } from './metadata';

const template = readFileSync('build/index.html', 'utf8');
const urls: string[] = [];
for (const english of [false, true]) {
  await i18n.changeLanguage(english ? 'en' : 'pt');
  const prefix = english ? '/en' : '';
  for (const path of ['/', ...projects.map(p => `/projetos/${p.slug}/`)]) {
    const { title, url, tags, schema, alternates } = metadata(path, english);
    const head = renderToStaticMarkup(<>
      <title>{title}</title>
      <link rel="canonical" href={url} />
      {Object.entries(alternates).map(([lang, href]) => <link key={lang} rel="alternate" hrefLang={lang} href={href} />)}
      {Object.entries(tags).map(([key, value]) => key.startsWith('og:')
        ? <meta key={key} property={key} content={value} />
        : <meta key={key} name={key} content={value} />)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
    </>);
    const body = renderToString(
      <StaticRouter basename={prefix || '/'} location={prefix + path}>
        <MotionConfig reducedMotion="user"><App /></MotionConfig>
      </StaticRouter>
    );
    const html = template.replace('lang="pt-BR"', english ? 'lang="en"' : 'lang="pt-BR"')
      .replace('</head>', () => head + '</head>')
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const dir = 'build' + prefix + path;
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + 'index.html', html);
    urls.push(url);
  }
}
writeFileSync('build/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>\n`);

const pt = resources.pt.translation;
writeFileSync('build/llms.txt', [
  `# ${site.name} — ${pt.hero.status}`,
  '',
  `> ${pt.hero.intro}`,
  '',
  '## Serviços',
  '',
  ...pt.about.areas.map(area => `- [${area.title}](${site.url}/#sobre): ${area.desc}`),
  '',
  '## Projetos',
  '',
  ...projects.map(({ slug }) => {
    const project = pt.projects[slug as keyof typeof pt.projects];
    return `- [${project.title}](${site.url}/projetos/${slug}/): ${project.summary}`;
  }),
  '',
  '## Perfil e contato',
  '',
  `- [Portfólio em português](${site.url}/)`,
  `- [Portfolio in English](${site.url}/en/)`,
  `- [Contato](${site.url}/#contato): ${site.email}`,
  `- [LinkedIn](${site.linkedin})`,
  `- [GitHub](${site.github})`,
  '',
].join('\n'));
