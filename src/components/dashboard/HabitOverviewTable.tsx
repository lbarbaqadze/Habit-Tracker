"use client";

import type { Habit } from "@/types/habit";
import type { HabitLog } from "@/types/log";
import { useHabitStore } from "@/store/useHabitStore";
import {
  getCurrentStreak,
  getTrendPercentage,
  isHabitCompletedOnDate,
} from "@/lib/stats";
import { getWeekDays, toDateKey } from "@/lib/dates";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

interface HabitOverviewTableProps {
  habits: Habit[];
}

export function HabitOverviewTable({ habits }: HabitOverviewTableProps) {
  const logs = useHabitStore((s) => s.logs);
  const weekDays = getWeekDays();
  const today = toDateKey();

  if (habits.length === 0) return null;

  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="border-b border-card-border px-4 py-3 md:px-5 md:py-4">
        <h2 className="text-sm font-semibold">Habit Overview</h2>
      </div>

      <div className="divide-y divide-card-border md:hidden">
        {habits.map((habit) => (
          <HabitOverviewRow
            key={habit.id}
            habit={habit}
            logs={logs}
            weekDays={weekDays}
            today={today}
            mobile
          />
        ))}
      </div>

      <div className="hidden md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-card-border text-left text-xs text-muted">
              <th className="px-5 py-3 font-medium">Habit</th>
              <th className="px-3 py-3 font-medium">Streak</th>
              <th className="px-3 py-3 font-medium">Today</th>
              <th className="px-3 py-3 font-medium">Week</th>
              <th className="px-5 py-3 font-medium">Trend</th>
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <HabitOverviewRow
                key={habit.id}
                habit={habit}
                logs={logs}
                weekDays={weekDays}
                today={today}
              />
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}

function HabitOverviewRow({
  habit,
  logs,
  weekDays,
  today,
  mobile,
}: {
  habit: Habit;
  logs: HabitLog[];
  weekDays: string[];
  today: string;
  mobile?: boolean;
}) {
  const streak = getCurrentStreak(logs, habit.id, [habit]);
  const done = isHabitCompletedOnDate(logs, habit.id, today);
  const trend = getTrendPercentage([habit], logs, habit.id);
  const weekDone = weekDays.filter((d) =>
    isHabitCompletedOnDate(logs, habit.id, d)
  ).length;

  if (mobile) {
    return (
      <div className="px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="text-base">{habit.emoji}</span>
            <span className="truncate text-sm font-medium">{habit.name}</span>
          </div>
          <TrendBadge trend={trend} />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
          <span>{streak}d streak</span>
          <TodayMark done={done} />
          <WeekBar done={weekDone} total={7} />
        </div>
      </div>
    );
  }

  return (
    <tr className="border-b border-card-border last:border-0 transition-colors hover:bg-foreground/2">
      <td className="px-5 py-3">
        <div className="flex items-center gap-2">
          <span>{habit.emoji}</span>
          <span className="font-medium">{habit.name}</span>
        </div>
      </td>
      <td className="px-3 py-3 text-muted">{streak}d</td>
      <td className="px-3 py-3">
        <TodayMark done={done} />
      </td>
      <td className="px-3 py-3">
        <WeekBar done={weekDone} total={7} />
      </td>
      <td className="px-5 py-3">
        <TrendBadge trend={trend} />
      </td>
    </tr>
  );
}

function TodayMark({ done }: { done: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs",
        done
          ? "bg-emerald-600/20 text-emerald-500"
          : "bg-foreground/5 text-muted"
      )}
    >
      {done ? "✓" : "○"}
    </span>
  );
}

function TrendBadge({ trend }: { trend: number }) {
  if (trend === 0) {
    return <span className="text-xs text-muted">—</span>;
  }

  return (
    <Badge variant={trend > 0 ? "success" : "danger"}>
      {trend > 0 ? "↗" : "↘"} {Math.abs(trend)}%
    </Badge>
  );
}

function WeekBar({ done, total }: { done: number; total: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-1.5 w-2.5 rounded-full sm:w-3",
            i < done ? "bg-emerald-500/50" : "bg-foreground/5"
          )}
        />
      ))}
    </div>
  );
}
