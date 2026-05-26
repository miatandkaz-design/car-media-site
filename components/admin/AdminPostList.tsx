import Link from "next/link";
import type { Post } from "@/types/database";
import { formatPostDate } from "@/lib/posts";
import { AdminDeleteButton } from "./AdminDeleteButton";

type AdminPostListProps = {
  posts: Post[];
};

export function AdminPostList({ posts }: AdminPostListProps) {
  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-background/50 px-6 py-12 text-center">
        <p className="text-sm text-muted">記事がまだありません。</p>
        <p className="mt-1 text-xs text-muted">
          下のフォームから最初の記事を追加してください。
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{posts.length} 件の記事</p>

      <div className="hidden overflow-hidden rounded-xl border border-border md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-background/60 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">タイトル</th>
              <th className="px-4 py-3 font-semibold">カテゴリ</th>
              <th className="px-4 py-3 font-semibold">車種</th>
              <th className="px-4 py-3 font-semibold">メーカー</th>
              <th className="px-4 py-3 font-semibold">投稿日</th>
              <th className="px-4 py-3 font-semibold">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {posts.map((post) => (
              <tr key={post.id} className="bg-surface/40 hover:bg-surface-hover/50">
                <td className="max-w-xs px-4 py-3">
                  <p className="font-medium text-foreground line-clamp-2">
                    {post.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted">/{post.slug}</p>
                </td>
                <td className="px-4 py-3 text-muted">{post.category ?? "—"}</td>
                <td className="px-4 py-3 text-muted">{post.car_model ?? "—"}</td>
                <td className="px-4 py-3 text-muted">{post.maker ?? "—"}</td>
                <td className="whitespace-nowrap px-4 py-3 text-muted">
                  {formatPostDate(post.created_at)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/posts/${post.slug}`}
                    target="_blank"
                    className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    表示
                  </Link>
                  <AdminDeleteButton
                    id={post.id}
                    slug={post.slug}
                    title={post.title}
                  />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <h3 className="font-bold text-foreground">{post.title}</h3>
            <p className="mt-1 text-[11px] text-muted">/{post.slug}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div>
                <dt className="text-muted">カテゴリ</dt>
                <dd className="text-foreground">{post.category ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">車種</dt>
                <dd className="text-foreground">{post.car_model ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">メーカー</dt>
                <dd className="text-foreground">{post.maker ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">投稿日</dt>
                <dd className="text-foreground">
                  {formatPostDate(post.created_at)}
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
              <Link
                href={`/posts/${post.slug}`}
                target="_blank"
                className="flex-1 rounded-lg border border-border py-2 text-center text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
              >
                表示
              </Link>
              <AdminDeleteButton
                id={post.id}
                slug={post.slug}
                title={post.title}
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
