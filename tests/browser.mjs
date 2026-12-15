// No browser-test dependency. Requires a local preview at 4321 and an isolated
// Chrome/Edge debugging session at 9241. Never attaches to a personal profile.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const base = 'http://127.0.0.1:4321';
const debug = 'http://127.0.0.1:9241';
const output = new URL('../outputs/', import.meta.url);
await mkdir(output, { recursive: true });
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const results = [];

for (let attempt = 0; attempt < 50; attempt++) {
  try { if ((await fetch(`${debug}/json/version`)).ok) break; }
  catch { /* The isolated browser may still be starting. */ }
  if (attempt === 49) throw new Error('Browser debugging endpoint did not start on port 9241');
  await delay(200);
}

class CDP {
  id = 0;
  pending = new Map();
  errors = [];
  requests = [];
  constructor(socket) {
    this.socket = socket;
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const task = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (task) message.error ? task.reject(new Error(JSON.stringify(message.error))) : task.resolve(message.result);
      }
      if (message.method === 'Runtime.exceptionThrown') this.errors.push(message.params.exceptionDetails);
      if (message.method === 'Network.requestWillBeSent') this.requests.push(message.params.request.url);
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 12000);
      this.pending.set(id, { resolve: value => { clearTimeout(timer); resolve(value); }, reject: error => { clearTimeout(timer); reject(error); } });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  async until(expression, timeout = 15000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      if (await this.evaluate(expression)) return;
      await delay(150);
    }
    throw new Error(`Condition timed out: ${expression}`);
  }
  async screenshot(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    await writeFile(new URL(name + '.png', output), Buffer.from(data, 'base64'));
  }
}

async function page({ width = 1440, height = 1000, mobile = false, reduced = false, js = true, noGL = false } = {}) {
  const response = await fetch(`${debug}/json/new?about:blank`, { method: 'PUT' });
  assert.ok(response.ok, 'DevTools target creation');
  const target = await response.json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  const cdp = new CDP(socket);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
  if (!js) await cdp.send('Emulation.setScriptExecutionDisabled', { value: true });
  if (noGL) await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `const original = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function(type, ...args) { if (String(type).startsWith('webgl')) return null; return original.call(this, type, ...args); };` });
  cdp.close = async () => { socket.close(); await fetch(`${debug}/json/close/${target.id}`); };
  return cdp;
}

async function navigate(cdp, path = '/') {
  await cdp.send('Page.navigate', { url: base + path });
  await cdp.until(`document.readyState === 'complete' && !!document.querySelector('h1')`);
  await cdp.evaluate('document.fonts.ready.then(() => true)');
}

async function assertLayout(cdp, label) {
  const metrics = await cdp.evaluate(`({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth, headings: document.querySelectorAll('h1').length, brokenImages: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src) })`);
  assert.ok(metrics.scrollWidth <= metrics.width + 1, `${label}: horizontal overflow ${JSON.stringify(metrics)}`);
  assert.equal(metrics.headings, 1, label);
  assert.deepEqual(metrics.brokenImages, [], label);
}

async function scenario(name, options, run) {
  const cdp = await page(options);
  try {
    await run(cdp);
    assert.deepEqual(cdp.errors, [], `${name}: browser exceptions`);
    results.push({ name, status: 'pass' });
    console.log('PASS ' + name);
  } catch (error) {
    results.push({ name, status: 'fail', error: String(error) });
    console.error('FAIL ' + name + ': ' + error);
  } finally { await cdp.close(); }
}

