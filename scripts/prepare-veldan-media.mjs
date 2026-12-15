// Curated crops of the six user-supplied screenshots; source files are read only.
// Run: node scripts/prepare-veldan-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the six supplied screenshots.');
const output = 'public/projects/veldan';
await fs.mkdir(output, { recursive: true });
const files = {
  red: 'shopveldan.com_ RED.png', white: 'shopveldan.com_ WHITE.png', black: 'shopveldan.com_ BLACK.png',
  collection: 'shopveldan.com_collections_all.png', about: 'shopveldan.com_pages_about.png',
  contact: 'shopveldan.com_pages_contact + chat support.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'red', { left: 0, top: 1534, width: 1975, height: 1600 }],
  ...['red', 'white', 'black'].map(key => [key, key, { left: 0, top: 0, width: 1975, height: 1530 }]),
  ['collection', 'collection', { left: 0, top: 0, width: 1975, height: 1435 }],
  ['about', 'about', { left: 0, top: 0, width: 1975, height: 977 }],
  ['contact', 'contact', { left: 0, top: 0, width: 1975, height: 1205 }],
];
const assets = {}, records = [];
for (const [key, source, crop] of definitions) {
  const variants = [];
  for (const width of [480, 768, 1280, 1920]) {
    const file = `${key}-${width}.webp`;
    const info = await sharp(sources.get(source)).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 }).toFile(path.join(output, file));
    variants.push({ src: `/projects/veldan/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280);
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/veldan-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Six supplied Veldan screenshots, cropped to homepage color variants, an editorial card preview, collection controls and first product row, About content, and contact/chat view. Repeated footer and uncaptured/lazy media areas excluded. No reconstructed screenshot pixels. Larger links open the selected crop.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
