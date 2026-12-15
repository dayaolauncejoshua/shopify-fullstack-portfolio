// Read-only inputs. Privacy masks are flattened before any crop or resize.
// Run: node scripts/prepare-sce-media.mjs <directory containing the six supplied PNGs>
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const input = process.argv[2];
if (!input) throw new Error('Pass the directory containing the supplied screenshots.');
const output = 'public/projects/senior-care-essentials';
const privateOutput = 'outputs/sce/redacted';
await fs.mkdir(output, { recursive: true });
await fs.mkdir(privateOutput, { recursive: true });
const rectangle = (left, top, width, height, reason) => ({ left, top, width, height, reason });
const sources = [
  { key: 'homepage', file: 'seniorcareessentials.com.au_.png', masks: [] },
  { key: 'product', file: 'seniorcareessentials.com.au_products_tagger-personal-alarm.png', masks: [] },
  { key: 'contact', file: 'seniorcareessentials.com.au_pages_contact.png', masks: [] },
  { key: 'subscriptions-admin', file: 'seniorcareessentials.com.au_ - contact or plan.png', masks: [
    rectangle(160, 57, 130, 20, 'staff identity'), rectangle(163, 499, 130, 20, 'staff identity'),
  ] },
  { key: 'checkout-annual', file: 'SCE checkout annual.png', masks: [
    rectangle(220, 307, 220, 35, 'account identity'), rectangle(275, 412, 260, 38, 'shipping identity and address'),
    rectangle(275, 503, 260, 39, 'shipping identity and address'), rectangle(229, 1028, 140, 20, 'cardholder identity'),
  ] },
  { key: 'checkout-monthly', file: 'SCE checkout monthly.png', masks: [
    rectangle(470, 305, 220, 36, 'account identity'), rectangle(526, 411, 260, 39, 'shipping identity and address'),
    rectangle(526, 503, 260, 39, 'shipping identity and address'), rectangle(480, 1027, 140, 20, 'cardholder identity'),
  ] },
];
const sanitized = new Map(), sourceRecords = [];
const hash = buffer => createHash('sha256').update(buffer).digest('hex');
for (const source of sources) {
  const original = await fs.readFile(path.join(input, source.file));
  const metadata = await sharp(original).metadata();
  const overlays = await Promise.all(source.masks.map(async mask => ({
    input: await sharp({ create: { width: mask.width, height: mask.height, channels: 3, background: '#2c2f39' } }).png().toBuffer(),
    left: mask.left, top: mask.top,
  })));
  // Erase private pixels completely. No CSS filters or reversible blur layers.
  const pixels = await sharp(original).composite(overlays).removeAlpha().png().toBuffer();
  sanitized.set(source.key, { pixels, width: metadata.width, height: metadata.height });
  if (source.masks.length) await fs.writeFile(path.join(privateOutput, `${source.key}-redacted.png`), pixels);
  if (hash(await fs.readFile(path.join(input, source.file))) !== hash(original)) throw new Error('Source changed during processing.');
  sourceRecords.push({ key: source.key, file: source.file, sha256: hash(original), width: metadata.width, height: metadata.height, redactions: source.masks });
}
const definitions = [
  ['cover', 'homepage', { left: 220, top: 0, width: 1535, height: 1280 }],
  ['hero', 'homepage', { left: 0, top: 0, width: 1975, height: 1220 }],
  ...sources.filter(source => source.key !== 'homepage').map(source => {
    const image = sanitized.get(source.key);
    return [source.key, source.key, { left: 0, top: 0, width: image.width, height: image.height }];
  }),
];
const assets = {}, records = [];
for (const [key, source, crop] of definitions) {
  const widths = [480, 768, 1280, 1920].filter(width => width <= crop.width);
  if (crop.width < 1920 && !widths.includes(crop.width)) widths.push(crop.width);
  const variants = [];
  for (const width of widths) {
    const file = `${key}-${width}.webp`;
    const info = await sharp(sanitized.get(source).pixels).extract(crop).resize({ width, withoutEnlargement: true })
      .webp({ quality: 88, effort: 5 }).toFile(path.join(output, file));
    variants.push({ src: `/projects/senior-care-essentials/${file}`, width: info.width, height: info.height, bytes: info.size });
  }
  const largest = variants.at(-1), fallback = variants.find(item => item.width === 1280) ?? largest;
  assets[key] = { src: fallback.src, fullSrc: largest.src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width: largest.width, height: largest.height };
  records.push({ asset: key, source, crop, variants });
}
await fs.writeFile('src/data/sce-media.json', JSON.stringify(assets, null, 2) + '\n');
await fs.writeFile(path.join(output, 'sources.json'), JSON.stringify({
  description: 'User-supplied storefront captures. Identity/address regions are permanently erased before generating every image variant. Homepage blank trailing space is cropped. Amounts reflect supplied captures, not a current pricing claim.',
  redactionColor: '#2c2f39', sources: sourceRecords, assets: records,
}, null, 2) + '\n');
console.log(JSON.stringify({ sources: sources.length, assets: records.length, variants: records.reduce((n, item) => n + item.variants.length, 0), bytes: records.reduce((n, item) => n + item.variants.reduce((sum, variant) => sum + variant.bytes, 0), 0) }));
