import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const output = 'outputs/brand'; await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('http://127.0.0.1:4322/about/');
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'idle' && !document.documentElement.hasAttribute('data-intro'));
  assert.equal(await page.locator('.loader-emblem').innerText(), '');
  assert.equal(await page.locator('.loader-brand').count(), 0);
  assert.equal(await page.locator('.wordmark .brand-stroke-1').evaluate(element => getComputedStyle(element).fill), 'rgb(22, 77, 255)');
  await page.screenshot({ path: `${output}/header-light.png` });
  await page.locator('.theme-toggle').click();
  await page.waitForTimeout(350);
  assert.ok(await page.locator('.wordmark .brand-stroke-0').evaluate(element => getComputedStyle(element).fill.match(/\d+/g).map(Number).every(channel => channel > 200)), 'base stroke stays visible on the dark header');
  await page.screenshot({ path: `${output}/header-dark.png` });
  await page.setViewportSize({ width: 480, height: 400 });
  for (const [name, file, background] of [['dark', 'ljd-mark-white', '#101114'], ['light', 'ljd-mark', '#f0f1fa']]) {
    const svg = await fs.readFile(`public/brand/${file}.svg`, 'utf8');
    await page.setContent(`<style>html,body{margin:0;width:100%;height:100%;background:${background}}body{display:grid;place-items:center}svg{width:200px;height:200px}</style>${svg}`);
    await page.screenshot({ path: `${output}/lj-${name}.png` });
  }
  console.log('Captured the LJ symbol and both header themes.');
} finally { await browser.close(); }
