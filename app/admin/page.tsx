import type { Metadata } from "next";
import Link from "next/link";
import { AdminStats } from "@/components/admin/AdminStats";
import { AdminAddPostSection } from "@/components/admin/AdminAddPostSection";
import { AdminGeneratePostSection } from "@/components/admin/AdminGeneratePostSection";
import { AdminPostList } from "@/components/admin/AdminPostList";
import { AdminRequestList } from "@/components/admin/AdminRequestList";
import { getPosts } from "@/lib/posts";
import { getUserRequests } from "@/lib/requests";

export const metadata: Metadata = {
  title: "管理画面",
  description: "CarCustom 管理画面",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  let posts: Awaited<ReturnType<typeof getPosts>> = [];
  let postsError: string | null = null;

  let requests: Awaited<ReturnType<typeof getUserRequests>> = [];
  let requestsError: string | null = null;

  try {
    posts = await getPosts();
  } catch {
    postsError = "記事一覧の取得に失敗しました。";
  }

  try {
    requests = await getUserRequests();
  } catch {
    requestsError =
      "要望一覧の取得に失敗しました。Supabase で user_requests テーブルを作成してください。";
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <Link href="/" className="text-sm text-muted transition-colors hover:text-accent">
              ← サイトトップ
            </Link>
            <h1 className="mt-1 text-xl font-bold text-foreground">管理画面</h1>
            <p className="text-xs text-muted">要望・記事・AI生成</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/parts"
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
            >
              公開ページ
            </Link>
            <span className="rounded-md bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              Admin
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <AdminStats />

        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-foreground">ユーザー要望</h2>
            <p className="text-xs text-muted">
              ホームのフォームから送信された要望。対応済みにすると対応日時が記録されます。
            </p>
          </div>

          {requestsError ? (
            <div
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {requestsError}
            </div>
          ) : (
            <AdminRequestList requests={requests} />
          )}
        </section>

        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-foreground">記事一覧</h2>
            <p className="text-xs text-muted">Supabase に保存された記事を管理します</p>
          </div>

          {postsError ? (
            <div
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {postsError}
            </div>
          ) : (
            <AdminPostList posts={posts} />
          )}
        </section>

        <AdminGeneratePostSection />

        <AdminAddPostSection />

        <p className="text-xs leading-relaxed text-muted">
          初回利用時は Supabase SQL Editor で{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 text-foreground">
            supabase/admin-setup.sql
          </code>{" "}
          を実行してください（user_requests テーブル・posts ポリシーなど）。
        </p>
      </main>
    </div>
  );
}
