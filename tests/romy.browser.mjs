import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const output = 'outputs/romy';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: !process.argv.includes('--visible'), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try {
    await run(page, context);
    assert.deepEqual(errors, []);
    results.push({ name, status: 'pass' });
    console.log('PASS', name);
  } catch (error) {
    results.push({ name, status: 'fail', error: String(error), errors });
    console.error('FAIL', name, error);
  } finally { await context.close(); }
}
const goto = async (page, route) => { await page.goto('http://127.0.0.1:4321' + route); await page.evaluate(() => document.fonts.ready); };
async function imageReady(image) {
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(image => image.decode());
  assert.ok(await image.evaluate(image => image.naturalWidth > 0));
}
async function layout(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no horizontal overflow');
}
await scenario('desktop preview, case hero and all screenshot links', {}, async (page, context) => {
  await goto(page, '/');
  const card = page.locator('.project-card').first();
  await imageReady(card.locator('img'));
  await page.waitForTimeout(850);
  assert.match(await card.locator('img').getAttribute('src'), /cover-/);
  assert.doesNotMatch(await card.innerText(), /imagery pending|typographic/i);
  await page.screenshot({ path: `${output}/home-card-desktop.png` });
  await card.click(); await page.waitForURL('**/work/romy/');
  const hero = page.locator('.poster-large img');
  await imageReady(hero);
  await page.waitForTimeout(650);
  const ratio = await hero.evaluate(image => ({ actual: image.clientWidth / image.clientHeight, native: image.naturalWidth / image.naturalHeight }));
  assert.ok(Math.abs(ratio.actual - ratio.native) < 0.01, 'lead image retains full screenshot proportions');
  await page.screenshot({ path: `${output}/case-hero-desktop.png` });
  const gallery = page.locator('.case-gallery');
  assert.equal(await gallery.locator('figure').count(), 9);
  for (const image of await gallery.locator('img').all()) await imageReady(image);
  await layout(page);
  await gallery.locator('h2').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/campaigns-desktop.png` });
  await gallery.locator('figure').nth(5).scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/menu-screenshot-desktop.png` });
  const link = gallery.locator('a').first();
  await link.scrollIntoViewIfNeeded(); await link.focus();
  assert.equal(await link.evaluate(element => getComputedStyle(element).outlineStyle), 'solid');
  const popupPromise = context.waitForEvent('page'); await page.keyboard.press('Enter');
  const popup = await popupPromise; await popup.waitForLoadState();
  assert.match(popup.url(), /cover-1920.webp$/); await popup.close();
  await goto(page, '/work/');
  await imageReady(page.locator('.project-card').first().locator('img'));
  await layout(page);
});
await scenario('mobile responsive images and single-column gallery', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async page => {
  await goto(page, '/work/romy/');
  await imageReady(page.locator('.poster-large img'));
  await page.screenshot({ path: `${output}/case-mobile-top.png` });
  for (const image of await page.locator('.case-gallery img').all()) {
    await imageReady(image);
    assert.ok(await image.evaluate(image => image.naturalWidth <= 480), 'mobile uses small responsive crop');
    await layout(page);
  }
  await page.locator('.case-gallery h2').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/campaigns-mobile.png` });
  await page.locator('.case-media').last().scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/location-mobile.png` });
  for (const width of [320, 700, 768, 2560]) { await page.setViewportSize({ width, height: 1000 }); await layout(page); }
});
for (const [name, options] of [['reduced motion', { reducedMotion: 'reduce' }], ['no JavaScript', { javaScriptEnabled: false }]]) {
  await scenario(name, options, async page => {
    await goto(page, '/work/romy/');
    for (const image of await page.locator('.case-gallery img').all()) await imageReady(image);
    assert.equal(await page.locator('.case-image-link').count(), 9);
    assert.equal(await page.locator('.case-gallery').evaluate(element => getComputedStyle(element).opacity), '1');
    await layout(page);
  });
}
await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
