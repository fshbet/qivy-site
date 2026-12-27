import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, CATEGORY_META, type Category } from '../content.config';
import { chooseImage, type ArticleImage } from './images';

export type Article = CollectionEntry<'articles'>;
export { CATEGORIES, CATEGORY_META };
export type { Category };

/**
 * Every article that should be publicly visible, newest first.
 *
 * Two exclusions, both deliberate:
 *   - `draft: true`      — work in progress.
 *   - future publishDate — this is how scheduling works. The daily pipeline
 *     can merge a post-dated article and it simply does not appear until a
 *     build runs on or after that date. No scheduler, no cron, no database.
 */
export async function getPublishedArticles(): Promise<Article[]> {
  const now = Date.now();
  const all = await getCollection('articles', ({ data }) => !data.draft);

  return all
    .filter((a) => a.data.publishDate.getTime() <= now)
    .sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

/** Published articles in one category, newest first. */
export async function getArticlesByCategory(
  category: Category,
): Promise<Article[]> {
  const all = await getPublishedArticles();
  return all.filter((a) => a.data.category === category);
}

/**
 * The homepage feed.
 *
 * Maker is excluded: it is the archive, and CONTENT_STRATEGY.md §3 puts it at
 * 0% homepage emphasis. It stays reachable from the footer and its own hub.
 */
export async function getFeedArticles(limit?: number): Promise<Article[]> {
  const all = await getPublishedArticles();
  const feed = all.filter((a) => a.data.category !== 'maker');
  return typeof limit === 'number' ? feed.slice(0, limit) : feed;
}

/**
 * Related articles: same category first, then anything sharing a tag.
 * Build-time computation over a small set — no recommendation engine.
 */
export async function getRelated(
  current: Article,
  limit = 3,
): Promise<Article[]> {
  const all = await getPublishedArticles();
  const others = all.filter((a) => a.id !== current.id);
  const tags = new Set(current.data.tags);

  const scored = others.map((a) => {
    const shared = a.data.tags.filter((t) => tags.has(t)).length;
    const sameCategory = a.data.category === current.data.category ? 2 : 0;
    return { article: a, score: shared + sameCategory };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.article.data.publishDate.getTime() -
          a.article.data.publishDate.getTime(),
    )
    .slice(0, limit)
    .map((s) => s.article);
}

const TOPIC_NAMES: Record<string, string> = {
  n8n: 'n8n',
  csv: 'CSV',
  pdf: 'PDF',
  api: 'API',
  llm: 'Language models',
  sqlite: 'SQLite',
  '3d-printing': '3D printing',
};

/**
 * Tags worth offering as a button: used by at least `min` of these articles.
 * Most tags are used once, and a button that finds one guide is noise.
 */
export function topicsOf(articles: Article[], min: number) {
  const counts = new Map<string, number>();
  for (const a of articles)
    for (const t of a.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts]
    .filter(([tag, n]) => n >= min && !(tag in CATEGORY_META))
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({
      tag,
      count,
      label: TOPIC_NAMES[tag] ?? (tag[0].toUpperCase() + tag.slice(1)).replace(/-/g, ' '),
    }));
}

/**
 * The picture for an article. There is always one: frontmatter wins if it is
 * set, otherwise src/data/images.json supplies it. Doing this at build time
 * means neither the daily pipeline nor the dashboard can forget it.
 */
export function articleImage(article: Article): ArticleImage {
  const { image, imageAlt, title, tags } = article.data;
  if (image) return { src: image, thumb: image, alt: imageAlt ?? '' };
  return chooseImage(article.id, [title, ...tags].join(' '));
}

/** Reading time in whole minutes, floored at 1. ~220 wpm. */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

/** Word count, used to decide whether an article gets a table of contents. */
export function wordCount(body: string | undefined): number {
  return body ? body.trim().split(/\s+/).length : 0;
}

/** e.g. "7 November 2026" — unambiguous, no US/UK date confusion. */
export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** ISO date for <time datetime> and structured data. */
export function isoDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

/**
 * Canonical path for an article. The single place URLs are constructed, so
 * sitemap, RSS, structured data, cards and links can never disagree.
 */
export function articlePath(article: Article): string {
  const { category, subcategory } = article.data;
  return subcategory
    ? `/${category}/${subcategory}/${article.id}/`
    : `/${category}/${article.id}/`;
}
