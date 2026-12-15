import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const output = 'outputs/refinement/verified';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto(base + '/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle'); await page.waitForTimeout(1500);
    const detail = await run(page);
    assert.deepEqual(errors, []);
    results.push({ name, status: 'pass', detail }); console.log('PASS', name);
  } catch (error) {
    results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error);
  } finally { await context.close(); }
}
async function rect(locator) {
  return locator.evaluate(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; });
}
function same(a, b, message) {
  for (const key of ['x', 'y', 'width', 'height']) assert.ok(Math.abs(a[key] - b[key]) < 0.6, `${message}: ${key} ${a[key]} -> ${b[key]}`);
}
async function matrix(locator) {
  return locator.evaluate(e => {
    const style = getComputedStyle(e), m = new DOMMatrixReadOnly(style.transform === 'none' ? undefined : style.transform);
    return { a: m.a, b: m.b, y: m.m42, opacity: Number(style.opacity) };
  });
}
await scenario('menu geometry, dot rotation, panel choreography and focus', {}, async page => {
  const toggle = page.locator('.menu-toggle'), slot = page.locator('.menu-trigger-slot');
  const identity = await toggle.elementHandle();
  await page.mouse.move(20, 200); await page.waitForTimeout(350);
  const dotBefore = await matrix(toggle.locator('.menu-dots'));
  await toggle.hover(); await page.waitForTimeout(350);
  const dotHover = await matrix(toggle.locator('.menu-dots'));
  assert.ok(Math.abs(dotBefore.a - dotHover.a) > 0.9 && Math.abs(dotHover.b) > 0.99, 'horizontal dots rotate to vertical');
  const buttonBefore = await rect(toggle), slotBefore = await rect(slot), contentBefore = await rect(page.locator('.hero-intro'));
  await toggle.click(); await page.waitForTimeout(70);
  const entering = await matrix(page.locator('.menu-panel').first());
  await page.screenshot({ path: `${output}/menu-enter.png` });
  await page.waitForTimeout(600);
  assert.equal(await toggle.getAttribute('aria-label'), 'Close menu');
  same(buttonBefore, await rect(toggle), 'button remains in place');
  same(slotBefore, await rect(slot), 'header keeps its control slot');
  same(contentBefore, await rect(page.locator('.hero-intro')), 'opening does not shift content');
  assert.equal(await toggle.evaluate((node, original) => node === original, identity), true);
  assert.equal(await page.locator('dialog').evaluate(e => getComputedStyle(e, '::backdrop').backdropFilter), 'none');
  assert.equal(await page.locator('.menu-navigation a[aria-current]').innerText(), 'HOME');
  assert.equal(await page.locator('.menu-resume').getAttribute('href'), '/resume.pdf');
  assert.ok((await page.request.get('http://127.0.0.1:4321/resume.pdf')).ok());
  assert.ok(entering.y > 0, 'panels rise into their final positions');
  assert.ok(Math.abs((await matrix(page.locator('.menu-panel').first())).y) < 0.01);
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press('Tab');
    assert.ok(await page.evaluate(() => document.activeElement?.closest('#navigation-dialog')), 'focus stays in native dialog');
  }
  await page.screenshot({ path: `${output}/menu-open.png` });
  await toggle.click(); await page.waitForTimeout(130);
  const leaving = await matrix(page.locator('.menu-panel').last());
  assert.ok(leaving.y > 2, 'lower panels fall on close');
  await page.screenshot({ path: `${output}/menu-leave.png` });
  await page.waitForTimeout(500);
  assert.equal(await page.locator('dialog').evaluate(e => e.open), false);
  same(buttonBefore, await rect(toggle), 'closed button returns without shift');
  assert.ok(await toggle.evaluate(e => e === document.activeElement));
  // Retarget a partially opened/closed stack instead of restarting it.
  await toggle.click(); await page.waitForTimeout(80); await toggle.click(); await page.waitForTimeout(70); await toggle.click();
  await page.waitForTimeout(650);
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  for (const panel of await page.locator('.menu-panel').all()) assert.equal((await matrix(panel)).opacity, 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').evaluate(e => e.open), false);
  return { buttonBefore, entering, leaving, dotBefore, dotHover };
});

await scenario('active route, Resume panel and transparent scrolled header', {}, async page => {
  for (const [route, active] of [['/', 'Home'], ['/about/', 'About'], ['/work/', 'Projects'], ['/work/romy/', 'Projects']]) {
    await page.goto(base + route); await page.waitForTimeout(600);
    await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.waitForTimeout(550);
    const link = page.getByRole('navigation', { name: 'Main navigation', exact: true }).locator('a[aria-current]');
    assert.equal((await link.innerText()).toLowerCase(), active.toLowerCase());
    assert.equal(await link.locator('.menu-active').evaluate(e => getComputedStyle(e).opacity), '1');
    await page.keyboard.press('Escape');
  }
  await page.goto(base + '/'); await page.waitForTimeout(1300);
  await page.mouse.wheel(0, 450); await page.waitForTimeout(650);
  assert.equal(await page.locator('.site-header').evaluate(e => getComputedStyle(e).backgroundColor), 'rgba(0, 0, 0, 0)');
  assert.equal(await page.locator('.site-header').evaluate(e => getComputedStyle(e).borderBottomWidth), '0px');
  await page.screenshot({ path: `${output}/header-scrolled.png` });
  await page.locator('#contact').scrollIntoViewIfNeeded(); await page.waitForTimeout(700);
  await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.waitForTimeout(550);
  assert.equal((await page.locator('.menu-navigation a[aria-current]').innerText()).toLowerCase(), 'contact');
});

await scenario('mobile sizing and short-screen menu access', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async page => {
  for (const [width, height] of [[390, 844], [320, 568], [768, 600], [2560, 1440]]) {
    await page.setViewportSize({ width, height }); await page.waitForTimeout(500);
    const before = await rect(page.locator('.menu-toggle'));
    await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.waitForTimeout(600);
    same(before, await rect(page.locator('.menu-toggle')), 'responsive button position');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.locator('.menu-resume').focus();
    assert.ok(await page.locator('.menu-resume').evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; }));
    await page.screenshot({ path: `${output}/menu-${width}.png` });
    await page.keyboard.press('Escape');
  }
});

await scenario('reduced motion retains instant menu, intact headings and complete paths', { reducedMotion: 'reduce' }, async page => {
  assert.equal(await page.locator('.motion-char').count(), 0);
  assert.equal(await page.locator('.route-path').first().evaluate(e => parseFloat(getComputedStyle(e).strokeDashoffset)), 0);
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'true');
  for (const panel of await page.locator('.menu-panel').all()) assert.equal((await matrix(panel)).opacity, 1);
  await page.getByRole('button', { name: 'Close menu' }).click();
  assert.equal(await page.locator('dialog').evaluate(e => e.open), false);
});
await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
