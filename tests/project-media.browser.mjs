// Reusable browser check for a supplied-media case study.
// Run: node tests/project-media.browser.mjs <project slug>
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { projects } from '../src/data/projects.ts';

const slug = process.argv[2];
const project = projects.find(project => project.slug === slug);
assert.ok(project?.media.length > 1, 'pass a project slug with supplied gallery images');
const output = `outputs/project-media/${slug}`;
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const results = [];
const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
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
    await page.goto(`${base}/work/${slug}/`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
    for (const responsibility of project.responsibilities) assert.equal(await page.getByText(responsibility, { exact: true }).count(), 1, 'documented contributions render exactly once');
    await page.locator('.poster-large img').evaluate(image => image.decode());
    await page.screenshot({ path: `${output}/${name}-hero.png` });
    const gallery = page.locator('.case-gallery');
    assert.equal(await gallery.locator('figure').count(), project.media.length - 1);
    for (const image of await page.locator('.poster-large img, .case-gallery img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(image => image.decode());
      const dimensions = await image.evaluate(image => ({ src: image.currentSrc, width: image.clientWidth, height: image.clientHeight, naturalWidth: image.naturalWidth, sourceWidth: Number(image.getAttribute('width')), sourceHeight: Number(image.getAttribute('height')) }));
      // Responsive candidate density and integer client sizes round independently.
      // Check rendered height against the authored ratio within CSS-pixel rounding.
      assert.ok(dimensions.naturalWidth > 0 && Math.abs(dimensions.height - dimensions.width * dimensions.sourceHeight / dimensions.sourceWidth) <= 1.5, JSON.stringify(dimensions));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    await gallery.locator('h2').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${output}/${name}-gallery.png` });
    await gallery.locator('figure').last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${output}/${name}-gallery-end.png` });
    const link = gallery.locator('a').last();
    await link.focus();
    assert.equal(await link.evaluate(element => getComputedStyle(element).outlineStyle), 'solid');
    if (name === 'desktop') {
      const popupEvent = context.waitForEvent('page');
      await page.keyboard.press('Enter');
      const popup = await popupEvent; await popup.waitForLoadState();
      assert.equal(new URL(popup.url()).pathname, project.media.at(-1).fullSrc);
      await popup.close();
      for (const route of project.featured ? ['/', '/work/'] : ['/work/']) {
        await page.goto(base + route);
        await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
        const card = page.locator(`.project-card-link[href="/work/${slug}/"]`);
        await card.scrollIntoViewIfNeeded();
        await card.locator('img').evaluate(image => image.decode());
        assert.doesNotMatch(await card.innerText(), /imagery pending|typographic/i);
        await page.waitForTimeout(650);
        await page.screenshot({ path: `${output}/${route === '/' ? 'homepage' : 'index'}-desktop.png` });
      }
    }
    assert.deepEqual(errors, []);
    results.push({ name, status: 'pass' }); console.log('PASS', name);
  } catch (error) { results.push({ name, status: 'fail', error: String(error), errors }); console.error('FAIL', name, error); }
  finally { await context.close(); }
}
await browser.close();
await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
