import { mkdir, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
const output = new URL('../public/icons/stack/', import.meta.url);
await mkdir(output, { recursive: true });
await mkdir(new URL('../public/licenses/', import.meta.url), { recursive: true });
async function archive(name, version) {
  const metadata = await (await fetch(`https://registry.npmjs.org/${name}/${version}`)).json();
  const response = await fetch(metadata.dist.tarball);
  if (!response.ok) throw new Error(`Download failed: ${name}`);
  const tar = gunzipSync(Buffer.from(await response.arrayBuffer()));
  const entries = new Map();
  for (let offset = 0; offset + 512 < tar.length;) {
    const name = tar.subarray(offset, offset + 100).toString().replace(/\0.*$/s, '');
    const size = parseInt(tar.subarray(offset + 124, offset + 136).toString().replace(/\0.*$/s, '').trim(), 8) || 0;
    entries.set(name, tar.subarray(offset + 512, offset + 512 + size).toString());
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  return { metadata, entries };
}
const simple = await archive('simple-icons', '16.40.0');
const lobe = await archive('@lobehub/icons-static-svg', '1.107.0');
const slugs = ['shopify','html5','css','javascript','typescript','react','nodedotjs','postgresql','tailwindcss'];
const metadata = JSON.parse(simple.entries.get('package/data/simple-icons.json'));
const records = [];
for (const slug of slugs) {
  const svg = simple.entries.get(`package/icons/${slug}.svg`);
  if (!svg?.includes('<svg')) throw new Error(`Missing SVG: ${slug}`);
  await writeFile(new URL(`${slug}.svg`, output), svg);
  const icon = metadata.find(icon => icon.slug === slug || icon.title.toLowerCase().replace(/[^a-z0-9]/g, '') === slug.replace('dot',''));
  records.push({ slug, library:'Simple Icons', version:'16.40.0', ...icon });
}
for (const slug of ['claudecode','codex','openai']) {
  const svg = lobe.entries.get(`package/icons/${slug}.svg`);
  if (!svg?.includes('<svg')) throw new Error(`Missing SVG: ${slug}`);
  await writeFile(new URL(`${slug}.svg`, output), svg);
  records.push({ slug, library:'Lobe Icons', version:'1.107.0', source:'https://github.com/lobehub/lobe-icons', license:'MIT' });
}
await writeFile(new URL('sources.json', output), JSON.stringify(records, null, 2));
await writeFile(new URL('../public/licenses/simple-icons.txt', import.meta.url), simple.entries.get('package/LICENSE.md'));
const license = await fetch('https://raw.githubusercontent.com/lobehub/lobe-icons/master/LICENSE');
if (!license.ok) throw new Error('Lobe license unavailable');
await writeFile(new URL('../public/licenses/lobe-icons.txt', import.meta.url), await license.text());
console.log(`Vendored ${records.length} SVG icons. No runtime dependency installed.`);
