"use client";

import { useHabitStore } from "@/store/useHabitStore";
import { getCategoryCompletions, getDailyCompletionCounts } from "@/lib/stats";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActivityHeatmap } from "@/components/dashboard/ActivityHeatmap";
import { GlassCard } from "@/components/ui/GlassCard";
import { Sparkline } from "@/components/ui/Sparkline";
import { CATEGORIES } from "@/lib/categories";
import { formatShortDate } from "@/lib/dates";

export default function AnalyticsPage() {
  const { habits, logs } = useHabitStore();
  const active = habits.filter((h) => !h.archived);
  const categoryCounts = getCategoryCompletions(logs, habits, 7);
  const dailyCounts = getDailyCompletionCounts(active, logs, 7);

  const totalCompletions = Object.values(categoryCounts).reduce(
    (a, b) => a + b,
    0
  );

  return (
    <>
      <PageHeader
        title="Analytics"
        breadcrumbs={[{ label: "Home" }, { label: "Analytics" }]}
      />

      <div className="space-y-6 animate-fade-in-up">
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassCard>
            <h2 className="mb-4 text-sm font-semibold">Weekly completion</h2>
            <Sparkline
              data={dailyCounts.map((d) =>
                d.total === 0 ? 0 : (d.count / d.total) * 100
              )}
              height={60}
            />
            <div className="mt-3 flex justify-between text-xs text-muted">
              {dailyCounts.map((d) => (
                <span key={d.date}>{formatShortDate(d.date)}</span>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="mb-4 text-sm font-semibold">By category</h2>
            {totalCompletions === 0 ? (
              <p className="text-sm text-muted">
                Complete habits this week to see category breakdown.
              </p>
            ) : (
              <div className="space-y-3">
                {CATEGORIES.filter((c) => categoryCounts[c.id]).map((c) => {
                  const count = categoryCounts[c.id] ?? 0;
                  const pct = Math.round((count / totalCompletions) * 100);
                  return (
                    <div key={c.id}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className={c.color}>{c.label}</span>
                        <span className="text-muted">
                          {count} done ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-foreground/5">
                        <div
                          className="h-full rounded-full bg-slate-500/40 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </GlassCard>
        </div>

        <ActivityHeatmap />
      </div>
    </>
  );
}
