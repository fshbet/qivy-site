import { articleImage, articlePath, getPublishedArticles, readingTime, CATEGORY_META } from '../lib/content';

/** What the search page loads: enough to find a guide and draw its row. */
export async function GET() {
  const articles = await getPublishedArticles();
  return Response.json(
    articles.map((a) => ({
      t: a.data.title,
      s: a.data.summary,
      g: a.data.tags,
      h: [...(a.body ?? '').matchAll(/^#{2,3} +(.+)$/gm)].map((m) => m[1].replace(/[`*]/g, '')),
      u: articlePath(a),
      i: articleImage(a).thumb,
      c: a.data.category,
      l: CATEGORY_META[a.data.category].label,
      m: readingTime(a.body),
    })),
  );
}
