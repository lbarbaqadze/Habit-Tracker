"use client";

import { CheckCircle2, Flame, Target, TrendingUp } from "lucide-react";
import { useHabitStore } from "@/store/useHabitStore";
import {
  getTodayProgress,
  getWeekCompletionRate,
  getCurrentStreak,
} from "@/lib/stats";
import { StatStrip } from "@/components/ui/StatStrip";

export function HabitTicker() {
  const { habits, logs } = useHabitStore();
  const active = habits.filter((h) => !h.archived);
  const today = getTodayProgress(active, logs);
  const weekRate = getWeekCompletionRate(active, logs);

  const bestStreak = active.reduce((max, h) => {
    const s = getCurrentStreak(logs, h.id, active);
    return Math.max(max, s);
  }, 0);

  if (active.length === 0) return null;

  const stats = [
    {
      icon: Target,
      value: `${today.percentage}%`,
      label: "today",
      color: "text-emerald-500",
    },
    {
      icon: Flame,
      value: `${bestStreak}d`,
      label: "streak",
      color: "text-orange-500",
    },
    {
      icon: CheckCircle2,
      value: `${today.completed}/${today.total}`,
      label: "done",
      color: "text-emerald-500",
    },
    {
      icon: TrendingUp,
      value: `${weekRate}%`,
      label: "this week",
      color: "text-sky-500",
    },
  ];

  return <StatStrip stats={stats} className="mb-6" />;
}
