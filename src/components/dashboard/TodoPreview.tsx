"use client";

import Link from "next/link";
import { useTodoStore, getTodosForDate } from "@/store/useTodoStore";
import { toDateKey, formatDisplayDate } from "@/lib/dates";
import { GlassCard } from "@/components/ui/GlassCard";
import { CheckSquare, ArrowRight } from "lucide-react";

export function TodoPreview() {
  const todos = useTodoStore((s) => s.todos);
  const today = toDateKey();
  const todayTodos = getTodosForDate(todos, today);
  const pending = todayTodos.filter((t) => !t.completed);
  const preview = pending.slice(0, 3);

  if (todayTodos.length === 0) return null;

  return (
    <GlassCard>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-4 w-4 text-muted" />
          <h2 className="text-sm font-semibold">To-Do</h2>
          <span className="text-xs text-muted">{formatDisplayDate(today)}</span>
        </div>
        <Link
          href="/todo"
          className="flex items-center gap-1 text-xs text-muted transition-colors hover:text-foreground"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <ul className="space-y-1">
        {preview.map((t) => (
          <li key={t.id} className="flex items-center gap-2 text-sm text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-muted/50" />
            {t.text}
          </li>
        ))}
        {pending.length > 3 && (
          <li className="text-xs text-muted">
            +{pending.length - 3} more tasks
          </li>
        )}
      </ul>
    </GlassCard>
  );
}
