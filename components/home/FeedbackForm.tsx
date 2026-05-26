"use client";

import { useActionState } from "react";
import {
  submitUserRequest,
  type SubmitRequestState,
} from "@/lib/actions/submit-request";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const initialState: SubmitRequestState | null = null;

type FeedbackFormProps = {
  dict: Dictionary;
};

export function FeedbackForm({ dict }: FeedbackFormProps) {
  const [state, formAction, pending] = useActionState(
    submitUserRequest,
    initialState,
  );

  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <h2 id="feedback-heading" className="text-xl font-bold text-foreground">
        {dict.feedback.title}
      </h2>
      <p className="mt-2 text-sm text-muted">{dict.feedback.description}</p>

      <form action={formAction} className="mt-6 space-y-4">
        <div>
          <label htmlFor="request-message" className="mb-2 block text-sm font-medium">
            {dict.feedback.messageLabel}
          </label>
          <textarea
            id="request-message"
            name="message"
            required
            rows={5}
            placeholder={dict.feedback.placeholder}
            className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent"
          />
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
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-60"
        >
          {pending ? dict.feedback.sending : dict.feedback.submit}
        </button>
      </form>
    </section>
  );
}
