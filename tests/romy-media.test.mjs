import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { projects } from '../src/data/projects.ts';

test('ROMY crops cover all nine supplied sources, fit their originals and resolve responsive images', async () => {
  const manifest = JSON.parse(await fs.readFile('public/projects/romy/sources.json', 'utf8'));
  assert.equal(manifest.sources.length, 9);
  const sources = new Map(manifest.sources.map(source => [source.file, source]));
  const used = new Set();
  for (const asset of manifest.assets) {
    const original = sources.get(asset.source);
    used.add(asset.source);
    assert.ok(original && /^[a-f0-9]{64}$/.test(original.sha256));
    const crop = asset.crop;
    assert.ok(crop.left >= 0 && crop.top >= 0);
    assert.ok(crop.left + crop.width <= original.width && crop.top + crop.height <= original.height);
    for (const variant of asset.variants) {
      const image = await sharp('public' + variant.src).metadata();
      assert.equal(image.format, 'webp');
      assert.equal(image.width, variant.width);
      assert.equal(image.height, variant.height);
      assert.ok(image.width <= crop.width, 'screenshots must never upscale');
      assert.ok(Math.abs(image.height - image.width * crop.height / crop.width) <= 1, 'crop keeps its proportions');
    }
  }
  assert.equal(used.size, 9);
  const romy = projects.find(project => project.slug === 'romy');
  assert.equal(romy.media.length, 10);
  assert.ok(romy.preview?.srcSet);
  for (const media of romy.media) {
    assert.equal(media.type, 'image', 'film capture is a still screenshot');
    assert.ok(media.alt && media.caption && media.fullSrc && media.srcSet);
    await fs.access('public' + media.fullSrc);
  }
});
