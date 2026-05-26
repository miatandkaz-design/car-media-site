import Link from "next/link";
import type { Article } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-accent/40 hover:bg-surface-hover">
      <div
        className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${article.eyecatchGradient}`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(239,68,68,0.08)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-accent/90 px-2 py-0.5 text-[11px] font-semibold text-white">
              {article.category}
            </span>
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-zinc-300 backdrop-blur-sm">
              {article.carModel}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted">
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
          <span aria-hidden>·</span>
          <span>{article.readTime}分で読める</span>
        </div>
        <h3 className="mb-2 text-base font-bold leading-snug transition-colors group-hover:text-accent sm:text-lg">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted">
            {article.manufacturer}
          </span>
          <Link
            href={`/articles/${article.slug}`}
            className="text-xs font-semibold text-accent transition-colors hover:text-red-400"
          >
            続きを読む →
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ArticleList({ articles }: { articles: Article[] }) {
  const featured = articles.filter((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  return (
    <section
      id="articles"
      aria-labelledby="articles-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="articles-heading"
        title="最新記事"
        description="車高調・ホイール・マフラーなど、カスタムパーツの実践レポートと選び方ガイド。"
      />

      {featured.length > 0 && (
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {featured.map((article) => (
            <article
              key={article.slug}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/40"
            >
              <div className="grid sm:grid-cols-5">
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${article.eyecatchGradient} sm:col-span-2 sm:aspect-auto sm:min-h-[220px]`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.15),transparent_60%)]" />
                  <span className="absolute left-4 top-4 rounded-md bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Featured
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-3">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-md bg-accent/20 px-2 py-0.5 text-[11px] font-semibold text-accent">
                      {article.category}
                    </span>
                    <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-muted">
                      {article.carModel}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold leading-snug transition-colors group-hover:text-accent sm:text-xl">
                    <Link href={`/articles/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <time dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt)}
                    </time>
                    <span aria-hidden>·</span>
                    <span>{article.readTime}分</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}