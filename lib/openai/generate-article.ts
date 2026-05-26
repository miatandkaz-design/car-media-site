import { createOpenAIClient, getOpenAIModel } from "./client";

export type GeneratedArticle = {
  title: string;
  content: string;
  seo_description: string;
};

type GenerateArticleInput = {
  carModel: string;
  category: string;
  maker: string;
};

function parseGeneratedArticle(raw: string): GeneratedArticle {
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("AI の応答を JSON として解析できませんでした。");
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("title" in parsed) ||
    !("content" in parsed) ||
    !("seo_description" in parsed)
  ) {
    throw new Error("AI の応答形式が不正です。");
  }

  const data = parsed as Record<string, unknown>;
  const title = String(data.title ?? "").trim();
  const content = String(data.content ?? "").trim();
  const seoDescription = String(data.seo_description ?? "").trim();

  if (!title || !content || !seoDescription) {
    throw new Error("AI がタイトル・本文・SEO description を生成できませんでした。");
  }

  return {
    title,
    content,
    seo_description: seoDescription.slice(0, 160),
  };
}

export async function generateArticle(
  input: GenerateArticleInput,
): Promise<GeneratedArticle> {
  const openai = createOpenAIClient();

  const response = await openai.chat.completions.create({
    model: getOpenAIModel(),
    temperature: 0.7,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: [
          "あなたは日本の車カスタム・チューニングメディア「CarCustom」の記事ライターです。",
          "読者に役立つ実用的なブログ記事を日本語で執筆してください。",
          "具体的な価格・数値・スペックは推測で書かず、一般的な知識と選び方・注意点を中心にしてください。",
          "必ず次の JSON 形式のみで返答してください:",
          '{"title":"記事タイトル","content":"本文","seo_description":"120文字以内のメタディスクリプション"}',
          "content は段落ごとに空行で区切ってください。本文は1500〜2500字程度にしてください。",
        ].join("\n"),
      },
      {
        role: "user",
        content: [
          `以下の条件で車系ブログ記事を生成してください。`,
          `メーカー: ${input.maker}`,
          `車種: ${input.carModel}`,
          `カテゴリ: ${input.category}`,
        ].join("\n"),
      },
    ],
  });

  const raw = response.choices[0]?.message?.content;
  if (!raw) {
    throw new Error("AI から応答がありませんでした。");
  }

  return parseGeneratedArticle(raw);
}
