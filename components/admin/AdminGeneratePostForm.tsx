"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  generatePost,
  type GeneratePostState,
} from "@/lib/actions/generate-post";
import {
  carModels,
  categories,
  manufacturers,
} from "@/lib/data";

const initialState: GeneratePostState | null = null;

const inputClassName =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

const labelClassName = "mb-2 block text-sm font-medium text-foreground";

export function AdminGeneratePostForm() {
  const [state, formAction, pending] = useActionState(generatePost, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="gen_maker" className={labelClassName}>
            メーカー <span className="text-accent">*</span>
          </label>
          <select
            id="gen_maker"
            name="maker"
            required
            className={inputClassName}
            defaultValue=""
          >
            <option value="">選択してください</option>
            {manufacturers.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="gen_car_model" className={labelClassName}>
            車種 <span className="text-accent">*</span>
          </label>
          <select
            id="gen_car_model"
            name="car_model"
            required
            className={inputClassName}
            defaultValue=""
          >
            <option value="">選択してください</option>
            {carModels.map((car) => (
              <option key={car.slug} value={car.name}>
                {car.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="gen_category" className={labelClassName}>
            カテゴリ <span className="text-accent">*</span>
          </label>
          <select
            id="gen_category"
            name="category"
            required
            className={inputClassName}
            defaultValue=""
          >
            <option value="">選択してください</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        OpenAI がタイトル・本文・SEO description を自動生成し、Supabase に保存します。
        生成には数十秒かかる場合があります。
      </p>

      {state && (
        <div
          role="alert"
          className={`rounded-lg border px-4 py-3 text-sm ${
            state.success
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          <p>{state.message}</p>
          {state.success && state.preview && (
            <div className="mt-3 space-y-2 border-t border-emerald-500/20 pt-3 text-xs">
              <p>
                <span className="font-semibold">タイトル:</span>{" "}
                {state.preview.title}
              </p>
              <p>
                <span className="font-semibold">SEO description:</span>{" "}
                {state.preview.seo_description}
              </p>
            </div>
          )}
          {state.success && state.slug && (
            <p className="mt-2">
              <Link
                href={`/posts/${state.slug}`}
                className="font-medium text-accent underline-offset-2 hover:underline"
              >
                記事を表示 →
              </Link>
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "AI 生成中…（30秒ほどかかります）" : "AI で記事を生成して保存"}
        </button>
      </div>
    </form>
  );
}
