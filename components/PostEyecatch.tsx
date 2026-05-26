import Image from "next/image";
import type { Post } from "@/types/database";

export function PostEyecatch({ post }: { post: Post }) {
  return (
    <figure className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-zinc-800 to-zinc-950">
      {post.image_url ? (
        <Image
          src={post.image_url}
          alt={post.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 896px) 100vw, 896px"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(239,68,68,0.2),transparent_55%)]" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,0.85)_0%,transparent_50%)]" />
      {(post.category || post.car_model) && (
        <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          {post.category && (
            <span className="mb-2 inline-block rounded-md bg-accent/90 px-2.5 py-1 text-xs font-semibold text-white">
              {post.category}
            </span>
          )}
          {post.car_model && (
            <p className="text-sm font-medium text-zinc-400">{post.car_model}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
