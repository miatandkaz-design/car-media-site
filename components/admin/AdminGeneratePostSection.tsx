"use client";

import { useState } from "react";
import { AdminGeneratePostForm } from "./AdminGeneratePostForm";

export function AdminGeneratePostSection() {
  const [open, setOpen] = useState(true);

  return (
    <section className="rounded-2xl border border-accent/30 bg-surface">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-6 py-4 text-left sm:px-8"
        aria-expanded={open}
      >
        <div>
          <h2 className="text-lg font-bold text-foreground">AI 記事生成</h2>
          <p className="mt-0.5 text-xs text-muted">
            OpenAI で車種・カテゴリ・メーカーから記事を自動生成
          </p>
        </div>
        <span className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
          {open ? "閉じる" : "フォームを開く"}
        </span>
      </button>

      {open && (
        <div className="border-t border-border px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
          <AdminGeneratePostForm />
        </div>
      )}
    </section>
  );
}
