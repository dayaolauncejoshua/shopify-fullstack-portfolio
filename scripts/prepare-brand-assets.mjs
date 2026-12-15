import fs from 'node:fs/promises';
import { brand } from '../src/data/brand.ts';
await fs.mkdir('public/brand', { recursive: true });
const paths = brand.paths.map((path, index) => `<path d="${path}" fill="${brand.fills[index]}" fill-rule="evenodd"/>`).join('');
for (const [name, color] of [['ljd-mark', '#101114'], ['ljd-mark-white', '#f0f1fa']]) {
  await fs.writeFile(`public/brand/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${brand.viewBox}" style="color:${color}" role="img" aria-label="LJ monogram">${paths}</svg>\n`);
}
await fs.writeFile('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${brand.viewBox}" style="color:#f0f1fa"><rect width="128" height="128" rx="22" fill="#101114"/>${paths}</svg>\n`);
console.log('Exported the shared LJ geometry as standalone light/dark SVGs and favicon.');
