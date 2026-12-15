// Full-width homepage openings for cards. Source screenshots remain read only.
// Run: node scripts/prepare-homepage-thumbnails.mjs <supplied screenshot directory>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the supplied screenshot directory.');
const slugs = ['romy', 'senior-care-essentials', 'solenne-living', 'veldan', 'oltan', 'kervo-collective', 'merrow-supply', 'maison-vera', 'aven-and-co', 'issue-no', 'montreal-peptides', 'lexar-peptides', 'bionova-florida'];
const assets = {}, records = [];
for (const slug of slugs) {
  const manifest = JSON.parse(await fs.readFile(`public/projects/${slug}/sources.json`, 'utf8'));
  const lead = manifest.assets.find(asset => asset.asset === (slug === 'veldan' ? 'red' : 'hero'));
  const source = slug === 'romy'
    ? manifest.sources.find(source => source.file === 'ROMY Homepage.png')
    : manifest.sources.find(source => source.key === lead.source || source.file === lead.source);
  // A shared 16:10 viewport keeps every card consistent without zooming into
  // narrower artwork. Read the full-width opening directly from the original.
  const crop = { left: 0, top: 0, width: source.width, height: Math.round(source.width * 10 / 16) };
  if (crop.height > source.height) throw new Error(`Source is too short for the homepage viewport: ${source.file}`);
  const pixels = await fs.readFile(path.join(directory, source.file));
  const hash = data => createHash('sha256').update(data).digest('hex');
  if (hash(pixels) !== source.sha256) throw new Error(`Supplied source changed: ${source.file}`);
  const widths = [...new Set([480, 768, 1280, 1920, crop.width].filter(width => width <= crop.width))].sort((a, b) => a - b);
  const variants = [];
  for (const width of widths) {
    const name = `homepage-thumbnail-${width}.webp`;
    const info = await sharp(pixels).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 92, effort: 5 }).toFile(`public/projects/${slug}/${name}`);
    variants.push({ src: `/projects/${slug}/${name}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1);
  assets[slug] = { src: variants.find(variant => variant.width === 1280).src, fullSrc: largest.src,
    srcSet: variants.map(variant => `${variant.src} ${variant.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ slug, source: source.file, sha256: source.sha256, crop, variants });
  if (hash(await fs.readFile(path.join(directory, source.file))) !== source.sha256) throw new Error('Original changed.');
}
await fs.writeFile('src/data/homepage-thumbnails.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile('public/projects/homepage-thumbnails.sources.json', JSON.stringify({ description: 'Consistent 16:10 full-width homepage viewports for edge-to-edge project-card previews. No reconstructed pixels or source upscaling.', assets: records }, null, 2) + '\n');
console.log(`Prepared ${records.length} homepage thumbnails; originals unchanged.`);
