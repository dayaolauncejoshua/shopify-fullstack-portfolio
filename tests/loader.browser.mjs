import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
const output = 'outputs/loader/checks';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
const settled = page => page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try { await run(page, context); assert.deepEqual(errors, []); results.push({ name, status: 'pass' }); console.log('PASS', name); }
  catch (error) { results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error); }
  finally { await context.close(); }
}

await scenario('logo-only loading, automatic completion and aperture frames', {}, async (page, context) => {
  await context.route('**/*.woff2', async route => { await new Promise(resolve => setTimeout(resolve, 700)); await route.continue(); });
  await page.goto(base + '/work/merrow-supply/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'initial');
  assert.equal(await page.locator('#brand-loader').isVisible(), true);
  assert.equal(await page.locator('#brand-loader button, #brand-loader [role="progressbar"], .loader-digits').count(), 0);
  assert.equal(await page.locator('.loader-brand').count(), 0);
  assert.equal(await page.locator('.loader-emblem').innerText(), '');
  assert.equal(await page.locator('.loader-emblem svg').getAttribute('viewBox'), '0 0 128 128');
  assert.equal(await page.locator('.loader-status').getAttribute('role'), 'status');
  const cdp = await context.newCDPSession(page);
  const capture = async name => {
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await fs.writeFile(`${output}/${name}.png`, Buffer.from(data, 'base64'));
  };
  await capture('cold-loading');
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'revealing');
  // Freeze the real aperture during its readable opening, not a mocked overlay.
  await page.evaluate(() => {
    const animation = document.querySelector('.loader-cut').getAnimations()[0];
    if (animation.effect.getTiming().duration !== 1000) throw new Error('First-load reveal must retain 1000ms after CSS optimization');
    animation.pause(); animation.currentTime = 400;
  });
  await page.screenshot({ path: `${output}/aperture-400ms.png` });
  assert.equal(await page.locator('.loader-cut').evaluate(element => getComputedStyle(element).opacity), '1');
  await page.evaluate(() => document.querySelector('.loader-cut').getAnimations()[0].play());
  await settled(page);
  assert.equal(await page.locator('main').getAttribute('aria-busy'), null);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
});

await scenario('keyboard input and viewport changes immediately unblock content', {}, async page => {
  await page.goto(base + '/about/', { waitUntil: 'domcontentloaded' });
  await page.keyboard.press('Tab');
  await settled(page);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('.loader-emblem').getAnimations().some(animation => animation.playState === 'running' && animation.effect.getTiming().duration === 280));
  await page.keyboard.press('Tab'); await settled(page);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'initial');
  await page.setViewportSize({ width: 390, height: 844 }); await settled(page);
  assert.equal(await page.locator('h1').isVisible(), true);
});

await scenario('reduced motion omits the first-load cover', { reducedMotion: 'reduce' }, async page => {
  await page.goto(base + '/about/'); await settled(page);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  assert.equal(await page.locator('.loader-cut').evaluate(element => element.getAnimations().length), 0);
});

await scenario('narrow logo-only loading stays centered without overflow', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }, async (page, context) => {
  await context.route('**/*.woff2', async route => { await new Promise(resolve => setTimeout(resolve, 700)); await route.continue(); });
  await page.goto(base + '/about/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'initial');
  const emblem = await page.locator('.loader-emblem').boundingBox();
  assert.ok(Math.abs(emblem.x + emblem.width / 2 - 160) < 1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.equal(await page.locator('#brand-loader button, .loader-digits').count(), 0);
  const cdp = await context.newCDPSession(page);
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await fs.writeFile(`${output}/mobile-loading.png`, Buffer.from(data, 'base64'));
  await settled(page);
});

await scenario('blocked enhancement releases the first-load cover within four seconds', {}, async (page, context) => {
  await context.route('**/_astro/*.js', async route => { await new Promise(resolve => setTimeout(resolve, 6000)); await route.abort(); });
  await page.goto(base + '/about/', { waitUntil: 'commit' });
  await page.waitForSelector('#brand-loader');
  await settled(page);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  assert.equal(await page.locator('main').getAttribute('aria-busy'), null);
  assert.equal(await page.locator('h1').count(), 1);
});

await scenario('stalled route automatically uncovers the page and still completes', {}, async (page, context) => {
  await page.goto(base + '/work/'); await settled(page);
  await page.locator('.wordmark').evaluate(element => element.setAttribute('href', '/about/'));
  await context.route('**/about/', async route => { await new Promise(resolve => setTimeout(resolve, 5000)); await route.continue(); });
  await page.locator('.wordmark').click();
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'waiting');
  await settled(page);
  assert.equal(new URL(page.url()).pathname, '/work/');
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  await page.waitForURL('**/about/'); await settled(page);
  assert.equal(await page.locator('main').getAttribute('aria-busy'), null);
  assert.equal(await page.locator('h1').count(), 1);
});

await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
