// Focused crops of the supplied homepage; the original remains read only.
// Run: node scripts/prepare-bionova-media.mjs <supplied screenshot directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the supplied screenshot directory.');
const slug = 'bionova-florida', file = 'bionovaflorida.com_.png';
const output = `public/projects/${slug}`;
const pixels = await fs.readFile(path.join(directory, file));
const metadata = await sharp(pixels).metadata();
const hash = data => createHash('sha256').update(data).digest('hex');
const source = { key: 'homepage', file, sha256: hash(pixels), width: metadata.width, height: metadata.height };
await fs.mkdir(output, { recursive: true });
const definitions = [
  ['hero', { left: 0, top: 0, width: 1600, height: 854 }],
  ['bestsellers', { left: 0, top: 992, width: 1600, height: 800 }],
  ['catalog', { left: 0, top: 1970, width: 1600, height: 1220 }],
];
const assets = {}, records = [];
for (const [key, crop] of definitions) {
  const variants = [];
  for (const width of [480, 768, 1280, 1600]) {
    const name = `${key}-${width}.webp`;
    const info = await sharp(pixels).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 92, effort: 5 }).toFile(path.join(output, name));
    variants.push({ src: `/projects/${slug}/${name}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1);
  assets[key] = { src: variants.find(variant => variant.width === 1280).src, fullSrc: largest.src,
    srcSet: variants.map(variant => `${variant.src} ${variant.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source: 'homepage', crop, variants });
}
await fs.writeFile('src/data/bionova-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Selected homepage views from the supplied Bionova Florida screenshot. Desktop captures provide storefront context, not before-and-after evidence of iOS fixes. Storefront imagery, product statements and promotions are captured content, not portfolio authorship or independent claims.',
  sources: [source], assets: records,
}, null, 2) + '\n');
if (hash(await fs.readFile(path.join(directory, file))) !== source.sha256) throw new Error('Original changed.');
console.log(JSON.stringify({ sources: 1, assets: records.length, variants: records.reduce((n, asset) => n + asset.variants.length, 0), originals: 'unchanged' }));
