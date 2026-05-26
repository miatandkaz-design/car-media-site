import { createStaticClient } from "@/lib/supabase/static";
import type { Post } from "@/types/database";

export function formatPostDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getPostExcerpt(content: string, maxLength = 120): string {
  const plain = content.replace(/\s+/g, " ").trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength)}…`;
}

export async function getPosts(): Promise<Post[]> {
  const supabase = createStaticClient();

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[getPosts]", error.message);
    throw new Error("記事一覧の取得に失敗しました。");
  }

  return data ?? [];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = createStaticClient();

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("[getPostBySlug]", error.message);
    throw new Error("記事の取得に失敗しました。");
  }

  return data;
}

export async function getPostSlugs(): Promise<string[]> {
  const supabase = createStaticClient();

  const { data, error } = await supabase.from("posts").select("slug");

  if (error) {
    console.error("[getPostSlugs]", error.message);
    return [];
  }

  return ((data ?? []) as Pick<Post, "slug">[]).map((row) => row.slug);
}

export async function getRelatedPosts(
  post: Post,
  limit = 3,
): Promise<Post[]> {
  const posts = await getPosts();
  const others = posts.filter((p) => p.id !== post.id);

  const scored = others.map((p) => {
    let score = 0;
    if (post.car_model && p.car_model === post.car_model) score += 2;
    if (post.category && p.category === post.category) score += 1;
    if (post.maker && p.maker === post.maker) score += 1;
    return { post: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.post);
}
