import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.addInitScript(() => {
    addEventListener('DOMContentLoaded', () => {
      const loader = document.querySelector('#brand-loader');
      new MutationObserver(() => {
        if (loader.dataset.state !== 'revealing') return;
        const animation = document.querySelector('.loader-cut').getAnimations()[0];
        animation.pause(); animation.currentTime = 0;
      }).observe(loader, { attributes: true, attributeFilter: ['data-state'] });
    });
  });
  await page.goto('http://127.0.0.1:4322/work/merrow-supply/');
  await page.waitForFunction(() => document.querySelector('#brand-loader').dataset.state === 'revealing');
  const cdp = await page.context().newCDPSession(page), observations = [];
  for (const time of [0, 40, 80, 120, 200, 300]) {
    observations.push(await page.evaluate(time => {
      const cut = document.querySelector('.loader-cut'), animation = cut.getAnimations()[0];
      animation.currentTime = time;
      return { time, transform: getComputedStyle(cut).transform, anchor: cut.parentElement.getAttribute('transform'), bounds: cut.getBoundingClientRect().toJSON(), animation: animation.effect.getComputedTiming() };
    }, time));
    await page.waitForTimeout(40);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await fs.writeFile(`outputs/loader/local/aperture-${time}.png`, Buffer.from(data, 'base64'));
  }
  await fs.writeFile('outputs/loader/local/aperture-observations.json', JSON.stringify(observations, null, 2));
  console.log(observations.map(({time,transform,bounds}) => ({time,transform,bounds})));
} finally { await browser.close(); }
