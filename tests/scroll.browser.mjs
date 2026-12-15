import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const output = 'outputs/scroll/verified';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try {
    await page.goto(base + '/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
    await page.waitForTimeout(1400);
    const detail = await run(page);
    assert.deepEqual(errors, []);
    results.push({ name, status: 'pass', detail });
    console.log('PASS', name);
  } catch (error) {
    results.push({ name, status: 'fail', error: String(error), errors });
    console.error('FAIL', name, error);
  } finally { await context.close(); }
}
async function wheelTo(page, y) {
  const current = await page.evaluate(() => scrollY);
  await page.mouse.move(20, 150);
  await page.mouse.wheel(0, y - current);
  await page.waitForTimeout(800);
}
async function metrics(locator) {
  return locator.evaluate(element => {
    const style = getComputedStyle(element);
    const matrix = new DOMMatrixReadOnly(style.transform === 'none' ? undefined : style.transform);
    return { x: matrix.m41, y: matrix.m42, scale: matrix.a, opacity: Number(style.opacity), fontSize: parseFloat(style.fontSize), weight: Number(style.fontWeight) };
  });
}
async function top(locator) {
  return locator.evaluate(element => {
    let y = 0;
    for (let node = element; node; node = node.offsetParent) y += node.offsetTop;
    return { y, height: element.offsetHeight };
  });
}
async function layout(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no horizontal overflow');
}

await scenario('native wheel scrolling reverses cards, titles, artwork and background', {}, async page => {
  const assembly = page.locator('.code-assembly');
  const statement = await top(page.locator('.statement-section'));
  await wheelTo(page, statement.y - 400);
  const assemblyBefore = await metrics(assembly);
  await wheelTo(page, statement.y + 300);
  const assemblyAfter = await metrics(assembly);
  assert.ok(Math.abs(assemblyAfter.y - assemblyBefore.y) > 25, 'large code sculpture moves with scroll');
  await page.screenshot({ path: `${output}/statement.png` });

  const card = page.locator('.project-card').first();
  const layoutBox = await top(card);
  const start = layoutBox.y - 960;
  const range = layoutBox.height + 920;
  const entryY = start + range * 0.025, middleY = start + range * 0.5, exitY = start + range * 0.985;
  await wheelTo(page, entryY);
  const entry = await metrics(card);
  const wordEntry = await metrics(card.locator('.motion-char').first());
  const routeEntry = await page.locator('.route-front .route-path').first().evaluate(e=>parseFloat(getComputedStyle(e).strokeDashoffset));
  const artEntry = await metrics(card.locator('.poster-visual'));
  await page.screenshot({ path: `${output}/project-enter.png` });
  await wheelTo(page, middleY);
  const middle = await metrics(card);
  const wordMiddle = await metrics(card.locator('.motion-char').first());
  const routeMiddle = await page.locator('.route-front .route-path').first().evaluate(e=>parseFloat(getComputedStyle(e).strokeDashoffset));
  const artMiddle = await metrics(card.locator('.poster-visual'));
  await page.screenshot({ path: `${output}/projects-readable.png` });
  assert.ok(middle.opacity > 0.95 && entry.opacity < middle.opacity - 0.2, 'card visibly enters');
  assert.ok(Math.abs(wordEntry.y - wordMiddle.y) > 10, 'project title reveals independently');
  assert.ok(routeEntry - routeMiddle > 0.1, 'background stroke grows with scroll progress');
  assert.ok(Math.abs(artEntry.y - artMiddle.y) > 15, 'artwork parallax is visible');
  await wheelTo(page, exitY);
  const exit = await metrics(card);
  assert.ok(exit.opacity < middle.opacity - 0.2, 'card transitions out near viewport edge');
  await wheelTo(page, middleY);
  const returning = await metrics(card);
  assert.ok(returning.opacity > 0.95, 'scrolling back up restores readable card');
  await page.screenshot({ path: `${output}/projects-return.png` });
  await wheelTo(page, entryY);
  const reversed = await metrics(card);
  assert.ok(Math.abs(reversed.opacity - entry.opacity) < 0.04 && Math.abs(reversed.y - entry.y) < 2, 'same progress in either direction');
  const label = await metrics(card.locator('.project-meta .mono').first());
  assert.ok(label.fontSize >= 16 && label.weight >= 500);
  const caption = await metrics(page.locator('.hero-discipline'));
  assert.ok(caption.fontSize >= 14 && caption.weight >= 500);
  assert.equal(await page.locator('main').evaluate(e => getComputedStyle(e).transform), 'none', 'native page is not a transformed scroller');
  await layout(page);
  const routeReversed = await page.locator('.route-front .route-path').first().evaluate(e=>parseFloat(getComputedStyle(e).strokeDashoffset));
  assert.ok(Math.abs(routeReversed-routeEntry)<0.02, 'stroke retracts to the same length on return');
  return { entry, middle, exit, returning, reversed, label, routeEntry, routeMiddle, routeReversed };
});

