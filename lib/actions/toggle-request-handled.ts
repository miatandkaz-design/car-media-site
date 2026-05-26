"use server";

import { revalidatePath } from "next/cache";
import { createStaticClient } from "@/lib/supabase/static";

export type ToggleRequestState = {
  success: boolean;
  message?: string;
};

export async function toggleRequestHandled(
  _prevState: ToggleRequestState | null,
  formData: FormData,
): Promise<ToggleRequestState> {
  const id = String(formData.get("id") ?? "").trim();
  const handled = String(formData.get("handled") ?? "") === "true";

  if (!id) {
    return { success: false, message: "対象の要望が指定されていません。" };
  }

  const supabase = createStaticClient();
  const { error } = await supabase
    .from("user_requests")
    .update({
      handled_at: handled ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (error) {
    console.error("[toggleRequestHandled]", error.message);
    return { success: false, message: error.message };
  }

  revalidatePath("/admin");

  return { success: true };
}
