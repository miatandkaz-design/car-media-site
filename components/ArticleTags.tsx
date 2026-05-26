import Link from "next/link";
import type { Article } from "@/lib/data";

type ArticleTagsProps = {
  article: Pick<
    Article,
    | "category"
    | "categorySlug"
    | "carModel"
    | "carModelSlug"
    | "manufacturer"
    | "manufacturerSlug"
  >;
};

export function ArticleTags({ article }: ArticleTagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href={`/cars/${article.carModelSlug}`}
        className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        {article.carModel}
      </Link>
      <Link
        href={`/manufacturers/${article.manufacturerSlug}`}
        className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
      >
        {article.manufacturer}
      </Link>
      <Link
        href={`/categories/${article.categorySlug}`}
        className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
      >
        {article.category}
      </Link>
    </div>
  );
}
