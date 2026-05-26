"use server";

import { revalidatePath } from "next/cache";
import { createStaticClient } from "@/lib/supabase/static";
import { generatePostSlug } from "@/lib/utils/slug";

export type CreatePostState = {
  success: boolean;
  message: string;
  slug?: string;
};

export async function createPost(
  _prevState: CreatePostState | null,
  formData: FormData,
): Promise<CreatePostState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const carModel = String(formData.get("car_model") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const maker = String(formData.get("maker") ?? "").trim();
  const imageUrl = String(formData.get("image_url") ?? "").trim();

  if (!title) {
    return { success: false, message: "タイトルを入力してください。" };
  }
  if (!content) {
    return { success: false, message: "本文を入力してください。" };
  }

  const slug = generatePostSlug(title);
  const supabase = createStaticClient();

  const payload = {
    slug,
    title,
    content,
    car_model: carModel || null,
    category: category || null,
    maker: maker || null,
    image_url: imageUrl || null,
  };

  let { error } = await supabase.from("posts").insert(payload);

  if (error?.message.includes("maker") && error.message.includes("does not exist")) {
    const { maker, ...rest } = payload;
    const retry = await supabase
      .from("posts")
      .insert({ ...rest, marker: maker } as never);
    error = retry.error;
  }

  if (error) {
    console.error("[createPost]", error.message);
    if (error.message.includes("row-level security")) {
      return {
        success: false,
        message:
          "保存に失敗しました。Supabaseで INSERT 用 RLS ポリシーを有効にしてください（supabase/admin-setup.sql を参照）。",
      };
    }
    return { success: false, message: `保存に失敗しました: ${error.message}` };
  }

  revalidatePath("/posts");
  revalidatePath(`/posts/${slug}`);
  revalidatePath("/admin");

  return {
    success: true,
    message: "記事を保存しました。",
    slug,
  };
}
