"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  createPost,
  type CreatePostState,
} from "@/lib/actions/create-post";
import {
  carModels,
  categories,
  manufacturers,
} from "@/lib/data";

const initialState: CreatePostState | null = null;

const inputClassName =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

const labelClassName = "mb-2 block text-sm font-medium text-foreground";

export function AdminPostForm() {
  const [state, formAction, pending] = useActionState(createPost, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label htmlFor="title" className={labelClassName}>
          タイトル <span className="text-accent">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          placeholder="記事タイトルを入力"
          className={inputClassName}
        />
      </div>

      <div>
        <label htmlFor="content" className={labelClassName}>
          本文 <span className="text-accent">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={12}
          placeholder="記事本文を入力（段落は空行で区切れます）"
          className={`${inputClassName} resize-y min-h-[240px]`}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="car_model" className={labelClassName}>
            車種
          </label>
          <select id="car_model" name="car_model" className={inputClassName} defaultValue="">
            <option value="">選択してください</option>
            {carModels.map((car) => (
              <option key={car.slug} value={car.name}>
                {car.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="maker" className={labelClassName}>
            メーカー
          </label>
          <select id="maker" name="maker" className={inputClassName} defaultValue="">
            <option value="">選択してください</option>
            {manufacturers.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={labelClassName}>
            カテゴリ
          </label>
          <select id="category" name="category" className={inputClassName} defaultValue="">
            <option value="">選択してください</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="image_url" className={labelClassName}>
            アイキャッチ画像 URL
          </label>
          <input
            id="image_url"
            name="image_url"
            type="url"
            placeholder="https://example.com/image.jpg"
            className={inputClassName}
          />
        </div>
      </div>

      {state && (
        <div
          role="alert"
          className={`rounded-lg border px-4 py-3 text-sm ${
            state.success
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {state.message}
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
          {pending ? "保存中…" : "記事を保存"}
        </button>
        <Link
          href="/posts"
          className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-6 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
        >
          記事一覧へ
        </Link>
      </div>
    </form>
  );
}