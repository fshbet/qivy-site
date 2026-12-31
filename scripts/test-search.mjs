#!/usr/bin/env node
/**
 * Queries the site search must get right. Run: npm test
 * Uses the published guides, so it needs Node 22.18+ (runs .ts directly).
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { prepare, search } from '../src/lib/search.ts';

const dir = 'src/content/articles/';
const real = readdirSync(dir).map((f) => {
  const s = readFileSync(dir + f, 'utf8').replace(/\r/g, '');
  const field = (k) => s.match(new RegExp(`^${k}: *(.+)$`, 'm'))?.[1].replace(/^['"]|['"]$/g, '') ?? '';
  return { t: field('title'), s: field('summary'), g: [...(s.match(/^tags:\n((?: +- .*\n)+)/m)?.[1] ?? '').matchAll(/- *['"]?([^'"\n]+)/g)].map((m) => m[1]), h: [] };
});
// Whatever is published, every guide must be findable by its own title. This is
// the only check on the live list: a new article can change which guide comes
// FIRST for a word, and that is not a fault. On 30 December a guide with
// "Excel" in its title did exactly that and stopped a deploy.
const index = prepare(real);
const lost = real.filter((r) => !search(index, r.t).hits.includes(r)).map((r) => r.t);
assert.deepEqual(lost, [], 'guides that their own title does not find');

// Ranking, spelling and synonyms, over a list that never changes.
const g = (t, s = '', tags = []) => ({ t, s, g: tags, h: [] });
const fixed = prepare([
  g('Rename hundreds of files at once'),
  g('Resize images in bulk'),
  g('Run an AI model locally with Ollama'),
  g('Read a stack trace without panic', 'Find the line that broke.', ['python']),
  g('Clean a messy spreadsheet', 'Fix dates and blanks in a sheet.'),
  g('Find what filled your disk', 'Free up space.', ['windows']),
  g('Catch an error in an n8n workflow'),
]);
const first = (q) => search(fixed, q).hits[0]?.t ?? '';

for (const [q, want] of [
  ['rename files', /^Rename/],
  ['renaming files', /^Rename/],
  ['how to resize images', /^Resize/],
  ['resize pictures', /^Resize/],
  ['olama', /Ollama/],
  ['stack trace', /stack trace/],
  ['excel', /spreadsheet/],
  ['spredsheet', /spreadsheet/],
  ['disk space full', /disk/],
  ['n8n error', /n8n/],
])
  assert.match(first(q), want, `"${q}" found "${first(q)}" first`);

const tiny = prepare([g('Merge PDF files'), g('Excellent coffee'), g('Clean a CSV')]);
assert.deepEqual(search(tiny, 'zzqx'), { hits: [], terms: ['zzqx'], loose: false });
assert.deepEqual(search(tiny, '   ').hits, []);
assert.deepEqual(search(tiny, '<img src=x>').hits, []);
assert.equal(search(tiny, 'excel').hits.length, 0, '"excel" must not match "excellent"');
assert.equal(search(tiny, 'merge banana').loose, true);
assert.equal(search(tiny, 'the pdf').hits[0].t, 'Merge PDF files');

console.log(`Search: all checks passed over ${real.length} guides.`);
