import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { projects } from './src/data/projects.ts';
import { site } from './src/data/site.ts';
import pt from './src/locales/pt/translation.json' with { type: 'json' };

const OUT = 'build'; // mesmo diretório do CRA, o deploy não muda

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html: string, key: string, value: string) =>
  html.replace(new RegExp(`((?:name|property)="${key}" content=")[^"]*`), (_, head) => head + esc(value));

// Crawlers de link preview não rodam JS: cada case ganha um index.html estático
// com title/description/og próprios. O sitemap sai da mesma lista.
function casePages(): Plugin {
  return {
    name: 'case-pages',
    apply: 'build',
    closeBundle() {
      const base = readFileSync(`${OUT}/index.html`, 'utf8');
      const texts = pt.projects as Record<string, { title: string; summary: string }>;
      const urls = [`${site.url}/`];

      for (const p of projects) {
        const { title, summary } = texts[p.slug];
        const fullTitle = `${title} · ${site.name}`;
        const url = `${site.url}/projetos/${p.slug}/`;
        const image = existsSync(`public/og/${p.slug}.jpg`) ? `${site.url}/og/${p.slug}.jpg` : `${site.url}/og-image.png`;
        urls.push(url);

        let html = base
          .replace(/<title>[^<]*/, () => `<title>${esc(fullTitle)}`)
          .replace(/(rel="canonical" href=")[^"]*/, (_, head) => head + url);
        const metas: [string, string][] = [
          ['description', summary], ['og:title', fullTitle], ['og:description', summary], ['og:url', url],
          ['og:image', image], ['twitter:title', fullTitle], ['twitter:description', summary], ['twitter:image', image],
        ];
        for (const [key, value] of metas) html = setMeta(html, key, value);

        mkdirSync(`${OUT}/projetos/${p.slug}/`, { recursive: true });
        writeFileSync(`${OUT}/projetos/${p.slug}/index.html`, html);
      }

      writeFileSync(
        `${OUT}/sitemap.xml`,
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${u}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), casePages()],
  build: { outDir: OUT },
  server: { port: 3000 },
});
