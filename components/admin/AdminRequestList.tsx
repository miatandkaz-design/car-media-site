"use client";

import { useActionState } from "react";
import {
  toggleRequestHandled,
  type ToggleRequestState,
} from "@/lib/actions/toggle-request-handled";
import { formatRequestDate } from "@/lib/requests";
import type { UserRequest } from "@/types/database";

type AdminRequestListProps = {
  requests: UserRequest[];
};

function RequestRow({ request }: { request: UserRequest }) {
  const handled = Boolean(request.handled_at);
  const [, formAction, pending] = useActionState<ToggleRequestState | null, FormData>(
    toggleRequestHandled,
    null,
  );

  return (
    <article className="rounded-xl border border-border bg-background/40 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {request.message}
          </p>
          <p className="mt-3 text-xs text-muted">
            受付: {formatRequestDate(request.created_at, "ja")}
          </p>
          {handled && request.handled_at && (
            <p className="mt-1 text-xs font-medium text-emerald-400">
              対応済み: {formatRequestDate(request.handled_at, "ja")}
            </p>
          )}
        </div>

        <form action={formAction} className="shrink-0">
          <input type="hidden" name="id" value={request.id} />
          <input type="hidden" name="handled" value={handled ? "false" : "true"} />
          <button
            type="submit"
            disabled={pending}
            className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
              handled
                ? "border-border text-muted hover:border-amber-500/50 hover:text-amber-300"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
            }`}
          >
            {pending
              ? "更新中…"
              : handled
                ? "未対応に戻す"
                : "対応済みにする"}
          </button>
        </form>
      </div>
    </article>
  );
}

export function AdminRequestList({ requests }: AdminRequestListProps) {
  if (requests.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
        ユーザーからの要望はまだありません。
      </p>
    );
  }

  const pendingCount = requests.filter((r) => !r.handled_at).length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        全 {requests.length} 件（未対応 {pendingCount} 件）
      </p>
      <div className="space-y-3">
        {requests.map((request) => (
          <RequestRow key={request.id} request={request} />
        ))}
      </div>
    </div>
  );
}
