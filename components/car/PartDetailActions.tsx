"use client";

import Link from "next/link";
import { carSiteComparePath } from "@/lib/car-sites/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { useCompare } from "@/components/parts/CompareContext";

type PartDetailActionsProps = {
  partId: string;
  carSlug: string;
  dict: Dictionary;
};

export function PartDetailActions({
  partId,
  carSlug,
  dict,
}: PartDetailActionsProps) {
  const compare = useCompare();
  const selected = compare.has(partId);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => {
          if (selected) compare.remove(partId);
          else {
            const ok = compare.add(partId);
            if (!ok && compare.isFull) alert(dict.compare.maxItems);
          }
        }}
        className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
          selected
            ? "border-accent bg-accent/20 text-accent"
            : "border-border text-foreground hover:border-accent hover:text-accent"
        }`}
      >
        {selected ? dict.parts.inCompare : dict.parts.addCompare}
      </button>
      {compare.ids.length > 0 && (
        <Link
          href={carSiteComparePath(carSlug)}
          className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent hover:bg-accent/20"
        >
          {dict.parts.viewCompare} ({compare.ids.length})
        </Link>
      )}
    </div>
  );
}
