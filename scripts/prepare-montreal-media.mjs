// Focused crops of supplied screenshots; original Downloads files are read only.
// Run: node scripts/prepare-montreal-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the six supplied screenshots.');
const output = 'public/projects/montreal-peptides';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'montrealpeptides.com_.png',
  collection: 'montrealpeptides.com_collections_all-products.png',
  product: 'montrealpeptides.com_products_ghk-cu-100mg.png',
  cart: 'montrealpeptides.com_products_ghk-cu-100mg (1).png',
  calculator: 'montrealpeptides.com_pages_peptides-calculator.png',
  contact: 'montrealpeptides.com_pages_contact.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 0, top: 0, width: 1600, height: 941 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1600, height: 941 }],
  ['calculator', 'calculator', { left: 0, top: 230, width: 1600, height: 1092 }],
  ['contact', 'contact', { left: 0, top: 230, width: 1600, height: 1219 }],
  ['product', 'product', { left: 0, top: 230, width: 1600, height: 1502 }],
  ['cart', 'cart', { left: 0, top: 376, width: 1600, height: 1356 }],
  ['collection', 'collection', { left: 0, top: 230, width: 1600, height: 680 }],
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
    variants.push({ src: `/projects/montreal-peptides/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/montreal-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Six supplied Montreal Peptides screenshots cropped to the homepage opening, calculator, contact page, product selection, captured cart drawer and first complete collection row. Repeated navigation and footers are trimmed where practical. Original colors, text and image content are unchanged. Storefront product, laboratory and review statements remain captured content; they are not portfolio claims or independently verified results. The calculator is a screenshot, not an interactive portfolio tool.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
