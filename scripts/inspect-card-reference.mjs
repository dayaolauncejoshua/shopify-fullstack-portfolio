import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const output = 'outputs/hover/reference';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: false });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto('https://lusion.co/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  await page.screenshot({ path: `${output}/initial.png` });
  const card = page.locator('a[href*="oryzo"], a[href*="atlas"], a[href*="devin"]').first();
  await card.waitFor({ state: 'attached', timeout: 10000 });
  // The reference uses a transformed smooth scroller; drive its wheel input.
  await page.mouse.move(20, 500);
  for (let attempt = 0; attempt < 16; attempt++) {
    const current = await card.boundingBox();
    if (current.y > 110 && current.y < 400) break;
    await page.mouse.wheel(0, Math.max(-900, Math.min(900, current.y - 220)));
    await page.waitForTimeout(800);
  }
  await page.waitForTimeout(1000);
  const box = await card.boundingBox();
  console.log(JSON.stringify({ box, canvases: await page.locator('canvas').count() }));
  if (box.y < 0 || box.y > 700) throw new Error('Reference card did not scroll into viewport');
  await page.mouse.move(20, 500); await page.waitForTimeout(500);
  await page.screenshot({ path: `${output}/before.png` });
  for (const [name, x, y] of [['enter', .2, .35], ['right', .8, .35], ['lower', .7, .65], ['reverse', .25, .3]]) {
    await page.mouse.move(box.x + box.width * x, box.y + box.height * y, { steps: 12 });
    await page.waitForTimeout(120);
    await page.screenshot({ path: `${output}/${name}.png` });
  }
  await page.mouse.move(20, 500); await page.waitForTimeout(900);
  await page.screenshot({ path: `${output}/leave.png` });
  await context.close();
} finally { await browser.close(); }
