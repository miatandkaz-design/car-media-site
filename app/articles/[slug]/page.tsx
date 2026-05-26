import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleEyecatch } from "@/components/ArticleEyecatch";
import { ArticleTags } from "@/components/ArticleTags";
import { ArticleBody } from "@/components/ArticleBody";
import { RelatedArticles } from "@/components/RelatedArticles";
import {
  formatArticleDate,
  getArticleBySlug,
  getArticleSlugs,
  getRelatedArticles,
} from "@/lib/articles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "記事が見つかりません" };

  return {
    title: article.title,
    description: article.excerpt,
    keywords: [
      article.carModel,
      article.manufacturer,
      article.category,
      "車カスタム",
    ],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      tags: [article.carModel, article.manufacturer, article.category],
      locale: "ja_JP",
      siteName: "CarCustom",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = getRelatedArticles(article);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: "CarCustom",
    },
    publisher: {
      "@type": "Organization",
      name: "CarCustom",
    },
    keywords: [article.carModel, article.manufacturer, article.category].join(
      ", ",
    ),
    articleSection: article.category,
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
                  href="/#articles"
                  className="transition-colors hover:text-accent"
                >
                  記事
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-foreground">{article.title}</li>
            </ol>
          </nav>

          <ArticleEyecatch article={article} />

          <header className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              <time dateTime={article.publishedAt}>
                {formatArticleDate(article.publishedAt)}
              </time>
              <span aria-hidden>·</span>
              <span>{article.readTime}分で読める</span>
            </div>
            <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {article.title}
            </h1>
            <ArticleTags article={article} />
          </header>

          <div className="mt-10 border-t border-border pt-10">
            <ArticleBody sections={article.body} />
          </div>
        </article>

        <div className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 lg:px-8">
          <RelatedArticles articles={relatedArticles} />
        </div>
      </main>
      <Footer />
    </>
  );
}
