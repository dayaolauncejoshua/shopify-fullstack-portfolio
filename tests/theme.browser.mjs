import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const output = 'outputs/theme';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: !process.argv.includes('--visible'), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try { await run(page, context); assert.deepEqual(errors, []); results.push({ name, status: 'pass' }); console.log('PASS', name); }
  catch (error) { results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error); }
  finally { await context.close(); }
}
const theme = page => page.locator('html').getAttribute('data-theme');
const bodyColor = page => page.locator('body').evaluate(element => getComputedStyle(element).backgroundColor);
async function goto(page, route = '/') {
  await page.goto(base + route);
  await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
  await page.waitForTimeout(300);
}
async function contrast(locator, background) {
  const ratio = await locator.evaluate((element, backgroundSelector) => {
    const parse = color => color.match(/[\d.]+/g).slice(0, 3).map(Number);
    const luminance = values => values.map(value => { value /= 255; return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4; }).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
    const foreground = luminance(parse(getComputedStyle(element).color));
    const background = luminance(parse(getComputedStyle(backgroundSelector ? document.querySelector(backgroundSelector) : element).backgroundColor));
    return (Math.max(foreground, background) + .05) / (Math.min(foreground, background) + .05);
  }, background);
  assert.ok(ratio >= 4.5, `text contrast ${ratio.toFixed(2)}: ${await locator.getAttribute('class')}`);
}
await scenario('system default, live changes and persistent explicit override', { colorScheme: 'dark' }, async page => {
  await goto(page, '/work/');
  assert.equal(await theme(page), 'dark');
  assert.equal(await page.getByRole('button', { name: 'Dark mode', exact: true }).getAttribute('aria-pressed'), 'true');
  await page.emulateMedia({ colorScheme: 'light' }); await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await page.emulateMedia({ colorScheme: 'dark' }); await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  const toggle = page.getByRole('button', { name: 'Dark mode', exact: true });
  await toggle.focus(); await page.keyboard.press('Space');
  assert.equal(await theme(page), 'light');
  assert.equal(await page.evaluate(() => localStorage.getItem('launce-theme')), 'light');
  await page.reload(); assert.equal(await theme(page), 'light');
  await goto(page, '/about/'); assert.equal(await theme(page), 'light');
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await page.emulateMedia({ colorScheme: 'light' }); assert.equal(await theme(page), 'dark');
  await goto(page, '/work/romy/'); assert.equal(await theme(page), 'dark');
  assert.ok(await page.locator('meta[name="theme-color"]').evaluateAll(metas => metas.every(meta => meta.content === '#101114')));
});
await scenario('saved theme resolves before first frame and syncs across tabs', { colorScheme: 'light' }, async (page, context) => {
  await context.addInitScript(() => {
    if (!localStorage.getItem('launce-theme')) localStorage.setItem('launce-theme', 'dark');
    requestAnimationFrame(() => { window.firstThemeFrame = { theme: document.documentElement.dataset.theme, background: getComputedStyle(document.body).backgroundColor }; });
  });
  await goto(page, '/about/');
  assert.deepEqual(await page.evaluate(() => window.firstThemeFrame), { theme: 'dark', background: 'rgb(16, 17, 20)' });
  const other = await context.newPage(); await goto(other, '/work/');
  await other.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await other.evaluate(() => localStorage.removeItem('launce-theme'));
  await page.waitForFunction(() => document.querySelector('.theme-toggle').getAttribute('aria-pressed') === 'false');
});
await scenario('dark page surfaces, text contrast and original screenshots', { colorScheme: 'dark', reducedMotion: 'reduce' }, async page => {
  await goto(page);
  await contrast(page.locator('body'));
  await contrast(page.locator('.header-talk'));
  await contrast(page.locator('.menu-toggle'));
  await contrast(page.locator('.statement-body .button'));
  await contrast(page.locator('.approach-intro > p'), '.approach-section');
  await contrast(page.locator('.site-footer'));
  await page.screenshot({ path: `${output}/home-dark.png` });
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await contrast(page.locator('.menu-navigation'));
  await contrast(page.locator('.menu-email'));
  await page.screenshot({ path: `${output}/menu-dark.png` });
  await page.keyboard.press('Escape');
  await goto(page, '/about/'); await contrast(page.locator('.about-monogram'));
  await page.screenshot({ path: `${output}/about-dark.png` });
  await goto(page, '/work/');
  await page.locator('.project-card').first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/projects-dark.png` });
  await goto(page, '/work/romy/');
  await contrast(page.locator('.case-aside dt').first(), 'body');
  await page.screenshot({ path: `${output}/romy-dark.png` });
  const image = page.locator('.poster-large img');
  assert.equal(await image.evaluate(element => getComputedStyle(element).filter), 'none');
  await goto(page, '/404.html'); assert.equal(await bodyColor(page), 'rgb(16, 17, 20)');
});
await scenario('mobile controls, stable menu geometry and light-mode return', { colorScheme: 'dark', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }, async page => {
  await goto(page);
  for (const width of [320, 390, 700, 768, 2560]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no page overflow');
    const themeBox = await page.locator('.theme-toggle').boundingBox(), menuBox = await page.locator('.menu-toggle').boundingBox(), brand = await page.locator('.wordmark').boundingBox();
    assert.ok(themeBox.width >= 44 && themeBox.x > brand.x + brand.width, 'theme control fits beside brand');
    assert.ok(themeBox.x + themeBox.width < menuBox.x, 'controls do not overlap');
    await page.locator('.menu-toggle').click();
    const open = await page.locator('.menu-toggle').boundingBox();
    assert.ok(Math.abs(open.x - menuBox.x) < .6 && Math.abs(open.width - menuBox.width) < .6);
    await page.keyboard.press('Escape');
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: `${output}/mobile-dark.png` });
  await page.getByRole('button', { name: 'Dark mode', exact: true }).tap();
  assert.equal(await bodyColor(page), 'rgb(240, 241, 250)');
  await page.screenshot({ path: `${output}/mobile-light.png` });
});
await scenario('unavailable storage still allows theme switching', { colorScheme: 'light', reducedMotion: 'reduce' }, async (page, context) => {
  await context.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Unavailable', 'SecurityError'); } }); });
  await goto(page, '/work/');
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click();
  assert.equal(await theme(page), 'dark');
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click(); assert.equal(await theme(page), 'light');
});
await scenario('no JavaScript follows system theme with no inactive control', { colorScheme: 'dark', javaScriptEnabled: false }, async page => {
  await goto(page, '/work/romy/');
  assert.equal(await bodyColor(page), 'rgb(16, 17, 20)');
  assert.equal(await page.locator('.theme-toggle').isVisible(), false);
  await page.emulateMedia({ colorScheme: 'light' }); assert.equal(await bodyColor(page), 'rgb(240, 241, 250)');
});
await browser.close(); await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
