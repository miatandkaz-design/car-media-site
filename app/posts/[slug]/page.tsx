import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostEyecatch } from "@/components/PostEyecatch";
import { PostContent } from "@/components/PostContent";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import {
  formatPostDate,
  getPostBySlug,
  getPostExcerpt,
  getPostSlugs,
  getRelatedPosts,
} from "@/lib/posts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "記事が見つかりません" };

  const description =
    post.seo_description ?? getPostExcerpt(post.content, 160);

  return {
    title: post.title,
    description,
    keywords: [post.category, post.car_model, post.maker, "車カスタム"].filter(
      (v): v is string => Boolean(v),
    ),
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.created_at,
      locale: "ja_JP",
      siteName: "CarCustom",
      ...(post.image_url ? { images: [{ url: post.image_url }] } : {}),
    },
    twitter: {
      card: post.image_url ? "summary_large_image" : "summary",
      title: post.title,
      description,
      ...(post.image_url ? { images: [post.image_url] } : {}),
    },
    alternates: {
      canonical: `/posts/${post.slug}`,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = await getRelatedPosts(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seo_description ?? getPostExcerpt(post.content, 160),
    datePublished: post.created_at,
    ...(post.image_url ? { image: post.image_url } : {}),
    author: {
      "@type": "Organization",
      name: "CarCustom",
    },
    publisher: {
      "@type": "Organization",
      name: "CarCustom",
    },
    ...(post.category ? { articleSection: post.category } : {}),
    inLanguage: "ja",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content">
        <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="パンくずリスト" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-accent">
                  ホーム
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/posts"
                  className="transition-colors hover:text-accent"
                >
                  記事一覧
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-foreground">{post.title}</li>
            </ol>
          </nav>

          <PostEyecatch post={post} />

          <header className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              <time dateTime={post.created_at}>
                {formatPostDate(post.created_at)}
              </time>
            </div>
            <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {post.title}
            </h1>
            {(post.category || post.car_model || post.maker) && (
              <div className="flex flex-wrap gap-2">
                {post.category && (
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {post.category}
                  </span>
                )}
                {post.car_model && (
                  <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground">
                    {post.car_model}
                  </span>
                )}
                {post.maker && (
                  <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
                    {post.maker}
                  </span>
                )}
              </div>
            )}
          </header>

          <div className="mt-10 border-t border-border pt-10">
            <PostContent content={post.content} />
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <div className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading title="関連記事" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <PostCard key={related.id} post={related} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
