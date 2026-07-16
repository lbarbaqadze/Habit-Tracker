"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[40vh] items-center justify-center animate-fade-in-up">
      <GlassCard className="max-w-md text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
            <AlertTriangle className="h-5 w-5 text-red-400" />
          </div>
        </div>
        <h2 className="mb-1 text-base font-semibold">Something went wrong</h2>
        <p className="mb-5 text-sm text-muted">
          We couldn&apos;t load this page. Please try again.
        </p>
        <Button onClick={reset}>Try again</Button>
      </GlassCard>
    </div>
  );
}
