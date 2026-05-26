"use server";

import { revalidatePath } from "next/cache";
import { createStaticClient } from "@/lib/supabase/static";

export type DeletePostState = {
  success: boolean;
  message: string;
};

function revalidatePostPaths(slug?: string) {
  revalidatePath("/admin");
  revalidatePath("/posts");
  if (slug) revalidatePath(`/posts/${slug}`);
}

export async function deletePost(
  _prevState: DeletePostState | null,
  formData: FormData,
): Promise<DeletePostState> {
  const id = String(formData.get("id") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();

  if (!id) {
    return { success: false, message: "削除対象の記事が指定されていません。" };
  }

  const supabase = createStaticClient();
  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) {
    console.error("[deletePost]", error.message);
    if (error.message.includes("row-level security")) {
      return {
        success: false,
        message:
          "削除に失敗しました。Supabaseで DELETE 用 RLS ポリシーを有効にしてください（supabase/admin-setup.sql を参照）。",
      };
    }
    return { success: false, message: `削除に失敗しました: ${error.message}` };
  }

  revalidatePostPaths(slug);

  return { success: true, message: "記事を削除しました。" };
}
