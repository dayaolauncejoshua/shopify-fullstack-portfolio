import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const output = 'outputs/sce';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
for (const [name, options] of [
  ['desktop', { viewport: { width: 1440, height: 1000 } }],
  ['mobile-dark', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'dark' }],
  ['reduced-motion', { viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' }],
  ['no-javascript', { viewport: { width: 390, height: 844 }, javaScriptEnabled: false }],
]) {
  const context = await browser.newContext(options), page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try {
    await page.goto('http://127.0.0.1:4321/work/senior-care-essentials/');
    await page.evaluate(() => document.fonts.ready);
    const hero = page.locator('.poster-large img');
    await hero.evaluate(image => image.decode());
    assert.ok(await hero.evaluate(image => Math.abs(image.clientWidth / image.clientHeight - image.naturalWidth / image.naturalHeight) < 0.01));
    assert.equal(await page.locator('.case-media').count(), 5);
    assert.match(await page.locator('.case-gallery-heading p').innerText(), /permanently redacted/);
    await page.screenshot({ path: `${output}/${name}-hero.png` });
    for (const image of await page.locator('.case-gallery img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(image => image.decode());
      assert.ok(await image.evaluate(image => image.naturalWidth > 0));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    const annual = page.locator('.case-image-link[href*="checkout-annual"]');
    await annual.scrollIntoViewIfNeeded();
    if (name === 'mobile-dark') {
      await page.waitForTimeout(350);
      assert.equal(await page.locator('.wordmark').evaluate(element => getComputedStyle(element).color), 'rgb(16, 17, 20)', 'wordmark stays dark over the white checkout capture');
    }
    await page.screenshot({ path: `${output}/${name}-checkout.png` });
    await annual.focus();
    assert.equal(await annual.evaluate(element => getComputedStyle(element).outlineStyle), 'solid');
    if (name === 'desktop') {
      const popupEvent = context.waitForEvent('page');
      await page.keyboard.press('Enter');
      const popup = await popupEvent;
      await popup.waitForLoadState();
      assert.match(popup.url(), /checkout-annual-1397.webp$/);
      await popup.close();
      await page.goto('http://127.0.0.1:4321/work/');
      const card = page.locator('.project-card-link[href*="senior-care-essentials"]');
      await card.scrollIntoViewIfNeeded();
      await card.locator('img').evaluate(image => image.decode());
      assert.doesNotMatch(await card.innerText(), /imagery pending|typographic/i);
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${output}/index-desktop.png` });
    }
    assert.deepEqual(errors, []);
    results.push({ name, status: 'pass' }); console.log('PASS', name);
  } catch (error) { results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error); }
  finally { await context.close(); }
}
await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
