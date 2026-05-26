"use server";

import { revalidatePath } from "next/cache";
import { createStaticClient } from "@/lib/supabase/static";

export type SubmitRequestState = {
  success: boolean;
  message: string;
};

export async function submitUserRequest(
  _prevState: SubmitRequestState | null,
  formData: FormData,
): Promise<SubmitRequestState> {
  const message = String(formData.get("message") ?? "").trim();

  if (!message) {
    return { success: false, message: "要望内容を入力してください。" };
  }
  if (message.length > 2000) {
    return { success: false, message: "要望は2000文字以内で入力してください。" };
  }

  const supabase = createStaticClient();
  const { error } = await supabase.from("user_requests").insert({ message });

  if (error) {
    console.error("[submitUserRequest]", error.message);
    if (error.message.includes("row-level security")) {
      return {
        success: false,
        message:
          "送信に失敗しました。Supabase で user_requests テーブルと RLS を設定してください（supabase/admin-setup.sql）。",
      };
    }
    return { success: false, message: `送信に失敗しました: ${error.message}` };
  }

  revalidatePath("/admin");

  return {
    success: true,
    message: "ご要望を送信しました。ありがとうございます。",
  };
}
