"use client";

import { useState } from "react";
import { AdminPostForm } from "./AdminPostForm";

export function AdminAddPostSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-2xl border border-border bg-surface">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-6 py-4 text-left sm:px-8"
        aria-expanded={open}
      >
        <div>
          <h2 className="text-lg font-bold text-foreground">記事を追加</h2>
          <p className="mt-0.5 text-xs text-muted">
            新しい記事を Supabase に保存します
          </p>
        </div>
        <span className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted">
          {open ? "閉じる" : "フォームを開く"}
        </span>
      </button>

      {open && (
        <div className="border-t border-border px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
          <AdminPostForm />
        </div>
      )}
    </section>
  );
}
