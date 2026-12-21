// Run against a Vite preview with playwright-core on NODE_PATH.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright-core');

(async () => {
  const browser = process.argv[3] === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(5000);
    await page.goto(process.argv[2] || 'http://localhost:4173/');
    const menu = page.locator('nav button[aria-controls]');
    const links = page.locator('#nav-links');
    await menu.tap();
    await links.waitFor();
    // Some touch browsers blur the button before dispatching the second click.
    await menu.evaluate(button => button.blur());
    await menu.tap();
    await links.waitFor({ state: 'hidden' });
    await menu.tap();
    await page.touchscreen.tap(8, 400);
    await links.waitFor({ state: 'hidden' });
    await menu.tap();
    await page.keyboard.press('Escape');
    assert.ok(await menu.evaluate(button => document.activeElement === button));
    await links.waitFor({ state: 'hidden' });
    await menu.tap();
    await links.locator('a[href$="#trajetoria"]').tap();
    await links.waitFor({ state: 'hidden' });
    assert.equal(new URL(page.url()).hash, '#trajetoria');

    for (const summary of await page.locator('details summary').all()) {
      for (const opening of [true, false]) {
        await summary.tap();
        await page.waitForFunction(({ el, opening }) =>
          el.parentElement.open === opening && !el.nextElementSibling.getAnimations().length,
          { el: await summary.elementHandle(), opening });
      }
    }

    await page.locator('#trabalho li a').first().tap();
    await page.locator('article h1').waitFor();
    const cover = page.locator('article > .cover');
    assert.notEqual(await cover.evaluate(el => getComputedStyle(el).animationName), 'none');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await cover.evaluate(el => getComputedStyle(el).animationName), 'none');
  } finally {
    await browser.close();
  }
})();
