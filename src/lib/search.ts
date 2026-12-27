/**
 * Site search. Runs in the browser over /search.json — no service, no
 * dependency. scripts/test-search.mjs holds the queries it must get right.
 *
 * ponytail: scans every guide on each keystroke. That takes a few ms for a
 * few hundred; if /search.json passes ~500 KB, move to a prebuilt index such
 * as Pagefind.
 */
export interface Guide {
  /** Title, summary, tags and section headings. */
  t: string;
  s: string;
  g: string[];
  h: string[];
}

type Word = [word: string, stem: string];
export type Index<T extends Guide> = { guide: T; fields: [Word[], number][] }[];

const STOP = new Set(
  'a an and are as at be by can do does for from get how i in is it make my of on or that the this to use vs want what when which why with you your'.split(' '),
);

/** What people type -> the word the guides use. */
const SAME: Record<string, string> = {
  excel: 'spreadsheet',
  photo: 'image',
  picture: 'image',
  pic: 'image',
  storage: 'disk',
  erase: 'delete',
  remove: 'delete',
  chatgpt: 'model',
};

const words = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9.+#]+/g, ' ')
    .split(' ')
    .map((w) => w.replace(/^\.+|\.+$/g, ''))
    .filter(Boolean);

/** Crude on purpose: enough to make rename / renaming / renamed meet. */
export const stem = (w: string) =>
  w.length > 4
    ? w.replace(/(ies|ing|ed|es|s|e|y)$/, '')
    : w.length > 3
      ? w.replace(/s$/, '')
      : w;

/** One letter added, dropped, changed or swapped. */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i);
  const y = b.slice(i);
  return (
    x.slice(1) === y.slice(1) ||
    x === y.slice(1) ||
    x.slice(1) === y ||
    (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
  );
}

export function prepare<T extends Guide>(guides: T[]): Index<T> {
  const list = (s: string): Word[] => words(s).map((w) => [w, stem(w)]);
  return guides.map((guide) => ({
    guide,
    fields: [
      [list(guide.t), 10],
      [list(guide.g.join(' ')), 6],
      [list(guide.s), 4],
      [list(guide.h.join(' ')), 3],
    ],
  }));
}

export interface Result<T> {
  hits: T[];
  /** The words that were searched for, for highlighting. */
  terms: string[];
  /** True when no guide has every word and these are only the closest. */
  loose: boolean;
}

/** Guides must arrive newest first; that order breaks ties. */
export function search<T extends Guide>(index: Index<T>, query: string): Result<T> {
  const all = words(query);
  let terms = all.filter((w) => !STOP.has(w));
  if (!terms.length) terms = all;
  if (!terms.length) return { hits: [], terms, loose: false };

  const run = (fuzzy: boolean) => {
    const match = (term: string, st: string, w: string, sw: string) =>
      term === w
        ? 1
        : st === sw
          ? 0.9
          : term.length > 1 && w.startsWith(term) && w.length - term.length < 4
            ? 0.6
            : fuzzy && term.length > 3 && near(term, w)
              ? 0.4
              : 0;
    const best = (fields: [Word[], number][], term: string) => {
      const st = stem(term);
      let top = 0;
      for (const [list, weight] of fields)
        for (const [w, sw] of list) top = Math.max(top, weight * match(term, st, w, sw));
      return top;
    };
    return index
      .map(({ guide, fields }) => {
        let score = 0;
        let found = 0;
        for (const term of terms) {
          const alt = SAME[term] ?? SAME[term.replace(/s$/, '')];
          const s = best(fields, term) || (alt ? best(fields, alt) * 0.5 : 0);
          if (s) found++;
          score += s;
        }
        return { guide, score, found };
      })
      .filter((r) => r.found)
      .sort((a, b) => b.found - a.found || b.score - a.score);
  };

  let results = run(false);
  if (!results.length || results[0].found < terms.length) {
    const fuzzy = run(true);
    if (fuzzy.length && (!results.length || fuzzy[0].found > results[0].found)) results = fuzzy;
  }

  const full = results.filter((r) => r.found === terms.length);
  return full.length
    ? { hits: full.map((r) => r.guide), terms, loose: false }
    : { hits: results.slice(0, 8).map((r) => r.guide), terms, loose: results.length > 0 };
}
