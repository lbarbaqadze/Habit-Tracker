"use client";

import { useHabitStore } from "@/store/useHabitStore";
import { getCurrentStreak, getTrendPercentage } from "@/lib/stats";
import { GlassCard } from "@/components/ui/GlassCard";
import { Flame, TrendingUp, Target } from "lucide-react";

export function WeeklyReportCard() {
  const { habits, logs } = useHabitStore();
  const active = habits.filter((h) => !h.archived);

  if (active.length === 0) return null;

  const bestStreakHabit = active.reduce((best, h) => {
    const s = getCurrentStreak(logs, h.id, active);
    const bestS = getCurrentStreak(logs, best.id, active);
    return s > bestS ? h : best;
  }, active[0]);

  const mostImproved = active.reduce((best, h) => {
    const t = getTrendPercentage(active, logs, h.id);
    const bestT = getTrendPercentage(active, logs, best.id);
    return t > bestT ? h : best;
  }, active[0]);

  const bestStreak = getCurrentStreak(logs, bestStreakHabit.id, active);
  const improvedTrend = getTrendPercentage(active, logs, mostImproved.id);

  return (
    <GlassCard className="mb-6">
      <h2 className="mb-4 text-sm font-semibold">Weekly Report</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <ReportItem
          icon={Flame}
          label="Best streak"
          value={`${bestStreak}d`}
          sub={`${bestStreakHabit.emoji} ${bestStreakHabit.name}`}
        />
        <ReportItem
          icon={TrendingUp}
          label="Most improved"
          value={improvedTrend > 0 ? `+${improvedTrend}%` : "—"}
          sub={`${mostImproved.emoji} ${mostImproved.name}`}
        />
        <ReportItem
          icon={Target}
          label="Active habits"
          value={String(active.length)}
          sub="Keep it up!"
        />
      </div>
    </GlassCard>
  );
}

function ReportItem({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-foreground/5 p-2">
        <Icon className="h-4 w-4 text-muted" />
      </div>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="text-lg font-semibold">{value}</p>
        <p className="text-xs text-muted">{sub}</p>
      </div>
    </div>
  );
}
