// Run after npm run build.
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const urls = [...readFileSync('build/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const { projects } = require('../src/locales/pt/translation.json');
assert.equal(new Set(urls).size, 2 * (1 + Object.keys(projects).length));
for (const slug of Object.keys(projects)) {
  assert.ok(urls.some(url => new URL(url).pathname === '/projetos/' + slug + '/'), slug);
}
const titles = new Set();
for (const url of urls) {
  const { origin, pathname } = new URL(url);
  const html = readFileSync('build' + pathname + 'index.html', 'utf8');
  const pt = pathname.replace(/^\/en\//, '/');
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  for (const path of [pt, '/en' + pt]) {
    assert.ok(urls.includes(origin + path));
    assert.ok(html.match(/<link rel="alternate"[^>]+>/g).some(link => link.includes(origin + path + '"')));
  }
  assert.match(html, /<main[^>]*>[\s\S]*<h1>[^<]+<\/h1>/);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(schema.url, url);
  assert.equal(schema.inLanguage, pathname.startsWith('/en/') ? 'en' : 'pt-BR');
  const image = html.match(/property="og:image" content="([^"]+)"/)[1];
  assert.ok(existsSync('build' + new URL(image).pathname), image);
  titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
}
assert.equal(titles.size, urls.length);
assert.ok(existsSync('build/404.html'));
const guide = readFileSync('build/llms.txt', 'utf8');
assert.match(guide, /^# Gabriel Araujo/);
for (const url of urls.filter(url => !url.includes('/en/projetos/'))) assert.ok(guide.includes('(' + url + ')'), url);
