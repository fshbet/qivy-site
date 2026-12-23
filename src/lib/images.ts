import library from '../data/images.json';

/**
 * The reviewed picture library. Every file in it is public domain, CC0 or
 * CC BY, was looked at by a person or Claude before it was added, and is
 * served from this site rather than hotlinked.
 *
 *   for    the article slug this picture was chosen for
 *   words  what it can stand in for when a new article has no picture yet
 */
export interface ArticleImage {
  src: string;
  thumb: string;
  alt: string;
  credit?: string;
  license?: string;
  licenseUrl?: string;
  page?: string;
}

type Entry = (typeof library)[number];

const toImage = (e: Entry): ArticleImage => ({
  src: `/images/${e.file}.jpg`,
  thumb: `/images/${e.file}-480.webp`,
  alt: e.alt,
  credit: e.credit,
  license: e.license,
  licenseUrl: e.licenseUrl,
  page: e.page,
});

/** Small stable hash, so one article keeps one picture between builds. */
const hash = (s: string) =>
  [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function chooseImage(slug: string, text: string): ArticleImage {
  const chosen = library.find((e) => e.for === slug);
  if (chosen) return toImage(chosen);

  const singular = (w: string) => w.replace(/s$/, '');
  const words = new Set(text.toLowerCase().match(/[a-z0-9]+/g)?.map(singular));
  const score = (e: Entry) => e.words.filter((w) => words.has(singular(w))).length;
  const best = Math.max(...library.map(score));
  const pool = library.filter((e) => score(e) === best);
  return toImage(pool[hash(slug) % pool.length]);
}
