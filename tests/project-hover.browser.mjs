import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const output = 'outputs/hover/local';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: !process.argv.includes('--visible'), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try {
    await run(page);
    assert.deepEqual(errors, []);
    results.push({ name, status: 'pass' }); console.log('PASS', name);
  } catch (error) { results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error); }
  finally { await context.close(); }
}
async function prepare(page, route = '/work/', placeholder = false) {
  await page.goto((process.env.BASE_URL || 'http://127.0.0.1:4321') + route);
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator(placeholder ? '.project-card:has(.project-poster:not(.has-project-media))' : '.project-card').first();
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
  await card.scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
  await page.mouse.move(15, 150);
  return { card, layer: card.locator('.poster-pointer'), poster: card.locator('.project-poster') };
}
const matrix = layer => layer.evaluate(element => {
  const transform = getComputedStyle(element).transform;
  const m = new DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
  return { x: m.m41, y: m.m42, a: m.a, b: m.b, c: m.c };
});
await scenario('cursor follow, directional flex, interruption, fixed frame and resting state', {}, async page => {
  const { card, layer, poster } = await prepare(page, '/work/', true);
  const href = await card.locator('a').getAttribute('href');
  const box = await poster.boundingBox();
  const metaBefore = await card.locator('.project-meta').boundingBox();
  const at = async (x, y, steps = 1) => page.mouse.move(box.x + box.width * x, box.y + box.height * y, { steps });
  await page.screenshot({ path: `${output}/rest.png` });
  await at(.15, .3); await page.waitForTimeout(1000);
  const left = await matrix(layer);
  await page.screenshot({ path: `${output}/left.png` });
  await at(.85, .7, 8); await page.waitForTimeout(90);
  const moving = await matrix(layer);
  await page.screenshot({ path: `${output}/flex.png` });
  await page.waitForTimeout(1000);
  const right = await matrix(layer);
  assert.ok(left.x < -5 && right.x > 5 && left.y < -1 && right.y > 1, 'image follows cursor in both axes');
  assert.ok(Math.abs(moving.c - right.c) > .001, 'velocity creates a transient flex');
  const boxAfter = await poster.boundingBox(), metaAfter = await card.locator('.project-meta').boundingBox();
  for (const key of ['x', 'y', 'width', 'height']) {
    assert.ok(Math.abs(box[key] - boxAfter[key]) < .7, 'outer frame stays fixed');
    assert.ok(Math.abs(metaBefore[key] - metaAfter[key]) < .7, 'metadata stays fixed');
  }
  assert.equal(await page.locator('.project-card').nth(1).locator('.poster-pointer').getAttribute('style'), null);
  for (let step = 0; step < 5; step++) { await at(step % 2 ? .1 : .9, .5, 3); await page.waitForTimeout(40); }
  const interrupted = await matrix(layer);
  assert.ok(Number.isFinite(interrupted.x) && Math.abs(interrupted.x) < 25, 'repeated reversals remain bounded');
  await page.mouse.move(15, 150); await page.waitForTimeout(2500);
  assert.equal(await layer.evaluate(element => element.style.transform), '', 'leave settles to neutral');
  assert.equal(await layer.evaluate(element => element.style.willChange), '', 'settled card releases compositor hint');
  await page.screenshot({ path: `${output}/settled.png` });
  await at(.8, .4); await page.waitForTimeout(100);
  await page.keyboard.press('Tab');
  await card.locator('a').focus();
  assert.equal(await layer.evaluate(element => element.style.transform), '', 'keyboard focus clears pointer movement');
  await page.keyboard.press('Enter'); await page.waitForURL(`**${href}`);
  assert.equal(await page.locator('.poster-large .poster-pointer').evaluate(element => getComputedStyle(element).transform), 'none', 'case lead stays static');
});
await scenario('homepage, wheel-scroll composition and live reduced-motion toggle', {}, async page => {
  const { layer, poster } = await prepare(page, '/');
  const box = await poster.boundingBox();
  await page.mouse.move(box.x + box.width * .8, box.y + box.height * .4);
  await page.waitForTimeout(400);
  assert.equal(await layer.evaluate(element => getComputedStyle(element).transform), 'none', 'homepage capture stays flush on hover');
  const feedback = await matrix(poster);
  assert.ok(feedback.x > 3, 'homepage frame follows the cursor with its image');
  assert.ok(Math.abs(Math.hypot(feedback.a, feedback.b) - 1) < .005, 'homepage feedback never enlarges the capture');
  const scrollBefore = await matrix(poster.locator('.poster-visual'));
  await page.mouse.wheel(0, 160); await page.waitForTimeout(850);
  const scrollAfter = await matrix(poster.locator('.poster-visual'));
  assert.ok(Math.abs(scrollAfter.y - scrollBefore.y) < .1, 'contained screenshot stays unzoomed during card scroll choreography');
  const current = await poster.boundingBox();
  await page.mouse.move(current.x + current.width * .8, current.y + current.height * .4);
  await page.waitForTimeout(100);
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.waitForTimeout(100);
  assert.equal(await layer.evaluate(element => getComputedStyle(element).transform), 'none');
  const reducedFrame = await matrix(poster);
  for (const [key, value] of Object.entries({ x: 0, y: 0, a: 1, b: 0, c: 0 })) {
    assert.ok(Math.abs(reducedFrame[key] - value) < .001, 'reduced motion resets the homepage frame');
  }
  assert.equal(await poster.evaluate(element => element.style.willChange), '');
  assert.equal(await layer.evaluate(element => element.style.willChange), '');
  await page.screenshot({ path: `${output}/reduced-motion.png` });
});
await scenario('touch cards stay static and open normally', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async page => {
  const { card, layer } = await prepare(page);
  await card.tap(); await page.waitForURL('**/work/romy/');
  await page.goBack(); await page.waitForTimeout(500);
  assert.equal(await layer.evaluate(element => getComputedStyle(element).transform), 'none');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
});
await scenario('no-JavaScript image and project link', { javaScriptEnabled: false }, async page => {
  const { card } = await prepare(page);
  assert.ok(await card.locator('img').evaluate(image => image.naturalWidth > 0));
  await card.click(); await page.waitForURL('**/work/romy/');
});
await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
