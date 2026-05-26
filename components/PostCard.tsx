import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/types/database";
import { formatPostDate, getPostExcerpt } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  const excerpt = getPostExcerpt(post.content);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-accent/40 hover:bg-surface-hover">
      <Link
        href={`/posts/${post.slug}`}
        className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-950"
      >
        {post.image_url ? (
          <Image
            src={post.image_url}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.15),transparent_60%)]" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,0.85)_0%,transparent_50%)]" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex flex-wrap gap-2">
            {post.category && (
              <span className="rounded-md bg-accent/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                {post.category}
              </span>
            )}
            {post.car_model && (
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-zinc-300 backdrop-blur-sm">
                {post.car_model}
              </span>
            )}
            {post.maker && (
              <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-zinc-400 backdrop-blur-sm">
                {post.maker}
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted">
          <time dateTime={post.created_at}>
            {formatPostDate(post.created_at)}
          </time>
        </div>
        <h2 className="mb-2 text-base font-bold leading-snug transition-colors group-hover:text-accent sm:text-lg">
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
          {excerpt}
        </p>
        <Link
          href={`/posts/${post.slug}`}
          className="text-xs font-semibold text-accent transition-colors hover:text-red-400"
        >
          続きを読む →
        </Link>
      </div>
    </article>
  );
}
