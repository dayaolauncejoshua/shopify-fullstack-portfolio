// Explicit authoring utility: exports the actual procedural sculpture as a WebP.
// Requires preview :4321 and the isolated review browser :9241.
import { writeFile } from 'node:fs/promises';
const target = await (await fetch('http://127.0.0.1:9241/json/new?about:blank', { method: 'PUT' })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
let id = 0;
const pending = new Map();
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const handler = pending.get(message.id);
  pending.delete(message.id);
  if (handler) message.error ? handler.reject(new Error(JSON.stringify(message.error))) : handler.resolve(message.result);
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => { const key = ++id; pending.set(key, { resolve, reject }); socket.send(JSON.stringify({ id: key, method, params })); });
}
async function evaluate(expression) { return (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value; }
try {
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1100, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'http://127.0.0.1:4321/' });
  let ready = false;
  for (let n = 0; n < 100; n++) {
    if (await evaluate(`document.querySelector('.form-overlay')?.dataset.ready === 'true'`)) { ready = true; break; }
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  if (!ready) throw new Error('Live scene did not become ready');
  await new Promise(resolve => setTimeout(resolve, 500));
  const clip = await evaluate(`(() => { document.querySelector('.form-controls').style.visibility = 'hidden'; document.querySelectorAll('.scene-copy,.scene-caption').forEach(e=>e.style.visibility='hidden'); const r = document.querySelector('.form-stage').getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,scale:1}; })()`);
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92, clip });
  await writeFile(new URL('../public/working-form.jpg', import.meta.url), Buffer.from(data, 'base64'));
  console.log(`Exported actual Working Form poster (${Math.round(clip.width)}px square).`);
} finally { socket.close(); await fetch(`http://127.0.0.1:9241/json/close/${target.id}`); }