await scenario('desktop scene, pointer input, pause/resume and context loss', {}, async cdp => {
  await navigate(cdp);
  await cdp.until(`document.querySelector('.form-overlay')?.dataset.ready === 'true'`);
  await assertLayout(cdp, 'desktop');
  assert.equal(await cdp.evaluate(`document.querySelectorAll('.form-canvas canvas').length`), 1);
  await cdp.screenshot('home-desktop');
  await delay(600);
  const beforePointer = await cdp.send('Page.captureScreenshot', { format: 'png' });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1100, y: 330 });
  await delay(400);
  const afterPointer = await cdp.send('Page.captureScreenshot', { format: 'png' });
  assert.notEqual(beforePointer.data, afterPointer.data, 'pointer input must change the rendered scene');
  await cdp.evaluate(`document.querySelector('.form-controls button').click()`);
  await cdp.until(`!document.querySelector('.form-canvas canvas') && document.querySelector('.form-controls button').textContent.includes('Resume')`);
  await cdp.evaluate(`document.querySelector('.form-controls button').click()`);
  await cdp.until(`document.querySelector('.form-overlay')?.dataset.ready === 'true'`);
  await cdp.evaluate(`document.querySelector('.form-canvas canvas').dispatchEvent(new Event('webglcontextlost', { cancelable: true }))`);
  await cdp.until(`!document.querySelector('.form-canvas canvas') && document.querySelector('.form-state')?.textContent.includes('Static')`);
  assert.equal(await cdp.evaluate(`getComputedStyle(document.querySelector('.form-poster')).visibility`), 'visible');
  await cdp.evaluate(`document.getElementById('selected-work').scrollIntoView()`);
  await cdp.screenshot('selected-work-desktop');
});

await scenario('mobile layouts and static default', { width: 390, height: 844, mobile: true }, async cdp => {
  await navigate(cdp);
  await cdp.until(`!!document.querySelector('.form-controls')`);
  assert.equal(await cdp.evaluate(`document.querySelectorAll('.form-canvas canvas').length`), 0);
  assert.equal(cdp.requests.some(url => /\/Scene\./.test(url)), false, 'mobile should not fetch the scene module');
  await assertLayout(cdp, 'mobile home');
  await cdp.screenshot('home-mobile');
  for (const path of ['/work/', '/about/', '/work/senior-care-essentials/', '/work/lead-automation/']) {
    await navigate(cdp, path);
    await assertLayout(cdp, path);
  }
  await cdp.screenshot('case-mobile');
});

await scenario('reduced motion and keyboard navigation', { reduced: true }, async cdp => {
  await navigate(cdp);
  await cdp.until(`document.querySelector('.form-state')?.textContent.includes('reduced motion')`);
  assert.equal(await cdp.evaluate(`document.querySelectorAll('.form-canvas canvas').length`), 0);
  assert.equal(cdp.requests.some(url => /\/Scene\./.test(url)), false);
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  assert.equal(await cdp.evaluate(`document.activeElement?.className`), 'skip-link');
  await assertLayout(cdp, 'reduced motion');
});

await scenario('small phone, tablet and small desktop layout boundaries', { reduced: true }, async cdp => {
  for (const width of [320, 700, 768, 1024]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    for (const route of ['/', '/work/', '/about/', '/work/romy/']) {
      await navigate(cdp, route);
      await assertLayout(cdp, `${width}px ${route}`);
      if (route === '/') {
        const fit = await cdp.evaluate(`(() => { const r = document.querySelector('.hero h1').getBoundingClientRect(); return document.querySelector('.hero h1').scrollWidth <= r.width + 1; })()`);
        // At tablet sizes the title deliberately uses the shared composition;
        // on narrow phones it must stay within its text column.
        if (width <= 700) assert.ok(fit, `${width}px hero title exceeds its column`);
      }
    }
  }
});

await scenario('WebGL unavailable retains content and artwork', { noGL: true }, async cdp => {
  await navigate(cdp);
  await cdp.until(`document.querySelector('.form-state')?.textContent === 'Static view'`);
  assert.equal(await cdp.evaluate(`getComputedStyle(document.querySelector('.form-poster')).visibility`), 'visible');
  assert.ok(await cdp.evaluate(`document.querySelector('a[href="/work/romy/"]')`));
});

await scenario('no JavaScript retains navigation, artwork and work', { js: false }, async cdp => {
  await navigate(cdp);
  await assertLayout(cdp, 'no JS');
  assert.equal(await cdp.evaluate(`document.querySelectorAll('.project-card').length`), 4);
  await navigate(cdp, '/work/romy/');
  assert.ok(await cdp.evaluate(`document.querySelector('.case-contribution').textContent.includes('Vimeo')`));
});

await writeFile(new URL('browser-results.json', output), JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'fail')) process.exitCode = 1;
