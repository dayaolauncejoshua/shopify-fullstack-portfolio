import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const output = 'outputs/physics';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel: 'msedge', headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text());
});

try {
  await page.goto('http://127.0.0.1:4321/');
  await page.locator('.form-overlay[data-ready="true"]').waitFor();
  const canvas = page.locator('.form-canvas canvas');
  const bounds = await canvas.boundingBox();
  assert.ok(bounds);
  await page.mouse.move(10, 10);
  await page.waitForTimeout(1000);
  const first = await canvas.screenshot({ path: `${output}/01-idle.png` });
  await page.waitForTimeout(1200);
  const idle = await canvas.screenshot({ path: `${output}/02-drift.png` });
  const y = bounds.y + bounds.height * 0.5;
  await page.mouse.move(bounds.x + 30, y);
  for (let step = 0; step <= 24; step++) {
    await page.mouse.move(bounds.x + 30 + (bounds.width - 60) * step / 24, y + Math.sin(step / 5) * 60);
    await page.waitForTimeout(18);
  }
  const swept = await canvas.screenshot({ path: `${output}/03-sweep.png` });
  await page.mouse.move(10, 10);
  await page.waitForTimeout(700);
  await canvas.screenshot({ path: `${output}/04-coast.png` });
  await page.waitForTimeout(3500);
  await canvas.screenshot({ path: `${output}/05-return.png` });

  // Decode actual screenshots, rather than comparing compressed file sizes.
  const differences = await page.evaluate(async ({ a, b, c }) => {
    async function pixels(bytes) {
      const image = await createImageBitmap(new Blob([new Uint8Array(bytes)], { type: 'image/png' }));
      const surface = new OffscreenCanvas(image.width, image.height);
      const ctx = surface.getContext('2d');
      ctx.drawImage(image, 0, 0); image.close();
      return ctx.getImageData(0, 0, surface.width, surface.height).data;
    }
    const [pa, pb, pc] = await Promise.all([pixels(a), pixels(b), pixels(c)]);
    function meanDifference(left, right) {
      let total = 0, count = 0;
      for (let i = 0; i < left.length; i += 32) {
        total += Math.abs(left[i] - right[i]) + Math.abs(left[i + 1] - right[i + 1]) + Math.abs(left[i + 2] - right[i + 2]);
        count += 3;
      }
      return total / count;
    }
    return { idle: meanDifference(pa, pb), sweep: meanDifference(pb, pc) };
  }, { a: [...first], b: [...idle], c: [...swept] });
  assert.ok(differences.idle > 1, 'visible idle motion reaches the canvas');
  assert.ok(differences.sweep > 1, 'sweeping changes the rendered field');
  assert.deepEqual(errors, []);
  await fs.writeFile(`${output}/results.json`, JSON.stringify({ status: 'pass', differences, errors }, null, 2));
  console.log('PASS rendered drift, sweep and coast; no console errors', differences);
} finally {
  await context.close();
  await browser.close();
}
