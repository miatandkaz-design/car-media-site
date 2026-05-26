import type { Article } from "@/lib/data";

type ArticleEyecatchProps = {
  article: Pick<Article, "title" | "carModel" | "category" | "eyecatchGradient">;
};

export function ArticleEyecatch({ article }: ArticleEyecatchProps) {
  return (
    <figure className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-border">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${article.eyecatchGradient}`}
        role="img"
        aria-label={`${article.carModel}の${article.category}カスタム記事アイキャッチ`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(239,68,68,0.2),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,0.85)_0%,transparent_50%)]" />
      <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
        <span className="mb-2 inline-block rounded-md bg-accent/90 px-2.5 py-1 text-xs font-semibold text-white">
          {article.category}
        </span>
        <p className="text-sm font-medium text-zinc-400">{article.carModel}</p>
      </figcaption>
    </figure>
  );
}
