import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const output = 'outputs/loader/reference';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  const observations = [];
  const capture = async name => {
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await fs.writeFile(`${output}/${name}.png`, Buffer.from(shot.data, 'base64'));
    observations.push({ name, url: page.url(), elements: await page.locator('[class*="load"], [id*="load"], [class*="transition"]').evaluateAll(elements => elements.map(element => ({ tag: element.tagName, class: element.getAttribute('class'), id: element.id, text: element.textContent.slice(0, 100), html: element.outerHTML.slice(0, 1800), opacity: getComputedStyle(element).opacity, transform: getComputedStyle(element).transform, display: getComputedStyle(element).display, box: element.getBoundingClientRect().toJSON() }))) });
  };
  await page.goto('https://lusion.co/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  let previous = 0;
  for (const at of [0, 120, 300, 600, 1000, 1600, 2500, 4000, 6500]) {
    await page.waitForTimeout(at - previous); previous = at; await capture(`cold-${at}`);
  }
  await page.getByText('Menu', { exact: true }).first().click();
  await page.waitForTimeout(600);
  const about = page.locator('a[href="/about"]').first();
  const box = await about.boundingBox();
  if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  previous = 0;
  for (const at of [0, 120, 300, 600, 1000, 1800]) {
    await page.waitForTimeout(at - previous); previous = at; await capture(`route-${at}`);
  }
  await fs.writeFile(`${output}/observations.json`, JSON.stringify(observations, null, 2));
  await fs.writeFile(`${output}/reference.html`, await page.content());
  await context.close();
  console.log('Captured cold-load and menu navigation frames with a private browser context.');
} finally { await browser.close(); }
