// Deterministic crops of the nine screenshots supplied by the user.
// Run: node scripts/prepare-romy-media.mjs <directory containing those PNGs>
// Originals are read only. No generated/reconstructed screenshot content.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const sourceDirectory = process.argv[2];
if (!sourceDirectory) throw new Error('Pass the directory containing the supplied ROMY screenshots.');
const output = 'public/projects/romy';
await fs.mkdir(output, { recursive: true });
const definitions = [
  ['cover', 'romythebrand.com_pages_ardent (1).png', { left: 0, top: 0, width: 1957, height: 1640 }],
  ['hero', 'romythebrand.com_pages_ardent (1).png', { left: 0, top: 0, width: 1957, height: 820 }],
  ['forever-campaign', 'romythebrand.com_pages_campaign-forever.png', { left: 0, top: 0, width: 1975, height: 1640 }],
  ['campaigns', 'romythebrand.com_pages_campaigns-films.png', { left: 0, top: 0, width: 1957, height: 1015 }],
  ['stories', 'romythebrand.com_pages_ardent_view=stories-archive.png', { left: 0, top: 0, width: 1957, height: 1015 }],
  ['founder-notes', 'romythebrand.com_blogs_founder-notes.png', { left: 0, top: 0, width: 1957, height: 1650 }],
  ['mega-menu', 'ROMY - Mega Menu.png', { left: 0, top: 0, width: 1957, height: 670 }],
  ['film', 'romythebrand.com_pages_forever-film.png', { left: 0, top: 0, width: 1957, height: 1090 }],
  ['homepage', 'ROMY Homepage.png', { left: 0, top: 0, width: 1957, height: 2120 }],
  ['location', 'ROMY - Location based.png', { left: 650, top: 145, width: 660, height: 920 }],
];
const assets = {}, sources = new Map(), records = [];
for (const [name, file, crop] of definitions) {
  const source = path.join(sourceDirectory, file);
  if (!sources.has(file)) {
    const original = await fs.readFile(source), metadata = await sharp(original).metadata();
    sources.set(file, { file, sha256: createHash('sha256').update(original).digest('hex'), width: metadata.width, height: metadata.height });
  }
  const widths = [480, 768, 1280, 1920].filter(width => width <= crop.width);
  if (crop.width < 1920 && !widths.includes(crop.width)) widths.push(crop.width);
  const variants = [];
  for (const width of widths) {
    const filename = `${name}-${width}.webp`;
    const info = await sharp(source).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 }).toFile(path.join(output, filename));
    variants.push({ src: `/projects/romy/${filename}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[name] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: name, source: file, crop, variants });
}
await fs.writeFile('src/data/romy-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'Crops of user-supplied ROMY website screenshots. Brand imagery/photography shown as existing website content; not claimed as portfolio-author creative work.',
  sources: [...sources.values()], assets: records,
}, null, 2) + '\n');
console.log(JSON.stringify({ sources: sources.size, assets: records.length, variants: records.reduce((sum, item) => sum + item.variants.length, 0), totalBytes: records.reduce((sum, item) => sum + item.variants.reduce((bytes, variant) => bytes + variant.bytes, 0), 0) }));
