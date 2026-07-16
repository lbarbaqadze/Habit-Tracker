"use client";

import type { Habit } from "@/types/habit";
import { useHabitStore } from "@/store/useHabitStore";
import {
  getCurrentStreak,
  getTrendPercentage,
  isHabitCompletedOnDate,
} from "@/lib/stats";
import { getLastNDays } from "@/lib/dates";
import { GlassCard } from "@/components/ui/GlassCard";
import { Sparkline } from "@/components/ui/Sparkline";
import { Badge } from "@/components/ui/Badge";

interface HabitSparkCardProps {
  habit: Habit;
}

export function HabitSparkCard({ habit }: HabitSparkCardProps) {
  const logs = useHabitStore((s) => s.logs);
  const active = [habit];
  const streak = getCurrentStreak(logs, habit.id, active);
  const trend = getTrendPercentage(active, logs, habit.id);

  const last7 = getLastNDays(7);
  const sparkData = last7.map((d) =>
    isHabitCompletedOnDate(logs, habit.id, d) ? 1 : 0
  );
  const completionRate = Math.round(
    (sparkData.filter(Boolean).length / 7) * 100
  );

  return (
    <GlassCard hover className="flex flex-col">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{habit.emoji}</span>
          <div>
            <p className="text-sm font-medium">{habit.name}</p>
            <p className="text-xs text-muted">{completionRate}% this week</p>
          </div>
        </div>
        {trend !== 0 && (
          <Badge variant={trend > 0 ? "success" : "danger"}>
            {trend > 0 ? "↗" : "↘"} {Math.abs(trend)}%
          </Badge>
        )}
      </div>

      <div className="mb-1 flex items-baseline gap-2">
        <span className="text-2xl font-semibold">{completionRate}%</span>
        {streak > 0 && (
          <span className="text-xs text-muted">{streak}d streak</span>
        )}
      </div>

      <Sparkline data={sparkData} className="mt-auto" height={36} />
    </GlassCard>
  );
}
