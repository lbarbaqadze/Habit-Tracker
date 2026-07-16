"use client";

import { useState } from "react";
import type { HabitCategory } from "@/types/habit";
import { getLogNote } from "@/types/log";
import { useHabitStore } from "@/store/useHabitStore";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoryTabs } from "@/components/habits/AddHabitModal";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { getCategoryConfig } from "@/lib/categories";
import { formatDisplayDate } from "@/lib/dates";
import { EmptyState } from "@/components/layout/EmptyState";

export default function HistoryPage() {
  const { habits, logs } = useHabitStore();
  const [category, setCategory] = useState<HabitCategory | "all">("all");

  const sortedLogs = [...logs]
    .filter((l) => l.completed)
    .filter((l) => {
      if (category === "all") return true;
      const habit = habits.find((h) => h.id === l.habitId);
      return habit?.category === category;
    })
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)
    );

  return (
    <>
      <PageHeader
        title="History"
        breadcrumbs={[{ label: "Home" }, { label: "History" }]}
      />

      <div className="mb-6">
        <CategoryTabs active={category} onChange={setCategory} />
      </div>

      {sortedLogs.length === 0 ? (
        <EmptyState
          title="No history yet"
          description="Complete habits to see your log history here."
        />
      ) : (
        <GlassCard className="overflow-hidden p-0 animate-fade-in-up">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-card-border text-left text-xs text-muted">
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-3 py-3 font-medium">Habit</th>
                  <th className="px-3 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Note</th>
                </tr>
              </thead>
              <tbody>
                {sortedLogs.map((log) => {
                  const habit = habits.find((h) => h.id === log.habitId);
                  if (!habit) return null;
                  const cat = getCategoryConfig(habit.category);
                  const note = getLogNote(log);

                  return (
                    <tr
                      key={log.id}
                      className="border-b border-card-border last:border-0 hover:bg-foreground/2"
                    >
                      <td className="px-5 py-3 text-muted">
                        {formatDisplayDate(log.date)}
                      </td>
                      <td className="px-3 py-3">
                        <span className="mr-2">{habit.emoji}</span>
                        {habit.name}
                      </td>
                      <td className="px-3 py-3">
                        <Badge>{cat.label}</Badge>
                      </td>
                      <td className="max-w-xs px-5 py-3 text-muted">
                        {note ?? "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </>
  );
}
