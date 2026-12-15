// Focused crops of supplied screenshots; original Downloads files are read only.
// Run: node scripts/prepare-lexar-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the four supplied screenshots.');
const output = 'public/projects/lexar-peptides';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'lexarontario.com_.png',
  collection: 'lexarontario.com_collections_all-products.png',
  product: 'lexarontario.com_products_benzyl-alcohol-0-9.png',
  cart: 'lexarontario.com_products_aod-9604.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 840, top: 178, width: 550, height: 390 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1600, height: 890 }],
  ['product', 'product', { left: 0, top: 155, width: 1600, height: 1500 }],
  ['cart', 'cart', { left: 0, top: 500, width: 1600, height: 1220 }],
  ['collection', 'collection', { left: 0, top: 245, width: 1600, height: 1060 }],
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
    variants.push({ src: `/projects/lexar-peptides/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/lexar-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Four supplied Lexar Ontario screenshots presented in the Lexar Peptides portfolio case: homepage opening, product options, captured cart drawer and first complete collection row. Repeated footers, long reviews and secondary sections are excluded from delivery crops. Native storefront content and colors are unchanged. Product, laboratory, review and promotional statements are captured storefront content, not independent portfolio claims.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
