// Delivery crops of two supplied screenshots. Original files are read only.
// Run: node scripts/prepare-issue-media.mjs <source directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the directory containing the two supplied screenshots.');
const output = 'public/projects/issue-no';
await fs.mkdir(output, { recursive: true });
const files = {
  homepage: 'theissueno.com_ (1).png',
  cart: 'theissueno.com_cart_country=CA.png',
};
const sources = new Map(), sourceRecords = [];
for (const [key, file] of Object.entries(files)) {
  const pixels = await fs.readFile(path.join(directory, file)), metadata = await sharp(pixels).metadata();
  sources.set(key, pixels);
  sourceRecords.push({ key, file, sha256: createHash('sha256').update(pixels).digest('hex'), width: metadata.width, height: metadata.height });
}
const definitions = [
  ['cover', 'homepage', { left: 0, top: 4005, width: 800, height: 680 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1600, height: 1272 }],
  ['editorial', 'homepage', { left: 0, top: 1272, width: 1600, height: 1121 }],
  ['approach', 'homepage', { left: 0, top: 2393, width: 1600, height: 467 }],
  ['texture', 'homepage', { left: 0, top: 2860, width: 1600, height: 1145 }],
  ['purchase', 'homepage', { left: 0, top: 4005, width: 1600, height: 1134 }],
  ['field', 'homepage', { left: 0, top: 5139, width: 1600, height: 1096 }],
  ['faq', 'homepage', { left: 0, top: 6235, width: 1600, height: 1130 }],
  ['cart', 'cart', { left: 0, top: 0, width: 1600, height: 1207 }],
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
    variants.push({ src: `/projects/issue-no/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/issue-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Two supplied ISSUE NO. screenshots divided into homepage opening, editorial, approach, texture, purchase interface, field notes, details/FAQ and shopping bag with its complete captured guide panel. Repeated footers are omitted; larger links open each selected crop. Original imagery, text and colors are unchanged. Captured purchase/subscription UI does not establish tested subscription functionality.',
  sources: sourceRecords, assets: records,
}, null, 2) + '\n');
for (const source of sourceRecords) {
  if (createHash('sha256').update(await fs.readFile(path.join(directory, source.file))).digest('hex') !== source.sha256) throw new Error('Original changed.');
}
console.log(JSON.stringify({ sources: sourceRecords.length, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), totalBytes: records.reduce((n, asset) => n + asset.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0), originals: 'unchanged' }));
