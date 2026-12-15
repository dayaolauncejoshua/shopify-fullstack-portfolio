import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { projects } from '../src/data/projects.ts';

const root = path.resolve('dist');
async function htmlFiles(dir) {
  const files = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) files.push(...await htmlFiles(full));
    else if (item.name.endsWith('.html')) files.push(full);
  }
  return files;
}

test('all project and primary routes contain semantic content and resolve internal links/assets', async () => {
  const files = await htmlFiles(root);
  assert.equal(files.length, projects.length + 4);
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length, 'project slugs must be unique');
  for (const file of files) {
    const html = await readFile(file, 'utf8');
    assert.match(html, /<html lang="en"/);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, file);
    assert.match(html, /id="main"/);
    assert.match(html, /aria-label="Main navigation"/);
    assert.match(html, /name="description"/);
    for (const [, raw] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      const target = path.join(root, decodeURIComponent(raw));
      const info = await stat(target).catch(() => null);
      assert.ok(info, `${file}: unresolved ${raw}`);
      if (info.isDirectory()) await stat(path.join(target, 'index.html'));
    }
  }
});

test('private apps have no fabricated public launch links', async () => {
  for (const slug of ['lead-automation', 'ai-media']) {
    const html = await readFile(path.join(root, 'work', slug, 'index.html'), 'utf8');
    assert.match(html, /No public application link is available/);
    assert.doesNotMatch(html, /Visit website/);
  }
});

test('contribution boundaries and placeholder disclosures survive rendering', async () => {
  for (const slug of ['montreal-peptides', 'lexar-peptides']) {
    const html = await readFile(path.join(root, 'work', slug, 'index.html'), 'utf8');
    assert.match(html, /Existing storefront/);
    assert.doesNotMatch(html, /Complete Shopify storefront/);
  }
  const issue = await readFile(path.join(root, 'work/issue-no/index.html'), 'utf8');
  assert.match(issue, /subscription-inspired/);
  for (const item of await readdir(path.join(root, 'work'), { withFileTypes: true })) {
    if (!item.isDirectory()) continue;
    const html = await readFile(path.join(root, 'work', item.name, 'index.html'), 'utf8');
    const project = projects.find(project => project.slug === item.name);
    if (project?.media.length) {
      assert.match(html, /Project screenshots/);
      assert.doesNotMatch(html, /Typographic project study|imagery pending/i);
      assert.doesNotMatch(html, /Screenshots supplied by Launce|Brand imagery and photography/);
      if (project.attribution) {
        if (project.showAttribution === false) {
          assert.ok(!html.includes(project.attribution), 'temporarily hidden attribution stays out of rendered HTML');
          assert.doesNotMatch(html, /<dt>Collaboration<\/dt>/);
        } else assert.ok(html.includes(project.attribution), 'preserve visible documented attribution');
      }
    } else assert.match(html, /Typographic project study/);
  }
});

test('public resume is byte-identical to the supplied source', async () => {
  const hash = (data) => createHash('sha256').update(data).digest('hex');
  // Recorded from the supplied original, which stays outside this repository.
  assert.equal(hash(await readFile('public/resume.pdf')), '1585f12b36047d5c018e24fd488727cd6566c675fa038c33ebcff698a25ab6af');
});
