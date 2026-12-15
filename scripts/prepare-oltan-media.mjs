// Delivery crops of six supplied screenshots. Original files are read only.
// Run: node scripts/prepare-oltan-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the six supplied screenshots.');
const output = 'public/projects/oltan';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'shopoltan.com_.png', collection: 'shopoltan.com_collections_oltan-streetwear.png',
  product: 'shopoltan.com_products_oltan-sw-field-tee.png', about: 'shopoltan.com_pages_oltan-streetwear.png',
  cart: 'shopoltan.com_cart.png', contact: 'shopoltan.com_pages_contact.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 180, top: 215, width: 1034, height: 580 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1975, height: 1010 }],
  ['collection', 'collection', { left: 0, top: 0, width: 1975, height: 1030 }],
  ['product', 'product', { left: 148, top: 171, width: 1680, height: 850 }],
  ['cart', 'cart', { left: 148, top: 171, width: 1680, height: 545 }],
  ['about', 'about', { left: 148, top: 171, width: 1680, height: 500 }],
  ['contact', 'contact', { left: 148, top: 171, width: 1827, height: 970 }],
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
    variants.push({ src: `/projects/oltan/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/oltan-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Six supplied Oltan screenshots cropped to homepage, collection, product, cart, About and contact/guide views. Repeated footer and extra capture whitespace omitted where practical. Source screenshots are not reconstructed or recolored. Larger links open the chosen crop.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