await scenario('larger labels, mobile scroll motion and responsive layout', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async page => {
  assert.equal(await page.locator('.form-canvas canvas').count(), 0);
  assert.ok(await page.locator('.motion-char').count() > 0);
  const card = page.locator('.project-card').first();
  const box = await top(card);
  await wheelTo(page, box.y - 200);
  await page.screenshot({ path: `${output}/mobile-project.png` });
  const label = await metrics(card.locator('.project-meta .mono').first());
  assert.ok(label.fontSize >= 15 && label.weight >= 500);
  await layout(page);
  for (const width of [320, 700, 768, 1024, 2560]) {
    await page.setViewportSize({ width, height: width > 1000 ? 1440 : 900 });
    await page.waitForTimeout(600);
    await layout(page);
  }
  const wide = await metrics(card.locator('.project-meta .mono').first());
  assert.ok(wide.fontSize >= 22 && wide.weight >= 500);
  const title = await metrics(card.locator('h3'));
  assert.ok(title.fontSize >= 70 && title.weight >= 500);
  await card.scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/wide-labels.png` });
  return { label, wide, title };
});

await scenario('motion preference changes, keyboard focus and history restore', {}, async page => {
  const original = await page.locator('.motion-char').count();
  assert.ok(original > 0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.motion-char').count(), 0, 'original heading DOM restored');
  const card = page.locator('.project-card').first();
  assert.equal((await metrics(card)).opacity, 1);
  assert.equal(await page.locator('.poster-visual').first().evaluate(e => getComputedStyle(e).transform), 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.motion-char').count(), original, 'no duplicate spans after reinitialization');
  await card.locator('a').focus();
  assert.equal((await metrics(card)).opacity, 1);
  assert.equal((await metrics(card.locator('.motion-char').first())).opacity, 1);
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.waitForTimeout(500);
  await page.getByRole('navigation', { name: 'Main navigation', exact: true }).getByRole('link', { name: 'About', exact: true }).click();
  await page.waitForURL('**/about/');
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  await page.goBack();
  await page.waitForTimeout(800);
  assert.equal(await page.locator('.motion-char').count(), original);
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.waitForTimeout(350);
  assert.equal(await page.locator('dialog').evaluate(e => e.open), true);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  assert.equal(await page.locator('dialog').evaluate(e => e.open), false);
  await layout(page);
});

await scenario('no JavaScript retains content and readable labels', { javaScriptEnabled: false, viewport: { width: 390, height: 844 } }, async page => {
  assert.equal(await page.locator('.motion-char').count(), 0);
  assert.equal(await page.locator('.project-card').count(), 4);
  assert.equal((await metrics(page.locator('.project-card').first())).opacity, 1);
  assert.ok(await page.getByRole('navigation', { name: 'Navigation without JavaScript' }).isVisible());
  await layout(page);
});

await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
