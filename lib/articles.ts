import type { Article } from "./data";
import { articleBodies } from "./article-bodies";
import { articles } from "./data";

export type ArticleDetail = Article & {
  body: NonNullable<(typeof articleBodies)[string]>;
};

export function getArticleSlugs(): string[] {
  return articles.map((a) => a.slug);
}

export function getArticleBySlug(slug: string): ArticleDetail | undefined {
  const article = articles.find((a) => a.slug === slug);
  const body = articleBodies[slug];
  if (!article || !body) return undefined;
  return { ...article, body };
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const others = articles.filter((a) => a.slug !== article.slug);

  const scored = others.map((a) => {
    let score = 0;
    if (a.carModelSlug === article.carModelSlug) score += 3;
    if (a.categorySlug === article.categorySlug) score += 2;
    if (a.manufacturerSlug === article.manufacturerSlug) score += 1;
    return { article: a, score };
  });

  return scored
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        new Date(b.article.publishedAt).getTime() -
        new Date(a.article.publishedAt).getTime()
      );
    })
    .slice(0, limit)
    .map((s) => s.article);
}

export function formatArticleDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
