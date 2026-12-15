import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const output = 'outputs/journey';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
const settled = page => page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
async function scenario(name, options, run) {
  if (process.argv[2] && !name.includes(process.argv[2])) return;
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  await context.addInitScript(() => {
    window.__loaderStates = [];
    addEventListener('DOMContentLoaded', () => {
      const loader = document.querySelector('#brand-loader');
      new MutationObserver(() => window.__loaderStates.push({ state: loader.dataset.state, mode: loader.dataset.mode, time: performance.now(), duration: document.querySelector('.loader-cut').getAnimations()[0]?.effect.getTiming().duration })).observe(loader, { attributes: true, attributeFilter: ['data-state'] });
    }, { once: true });
  });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => { errors.push(error.message); console.error('PAGEERROR', page.url(), error.stack); });
  page.on('console', message => { if (message.type() === 'error') { errors.push(message.text()); console.error('BROWSER', page.url(), message.location(), message.text()); } });
  try { await run(page, context); assert.deepEqual(errors, []); results.push({ name, status: 'pass' }); console.log('PASS', name); }
  catch (error) { results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error); await page.screenshot({ path: `${output}/failure.png` }); await fs.writeFile(`${output}/failure.html`, await page.content()); }
  finally { await context.close(); }
}
const goto = async (page, route = '/work/') => { await page.goto(base + route); await page.evaluate(() => document.fonts.ready); await settled(page); await page.waitForTimeout(350); };
const rect = element => element.evaluate(element => { const box = element.getBoundingClientRect(); return { x: box.x, y: box.y, width: box.width, height: box.height }; });
const state = element => element.evaluate(element => { const style = getComputedStyle(element), matrix = new DOMMatrixReadOnly(style.transform === 'none' ? undefined : style.transform); return { x: matrix.m41, opacity: Number(style.opacity) }; });
async function navigateMenu(page, label) {
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  const link = page.locator('#navigation-dialog nav').getByRole('link', { name: label, exact: true });
  const destination = await link.getAttribute('href');
  await link.click();
  await page.waitForURL(base + destination);
  await settled(page); await page.waitForTimeout(400);
}

await scenario('shared action hover, compact geometry and enlarged dots', {}, async page => {
  await goto(page, '/about/');
  const action = page.locator('.header-talk'), menu = page.locator('.menu-toggle');
  await page.mouse.move(20, 300); const before = await rect(action), menuBefore = await rect(menu);
  assert.ok(parseFloat(await action.evaluate(element => getComputedStyle(element).paddingLeft)) <= 18);
  assert.ok(parseFloat(await action.locator('.action-dot').evaluate(element => getComputedStyle(element).width)) >= 6);
  assert.ok(Number(await menu.locator('circle').first().getAttribute('r')) >= 2.75);
  await page.screenshot({ path: `${output}/button-rest.png` });
  await action.hover(); await page.waitForTimeout(250);
  assert.ok((await state(action.locator('.action-label'))).x > 20);
  assert.equal((await state(action.locator('.action-rest'))).opacity, 0);
  assert.equal((await state(action.locator('.action-enter'))).opacity, 1);
  assert.equal(await action.evaluate(element => getComputedStyle(element).backgroundColor), 'rgb(22, 77, 255)');
  assert.deepEqual(await rect(action), before); assert.deepEqual(await rect(menu), menuBefore);
  await page.screenshot({ path: `${output}/button-hover.png` });
  for (let i = 0; i < 4; i++) { await page.mouse.move(20, 300); await action.hover(); }
  await page.mouse.move(20, 300); await page.waitForTimeout(250);
  assert.equal((await state(action.locator('.action-label'))).x, 0);
  const resume = page.locator('.action-link[href="/resume.pdf"]');
  await resume.scrollIntoViewIfNeeded(); await page.waitForTimeout(700);
  await resume.hover(); await page.waitForTimeout(250);
  assert.ok((await state(resume.locator('.action-label'))).x > 20);
});

await scenario('logo aperture, menu navigation, Back and Forward', {}, async page => {
  await goto(page);
  await page.locator('.wordmark').evaluate(element => element.setAttribute('href', '/about/'));
  await page.locator('.wordmark').click(); await page.waitForURL('**/about/'); await settled(page);
  const log = await page.evaluate(() => window.__loaderStates);
  for (const state of ['covering', 'waiting', 'revealing', 'idle']) assert.ok(log.some(item => item.state === state), JSON.stringify(log));
  assert.ok(log.some(item => item.state === 'covering' && item.duration === 280), JSON.stringify(log));
  assert.ok(log.some(item => item.state === 'revealing' && item.duration === 700), JSON.stringify(log));
  assert.equal(await page.locator('#brand-loader').count(), 1);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  await page.screenshot({ path: output + '/route-arrived.png' });
  await page.locator('.theme-toggle').click(); const theme = await page.locator('html').getAttribute('data-theme');
  await navigateMenu(page, 'Projects'); assert.match(page.url(), /\/work\/$/);
  assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
  assert.equal(await page.locator('#navigation-dialog').evaluate(element => element.open), false);
  await page.goBack(); await settled(page); assert.match(page.url(), /\/about\/$/);
  await page.goForward(); await settled(page); assert.match(page.url(), /\/work\/$/);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  assert.notEqual(await page.locator('body').evaluate(element => getComputedStyle(element).overflow), 'hidden');
});

