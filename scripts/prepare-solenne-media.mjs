// Responsive delivery copies only. Read supplied originals without changing them.
// Run: node scripts/prepare-solenne-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the four supplied screenshots.');
const output = 'public/projects/solenne-living';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'solennelivingapparel.com_.png',
  collection: 'solennelivingapparel.com_collections_sl-clothing-all_sort_by=manual.png',
  story: 'solennelivingapparel.com_pages_our-story.png',
  cart: 'solennelivingapparel.com_cart.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file));
  const metadata = await sharp(pixels).metadata();
  sources.set(key, { pixels, width: metadata.width, height: metadata.height });
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 700, top: 207, width: 1212, height: 630 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1975, height: 930 }],
  ...Object.keys(files).map(key => [key, key, { left: 0, top: 0, width: sources.get(key).width, height: sources.get(key).height }]),
];
const assets = {}, records = [];
for (const [key, source, crop] of definitions) {
  const widths = [480, 768, 1280, 1920].filter(width => width <= crop.width);
  if (crop.width < 1920 && !widths.includes(crop.width)) widths.push(crop.width);
  const variants = [];
  for (const width of widths) {
    const file = `${key}-${width}.webp`;
    const info = await sharp(sources.get(source).pixels).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 }).toFile(path.join(output, file));
    variants.push({ src: `/projects/solenne-living/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/solenne-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Four user-supplied Solenne Living storefront screenshots. Cover and lead are homepage crops; the gallery preserves all four full captures. No generated screenshot content. Prices reflect captured screens.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  const current = await fs.readFile(path.join(directory, source.file));
  if (createHash('sha256').update(current).digest('hex') !== source.sha256) throw new Error('Original source changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
