// Delivery crops of three supplied screenshots. Original files are read only.
// Run: node scripts/prepare-aven-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the three supplied screenshots.');
const output = 'public/projects/aven-and-co';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'avencostandard.com___cd=b5a600cbf5fb73b22488fd301d5928723a44c524204da45c89400c1e20839d9b&_uid=145362944374&pb=0.png',
  collection: 'avencostandard.com_collections_all.png',
  cart: 'avencostandard.com_cart.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 990, top: 175, width: 815, height: 680 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1975, height: 1235 }],
  ['collection', 'collection', { left: 0, top: 0, width: 1975, height: 1080 }],
  ['editorial', 'homepage', { left: 138, top: 2317, width: 1700, height: 1365 }],
  ['spotlight', 'homepage', { left: 50, top: 3763, width: 1875, height: 760 }],
  ['cart', 'cart', { left: 0, top: 160, width: 1975, height: 1048 }],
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
    variants.push({ src: `/projects/aven-and-co/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/aven-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Three supplied Aven & Co. screenshots cropped to homepage, collection, editorial, product spotlight and empty shopping bag with its complete open style-assistant panel. Repeated footer content is omitted where practical; larger links open the selected crop. Authored imagery and colors are unchanged.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
