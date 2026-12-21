// Run with a Vite server and playwright-core on NODE_PATH.
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [locale, width] of [['pt', 1440], ['en', 320]]) {
      const page = await browser.newPage({ locale, viewport: { width, height: 900 } });
      await page.clock.install();
      await page.goto(new URL(locale === 'en' ? '/en/' : '/', process.argv[2] || 'http://localhost:3000/').href);
      const hero = page.locator('main header');
      await hero.waitFor();
      await page.evaluate(() => document.fonts.ready);
      const firstRow = await page.locator('#trabalho li a').evaluateAll(links => links.slice(0, 2).map(a => a.pathname));
      const words = require(`../src/locales/${locale}/translation.json`).hero.rotating;
      const seen = new Set();
      const cards = new Set();
      const height = await hero.evaluate(el => el.offsetHeight);
      for (let i = 0; i < words.length * 6; i++) {
        await page.clock.fastForward(800);
        const card = await hero.locator('a[href*="/projetos/"]').getAttribute('href');
        assert.ok(!firstRow.includes(card), card);
        cards.add(card);
        const text = await hero.locator('p > span[aria-hidden="true"]').innerText();
        for (const word of words) if (text.includes(word)) seen.add(word);
        assert.equal(await hero.evaluate(el => el.offsetHeight), height);
      }
      assert.deepEqual(seen, new Set(words));
      assert.ok(cards.size > 1);
      assert.equal(await hero.locator('button').count(), 0);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
