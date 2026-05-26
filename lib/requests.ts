import { createStaticClient } from "@/lib/supabase/static";
import type { UserRequest } from "@/types/database";

export async function getUserRequests(): Promise<UserRequest[]> {
  const supabase = createStaticClient();

  const { data, error } = await supabase
    .from("user_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[getUserRequests]", error.message);
    throw new Error("要望一覧の取得に失敗しました。");
  }

  return data ?? [];
}

export function formatRequestDate(dateStr: string, locale: "ja" | "en"): string {
  return new Date(dateStr).toLocaleString(locale === "en" ? "en-US" : "ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
