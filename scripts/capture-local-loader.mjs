import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const out = 'outputs/loader/local'; await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('pageerror', error => console.error(error));
  const cdp = await page.context().newCDPSession(page);
  const capture = async name => { const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); await fs.writeFile(`${out}/${name}.png`, Buffer.from(data, 'base64')); };
  await page.goto('http://127.0.0.1:4322/work/merrow-supply/', { waitUntil: 'domcontentloaded' });
  for (const [name, delay] of [['initial', 80], ['assembling', 200], ['opening', 300], ['page', 800]]) { await page.waitForTimeout(delay); await capture(name); }
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro') && document.querySelector('#brand-loader').dataset.state === 'idle');
  await page.screenshot({ path: `${out}/merrow-desktop.png` });
  await page.locator('.wordmark').click();
  for (const [name, delay] of [['closing', 80], ['logo', 180], ['revealing', 250], ['arrived', 900]]) { await page.waitForTimeout(delay); await capture(name); }
  console.log('Saved loader, logo and Merrow preview frames.');
} finally { await browser.close(); }
