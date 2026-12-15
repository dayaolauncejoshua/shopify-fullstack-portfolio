// Delivery crops of five supplied screenshots. Original files are read only.
// Run: node scripts/prepare-kervo-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the five supplied screenshots.');
const output = 'public/projects/kervo-collective';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'kervocollective.com_.png', collection: 'kervocollective.com_collections_all_sort_by=featured (1).png',
  running: 'kervocollective.com_collections_all_sort_by=featured.png', cart: 'kervocollective.com_cart.png',
  contact: 'kervocollective.com_pages_contact.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 1050, top: 124, width: 925, height: 850 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1975, height: 1025 }],
  ['collection', 'collection', { left: 0, top: 0, width: 1975, height: 1020 }],
  ['running', 'running', { left: 288, top: 1040, width: 1400, height: 500 }],
  ['cart', 'cart', { left: 258, top: 155, width: 1460, height: 620 }],
  ['contact', 'contact', { left: 0, top: 0, width: 1975, height: 1140 }],
];
const assets = {}, records = [];
for (const [key, source, crop] of definitions) {
  const widths = [480, 768, 1280, 1920].filter(width => width <= crop.width);
  if (crop.width < 1920 && !widths.includes(crop.width)) widths.push(crop.width);
  const variants = [];
  for (const width of widths) {
    const file = `${key}-${width}.webp`;
    const info = await sharp(sources.get(source)).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 }).toFile(path.join(output, file));
    variants.push({ src: `/projects/kervo-collective/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/kervo-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Five supplied Kervo screenshots cropped to homepage, collection, running apparel, cart and support/guide views. Repeated footer and extra capture whitespace omitted where practical. Source screenshots are not reconstructed or recolored. Larger links open the chosen crop.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
