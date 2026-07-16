"use client";

import { useHabitStore } from "@/store/useHabitStore";
import { getHeatmapDays } from "@/lib/dates";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/cn";

export function ActivityHeatmap() {
  const { habits, logs } = useHabitStore();
  const active = habits.filter((h) => !h.archived);
  const days = getHeatmapDays(12);

  const getCount = (date: string) =>
    active.filter((h) =>
      logs.some((l) => l.habitId === h.id && l.date === date && l.completed)
    ).length;

  const max = Math.max(...days.map(getCount), 1);

  const weeks: string[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <GlassCard>
      <h2 className="mb-4 text-sm font-semibold">Activity — last 12 weeks</h2>
      <div className="overflow-x-auto">
        <div className="inline-flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((date) => {
                const count = getCount(date);
                const intensity = count / max;
                return (
                  <div
                    key={date}
                    title={`${date}: ${count}/${active.length} habits`}
                    className={cn(
                      "h-3 w-3 rounded-sm transition-colors",
                      count === 0
                        ? "bg-foreground/4"
                        : intensity > 0.66
                          ? "bg-slate-500/60"
                          : intensity > 0.33
                            ? "bg-slate-500/35"
                            : "bg-slate-500/20"
                    )}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
