"use server";

import { revalidatePath } from "next/cache";
import { generateArticle } from "@/lib/openai/generate-article";
import { formatOpenAIError } from "@/lib/openai/errors";
import { createStaticClient } from "@/lib/supabase/static";
import { generatePostSlug } from "@/lib/utils/slug";

export type GeneratePostState = {
  success: boolean;
  message: string;
  slug?: string;
  preview?: {
    title: string;
    seo_description: string;
  };
};

function revalidatePostPaths(slug: string) {
  revalidatePath("/posts");
  revalidatePath(`/posts/${slug}`);
  revalidatePath("/admin");
}

export async function generatePost(
  _prevState: GeneratePostState | null,
  formData: FormData,
): Promise<GeneratePostState> {
  const carModel = String(formData.get("car_model") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const maker = String(formData.get("maker") ?? "").trim();

  if (!carModel) {
    return { success: false, message: "車種を選択してください。" };
  }
  if (!category) {
    return { success: false, message: "カテゴリを選択してください。" };
  }
  if (!maker) {
    return { success: false, message: "メーカーを選択してください。" };
  }

  if (!process.env.OPENAI_API_KEY) {
    return {
      success: false,
      message:
        "OPENAI_API_KEY が設定されていません。.env.local に API キーを追加してください。",
    };
  }

  let article;
  try {
    article = await generateArticle({
      carModel,
      category,
      maker,
    });
  } catch (error) {
    console.error("[generatePost]", error);
    return { success: false, message: formatOpenAIError(error) };
  }

  const slug = generatePostSlug(article.title);
  const supabase = createStaticClient();

  const payload = {
    slug,
    title: article.title,
    content: article.content,
    seo_description: article.seo_description,
    car_model: carModel,
    category,
    maker,
    image_url: null,
  };

  let { error } = await supabase.from("posts").insert(payload);

  if (
    error?.message.includes("seo_description") &&
    error.message.includes("does not exist")
  ) {
    const { seo_description: _seo, ...rest } = payload;
    const retry = await supabase.from("posts").insert(rest);
    error = retry.error;
  }

  if (error?.message.includes("maker") && error.message.includes("does not exist")) {
    const { maker: makerValue, seo_description, ...rest } = payload;
    const retry = await supabase.from("posts").insert({
      ...rest,
      marker: makerValue,
      ...(seo_description ? { seo_description } : {}),
    } as never);
    error = retry.error;
  }

  if (error) {
    console.error("[generatePost] insert", error.message);
    if (error.message.includes("row-level security")) {
      return {
        success: false,
        message:
          "保存に失敗しました。Supabaseで INSERT 用 RLS ポリシーを有効にしてください（supabase/admin-setup.sql を参照）。",
      };
    }
    return { success: false, message: `保存に失敗しました: ${error.message}` };
  }

  revalidatePostPaths(slug);

  return {
    success: true,
    message: "AI で記事を生成し、Supabase に保存しました。",
    slug,
    preview: {
      title: article.title,
      seo_description: article.seo_description,
    },
  };
}
