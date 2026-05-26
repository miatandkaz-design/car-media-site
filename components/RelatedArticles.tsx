import Link from "next/link";
import type { Article } from "@/lib/data";
import { formatArticleDate } from "@/lib/articles";
import { SectionHeading } from "./SectionHeading";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="related-articles-heading" className="scroll-mt-24">
      <SectionHeading
        id="related-articles-heading"
        title="関連記事"
        description="同じ車種・カテゴリの記事をチェック。"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-accent/40 hover:bg-surface-hover"
          >
            <div
              className={`relative aspect-[16/9] bg-gradient-to-br ${article.eyecatchGradient}`}
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,0.8)_0%,transparent_60%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="rounded-md bg-accent/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {article.category}
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted">
                <time dateTime={article.publishedAt}>
                  {formatArticleDate(article.publishedAt)}
                </time>
                <span aria-hidden>·</span>
                <span>{article.carModel}</span>
              </div>
              <h3 className="mb-2 text-base font-bold leading-snug transition-colors group-hover:text-accent">
                <Link href={`/articles/${article.slug}`}>{article.title}</Link>
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-muted line-clamp-2">
                {article.excerpt}
              </p>
              <Link
                href={`/articles/${article.slug}`}
                className="text-xs font-semibold text-accent transition-colors hover:text-red-400"
              >
                続きを読む →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
