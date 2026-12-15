import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { projects } from '../src/data/projects.ts';

test('SCE serves all six supplied captures with flattened privacy masks in every linked resolution', async () => {
  const directory = 'public/projects/senior-care-essentials';
  const manifest = JSON.parse(await fs.readFile(`${directory}/sources.json`, 'utf8'));
  assert.equal(manifest.sources.length, 6);
  assert.equal(manifest.assets.length, 7);
  assert.equal(manifest.sources.reduce((sum, source) => sum + source.redactions.length, 0), 10);
  const files = await fs.readdir(directory);
  assert.ok(files.every(file => file.endsWith('.webp') || file === 'sources.json'), 'no original PNG or other private source is shipped');
  for (const asset of manifest.assets) {
    const source = manifest.sources.find(source => source.key === asset.source);
    assert.ok(source && /^[a-f0-9]{64}$/.test(source.sha256));
    assert.ok(asset.crop.left + asset.crop.width <= source.width);
    assert.ok(asset.crop.top + asset.crop.height <= source.height);
    for (const variant of asset.variants) {
      const image = sharp('public' + variant.src);
      const metadata = await image.metadata();
      assert.equal(metadata.width, variant.width);
      assert.equal(metadata.height, variant.height);
      assert.ok(!metadata.exif && !metadata.xmp, 'strip input metadata');
      for (const mask of source.redactions) {
        const scale = variant.width / asset.crop.width;
        const left = Math.ceil((mask.left - asset.crop.left + 6) * scale);
        const top = Math.ceil((mask.top - asset.crop.top + 6) * scale);
        const width = Math.max(1, Math.floor((mask.width - 12) * scale));
        const height = Math.max(1, Math.floor((mask.height - 12) * scale));
        const { data, info } = await image.clone().extract({ left, top, width, height }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
        for (let i = 0; i < data.length; i++) assert.ok(Math.abs(data[i] - [44, 47, 57][i % info.channels]) <= 12, `${asset.asset} ${variant.width}: private region must remain opaque and uniform`);
      }
    }
  }
  const project = projects.find(project => project.slug === 'senior-care-essentials');
  assert.equal(project.media.length, 6);
  assert.match(project.mediaIntro, /permanently redacted/);
  for (const media of [project.preview, ...project.media]) {
    assert.ok(media.alt && media.fullSrc && media.srcSet);
    await fs.access('public' + media.fullSrc);
  }
});
