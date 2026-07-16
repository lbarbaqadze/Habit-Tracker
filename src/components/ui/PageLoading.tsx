import { Loader2 } from "lucide-react";

export function PageLoading() {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 animate-fade-in-up">
      <Loader2 className="h-6 w-6 animate-spin text-muted" />
      <p className="text-sm text-muted">Loading...</p>
    </div>
  );
}
