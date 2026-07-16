"use client";

import { format, parseISO } from "date-fns";
import type { Todo } from "@/types/todo";
import { cn } from "@/lib/cn";
import { getWeekTodoSummary } from "@/lib/todoStats";
import { toDateKey } from "@/lib/dates";

interface TodoWeekStripProps {
  todos: Todo[];
  compact?: boolean;
}

export function TodoWeekStrip({ todos, compact }: TodoWeekStripProps) {
  const today = toDateKey();
  const days = getWeekTodoSummary(todos);

  return (
    <div className={cn("grid grid-cols-7 gap-1.5", compact ? "gap-1" : "gap-2")}>
      {days.map((day) => {
        const isToday = day.date === today;
        const hasTasks = day.total > 0;
        const allDone = hasTasks && day.done === day.total;

        return (
          <div
            key={day.date}
            className={cn(
              "flex flex-col items-center rounded-lg border px-1 py-2 transition-colors",
              compact ? "py-1.5" : "py-2.5",
              isToday
                ? "border-foreground/15 bg-foreground/5"
                : "border-transparent bg-foreground/2"
            )}
          >
            <span
              className={cn(
                "text-[10px] font-medium uppercase",
                isToday ? "text-foreground" : "text-muted"
              )}
            >
              {format(parseISO(day.date), "EEE")}
            </span>
            <div
              className={cn(
                "mt-1.5 flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-semibold tabular-nums",
                !hasTasks && "bg-foreground/4 text-muted/60",
                hasTasks && !allDone && "bg-amber-500/15 text-amber-600 dark:text-amber-400",
                allDone && "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              )}
            >
              {hasTasks ? day.done : "·"}
            </div>
            {hasTasks && !compact && (
              <span className="mt-1 text-[9px] text-muted">
                {day.done}/{day.total}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
