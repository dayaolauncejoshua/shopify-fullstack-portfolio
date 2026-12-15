// Optional source audit: node scripts/verify-sce-privacy.mjs <source directory>
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';
const input = process.argv[2];
if (!input) throw new Error('Pass the original source directory.');
const manifest = JSON.parse(await fs.readFile('public/projects/senior-care-essentials/sources.json', 'utf8'));
for (const source of manifest.sources) {
  const original = await fs.readFile(path.join(input, source.file));
  assert.equal(createHash('sha256').update(original).digest('hex'), source.sha256, 'original file unchanged');
  if (!source.redactions.length) continue;
  const raw = await sharp(original).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const clean = await sharp(`outputs/sce/redacted/${source.key}-redacted.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.deepEqual(clean.info, raw.info);
  for (let y = 0; y < raw.info.height; y++) for (let x = 0; x < raw.info.width; x++) {
    const redacted = source.redactions.some(mask => x >= mask.left && x < mask.left + mask.width && y >= mask.top && y < mask.top + mask.height);
    for (let c = 0; c < 3; c++) {
      const offset = (y * raw.info.width + x) * 3 + c;
      assert.equal(clean.data[offset], redacted ? [44, 47, 57][c] : raw.data[offset], 'erase every private pixel; preserve every other pixel');
    }
  }
}
console.log('PASS all six originals unchanged; all three redacted PNGs preserve every pixel outside the masks.');
