// Run with a Vite server and playwright-core on NODE_PATH.
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(process.argv[2] || 'http://localhost:3000/projetos/nexus/');
    const thumbs = page.locator('button[aria-haspopup="dialog"]');
    const viewer = page.locator('dialog');
    await thumbs.first().click();
    await viewer.waitFor();
    assert.ok(await thumbs.count() > 1);
    const verifyImage = async (thumb) => {
      const src = await thumb.locator('img').getAttribute('src');
      await page.waitForFunction(url => document.querySelector('dialog img')?.getAttribute('src') === url, src);
    };
    await verifyImage(thumbs.first());
    await page.keyboard.press('ArrowLeft');
    await verifyImage(thumbs.last());
    await page.keyboard.press('ArrowRight');
    await verifyImage(thumbs.first());
    await page.keyboard.press('Escape');
    await viewer.waitFor({ state: 'hidden' });
    assert.ok(await thumbs.first().evaluate(el => el === document.activeElement));
  } finally {
    await browser.close();
  }
})();
