"use client";

import { useAppHydrated } from "@/lib/useAppHydrated";
import { PageLoading } from "@/components/ui/PageLoading";

export function PersistGate({ children }: { children: React.ReactNode }) {
  const hydrated = useAppHydrated();

  if (!hydrated) {
    return <PageLoading />;
  }

  return <>{children}</>;
}
