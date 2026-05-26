"use client";

import { useActionState } from "react";
import {
  deletePost,
  type DeletePostState,
} from "@/lib/actions/delete-post";

type AdminDeleteButtonProps = {
  id: string;
  slug: string;
  title: string;
};

export function AdminDeleteButton({ id, slug, title }: AdminDeleteButtonProps) {
  const [state, formAction, pending] = useActionState<DeletePostState | null, FormData>(
    deletePost,
    null,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (
          !window.confirm(
            `「${title}」を削除しますか？\nこの操作は取り消せません。`,
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="slug" value={slug} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "削除中…" : "削除"}
      </button>
      {state && !state.success && (
        <p className="mt-1 text-[11px] text-red-400">{state.message}</p>
      )}
    </form>
  );
}
