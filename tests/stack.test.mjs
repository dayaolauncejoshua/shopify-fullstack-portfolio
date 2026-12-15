import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stack } from '../src/data/stack.ts';

test('every displayed stack mark has a local SVG and recorded source', async () => {
  const sources = JSON.parse(await readFile('public/icons/stack/sources.json', 'utf8'));
  assert.equal(stack.length, 12);
  for (const item of stack) {
    const svg = await readFile(`public/icons/stack/${item.slug}.svg`, 'utf8');
    assert.match(svg, /<svg/);
    assert.doesNotMatch(svg, /<script|<foreignObject|\bonload=/i);
    assert.ok(sources.find(source => source.slug === item.slug)?.source, item.slug);
  }
});

test('hero retains stack names outside the decorative canvas', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  for (const item of stack) assert.ok(html.includes(item.name), item.name);
});
