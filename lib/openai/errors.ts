import { APIError } from "openai";

const QUOTA_MESSAGE =
  "OpenAI の利用枠（クレジット）が不足しています。https://platform.openai.com/settings/organization/billing で課金設定・残高を確認し、クレジットを追加してください。";

const RATE_LIMIT_MESSAGE =
  "OpenAI のリクエスト制限に達しました。1〜2分待ってから再試行してください。";

function isQuotaExceeded(text: string): boolean {
  const lower = text.toLowerCase();
  return (
    lower.includes("quota") ||
    lower.includes("insufficient_quota") ||
    lower.includes("billing")
  );
}

export function formatOpenAIError(error: unknown): string {
  if (error instanceof APIError) {
    if (error.status === 429) {
      if (isQuotaExceeded(error.message)) {
        return QUOTA_MESSAGE;
      }
      return RATE_LIMIT_MESSAGE;
    }
    if (error.status === 401) {
      return "OpenAI API キーが無効です。.env.local の OPENAI_API_KEY を確認してください。";
    }
    if (error.status === 403) {
      return "OpenAI API へのアクセスが拒否されました。API キーの権限を確認してください。";
    }
  }

  if (error instanceof Error) {
    if (isQuotaExceeded(error.message)) {
      return QUOTA_MESSAGE;
    }
    return error.message;
  }

  return "記事の生成に失敗しました。";
}
