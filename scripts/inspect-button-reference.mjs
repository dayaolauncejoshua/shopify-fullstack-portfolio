import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const output = 'outputs/buttons/reference';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: false });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto('https://lusion.co/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(7000);
  const candidates = await page.locator('a,button').evaluateAll(elements => elements.filter(element => /let.s talk/i.test(element.textContent)).map(element => ({ html: element.outerHTML.slice(0, 2400), box: element.getBoundingClientRect().toJSON() })));
  await fs.writeFile(`${output}/elements.json`, JSON.stringify(candidates, null, 2));
  const target = page.locator('a,button').filter({ hasText: /let.s talk/i }).first();
  const box = await target.boundingBox();
  if (!box || box.y < 0 || box.y > 400) throw new Error('Header action is not visible.');
  await page.mouse.move(20, 400); await page.waitForTimeout(600);
  await page.screenshot({ path: `${output}/before.png` });
  const frames = [];
  const inspect = async name => {
    frames.push({ name, elements: await target.evaluate(element => [element, ...element.querySelectorAll('*')].map(child => {
      const style = getComputedStyle(child);
      return { tag: child.tagName, class: child.className?.baseVal ?? child.className, text: child.childElementCount ? '' : child.textContent, transform: style.transform, opacity: style.opacity, background: style.backgroundColor, color: style.color, transition: style.transition, box: child.getBoundingClientRect().toJSON() };
    })) });
    await page.screenshot({ path: `${output}/${name}.png` });
  };
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  for (const [name, delay] of [['enter', 35], ['middle', 100], ['hover', 400]]) { await page.waitForTimeout(delay); await inspect(name); }
  await page.mouse.move(20, 400); await page.waitForTimeout(80); await inspect('leaving');
  await page.waitForTimeout(500); await inspect('rest');
  await fs.writeFile(`${output}/frames.json`, JSON.stringify(frames, null, 2));
  console.log(JSON.stringify({ target: candidates[0], files: output }));
  await context.close();
} finally { await browser.close(); }
