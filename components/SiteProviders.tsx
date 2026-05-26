"use client";

import { CompareProvider } from "@/components/parts/CompareContext";

export function SiteProviders({ children }: { children: React.ReactNode }) {
  return <CompareProvider>{children}</CompareProvider>;
}