await scenario('actual slow navigation feedback and cancelled/hash links', {}, async (page, context) => {
  await goto(page);
  await page.locator('.wordmark').evaluate(element => element.setAttribute('href', '/about/'));
  await context.route('**/about/', async route => { await new Promise(resolve => setTimeout(resolve, 600)); await route.continue(); });
  const navigation = page.locator('.wordmark').click();
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'waiting' && document.querySelector('main').getAttribute('aria-busy') === 'true');
  assert.equal(await page.locator('#brand-loader [role="progressbar"], #brand-loader button').count(), 0);
  await page.screenshot({ path: `${output}/real-loading-feedback.png` });
  await navigation;
  await page.waitForURL('**/about/'); await settled(page);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  await page.locator('.header-talk').click(); await page.waitForTimeout(250);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  await page.evaluate(() => { document.querySelector('.wordmark').addEventListener('click', event => event.preventDefault(), { once: true }); });
  await page.locator('.wordmark').click(); await page.waitForTimeout(200);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
});

await scenario('keyboard skips page motion; reduced motion keeps static actions', {}, async page => {
  await goto(page);
  const link = page.locator('.wordmark'); await link.evaluate(element => element.setAttribute('href', '/about/'));
  await link.focus(); await page.keyboard.press('Enter'); await page.waitForURL('**/about/'); await page.waitForTimeout(350);
  assert.ok(!(await page.evaluate(() => window.__loaderStates)).some(item => item.mode === 'route' && item.state === 'covering'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const action = page.locator('.header-talk'); await action.hover(); await page.waitForTimeout(250);
  assert.equal((await state(action.locator('.action-label'))).x, 0);
  await navigateMenu(page, 'Projects');
  assert.ok(!(await page.evaluate(() => window.__loaderStates)).some(item => item.mode === 'route' && item.state === 'covering'));
});

await scenario('mobile controls and touch behavior', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async page => {
  await goto(page);
  await navigateMenu(page, 'About');
  assert.equal((await state(page.locator('.action-label').last())).x, 0);
  await page.screenshot({ path: `${output}/mobile-header.png` });
  for (const width of [320, 390, 700, 768, 1440, 2560]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    const mark = await rect(page.locator('.wordmark')), actions = await rect(page.locator('.header-actions'));
    assert.ok(mark.x + mark.width <= actions.x + 1, 'header actions do not overlap identity');
  }
});

await scenario('homepage scene and controls survive navigation and history', {}, async page => {
  await goto(page);
  await page.locator('.wordmark').click();
  await page.waitForURL(base + '/');
  const pause = page.getByRole('button', { name: 'Pause 3D', exact: true });
  await pause.waitFor();
  await page.locator('.form-stage canvas').waitFor({ state: 'attached' });
  await pause.click();
  await page.getByRole('button', { name: 'Resume 3D', exact: true }).click();
  await navigateMenu(page, 'About');
  await page.goBack(); await page.waitForURL(base + '/'); await settled(page);
  await page.getByRole('button', { name: 'Pause 3D', exact: true }).waitFor();
  await page.locator('.form-stage canvas').waitFor({ state: 'attached' });
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
  assert.equal(await page.locator('html').getAttribute('data-route-transition'), null);
  await fs.writeFile(`${output}/header-after-history.json`, JSON.stringify(await page.locator('.wordmark').evaluate(element => {
    const range = document.createRange(); range.selectNodeContents(element);
    return { text: element.textContent, box: element.getBoundingClientRect().toJSON(), textBox: range.getBoundingClientRect().toJSON(), style: { font: getComputedStyle(element).font, width: getComputedStyle(element).width, overflow: getComputedStyle(element).overflow, clip: getComputedStyle(element).clipPath }, animations: document.getAnimations().map(item => ({ name: item.animationName, state: item.playState })) };
  }), null, 2));
  await page.mouse.move(900, 900);
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${output}/homepage-after-history.png` });
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  assert.equal(await page.locator('#navigation-dialog').evaluate(element => element.open), true);
  await page.keyboard.press('Escape');
});

await scenario('no-JavaScript navigation fallback', { javaScriptEnabled: false }, async page => {
  await goto(page);
  await page.getByRole('navigation', { name: 'Navigation without JavaScript' }).getByRole('link', { name: 'About', exact: true }).click();
  await page.waitForURL('**/about/');
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
});

await scenario('navigation fallback without the View Transition API', {}, async (page, context) => {
  await context.addInitScript(() => { Object.defineProperty(document, 'startViewTransition', { value: undefined }); });
  await goto(page);
  await navigateMenu(page, 'About');
  assert.match(page.url(), /\/about\/$/);
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('#brand-loader').isVisible(), false);
});
await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
