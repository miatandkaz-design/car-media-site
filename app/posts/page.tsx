import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "記事一覧",
  description:
    "Supabaseのpostsテーブルから取得した、車カスタム記事の一覧ページです。",
  openGraph: {
    title: "記事一覧 | CarCustom",
    description:
      "Supabaseのpostsテーブルから取得した、車カスタム記事の一覧ページです。",
    type: "website",
    locale: "ja_JP",
    siteName: "CarCustom",
  },
  alternates: {
    canonical: "/posts",
  },
};

export const revalidate = 60;

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          title="記事一覧"
          description="Supabase postsテーブルから取得した最新記事です。"
        />

        {posts.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-10 text-center">
            <p className="text-muted">
              公開中の記事がありません。Supabaseの posts テーブルにデータを追加してください。
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
