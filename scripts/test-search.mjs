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
const index = prepare(real);
const first = (q) => search(index, q).hits[0]?.t ?? '';

for (const [q, want] of [
  ['rename files', /renam/i],
  ['renaming files', /renam/i],
  ['how to resize images', /resize images/i],
  ['resize pictures', /resize images/i],
  ['olama', /ollama/i],
  ['stack trace', /stack trace/i],
  ['excel', /spreadsheet/i],
  ['spredsheet', /spreadsheet/i],
  ['disk space full', /disk/i],
  ['n8n error', /./],
])
  assert.match(first(q), want, `"${q}" found "${first(q)}" first`);

const g = (t) => ({ t, s: '', g: [], h: [] });
const tiny = prepare([g('Merge PDF files'), g('Excellent coffee'), g('Clean a CSV')]);
assert.deepEqual(search(tiny, 'zzqx'), { hits: [], terms: ['zzqx'], loose: false });
assert.deepEqual(search(tiny, '   ').hits, []);
assert.deepEqual(search(tiny, '<img src=x>').hits, []);
assert.equal(search(tiny, 'excel').hits.length, 0, '"excel" must not match "excellent"');
assert.equal(search(tiny, 'merge banana').loose, true);
assert.equal(search(tiny, 'the pdf').hits[0].t, 'Merge PDF files');

console.log(`Search: all checks passed over ${real.length} guides.`);
