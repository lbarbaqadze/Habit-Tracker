"use client";

import { useState } from "react";
import type { HabitCategory } from "@/types/habit";
import { useHabitStore } from "@/store/useHabitStore";
import { PageHeader } from "@/components/layout/PageHeader";
import { HabitTicker } from "@/components/dashboard/HabitTicker";
import { HabitSparkCard } from "@/components/dashboard/HabitSparkCard";
import { HabitOverviewTable } from "@/components/dashboard/HabitOverviewTable";
import { WeeklyReportCard } from "@/components/dashboard/WeeklyReportCard";
import { TodoPreview } from "@/components/dashboard/TodoPreview";
import { CategoryTabs } from "@/components/habits/AddHabitModal";
import { HabitRow } from "@/components/habits/HabitRow";
import { AddHabitModal } from "@/components/habits/AddHabitModal";
import { EmptyState } from "@/components/layout/EmptyState";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  const habits = useHabitStore((s) => s.habits);
  const [category, setCategory] = useState<HabitCategory | "all">("all");
  const [addOpen, setAddOpen] = useState(false);
  const [search, setSearch] = useState("");

  const active = habits.filter((h) => {
    if (h.archived) return false;
    if (category !== "all" && h.category !== category) return false;
    if (search && !h.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  const topHabits = active.slice(0, 2);

  return (
    <>
      <PageHeader
        title="Today's Progress"
        breadcrumbs={[
          { label: "Home" },
          { label: "Overview" },
          { label: "Dashboard" },
        ]}
        search={search}
        onSearchChange={setSearch}
      >
        <CategoryTabs active={category} onChange={setCategory} />
      </PageHeader>

      <HabitTicker />

      {active.length === 0 ? (
        <EmptyState
          title="No habits yet"
          description="Start tracking your daily habits. Add your first habit to get started."
          action={{ label: "Add Habit", onClick: () => setAddOpen(true) }}
        />
      ) : (
        <div className="space-y-6 animate-fade-in-up">
          <WeeklyReportCard />
          <TodoPreview />

          {topHabits.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {topHabits.map((h) => (
                <HabitSparkCard key={h.id} habit={h} />
              ))}
            </div>
          )}

          <GlassCard>
            <h2 className="mb-2 text-sm font-semibold">Today&apos;s Habits</h2>
            <div className="divide-y divide-card-border">
              {active.map((h) => (
                <HabitRow key={h.id} habit={h} />
              ))}
            </div>
          </GlassCard>

          <HabitOverviewTable habits={active} />
        </div>
      )}

      <Button
        className="fixed bottom-20 right-4 z-20 shadow-lg lg:bottom-8 lg:right-8"
        onClick={() => setAddOpen(true)}
      >
        <Plus className="h-4 w-4" />
        Add Habit
      </Button>

      <AddHabitModal open={addOpen} onClose={() => setAddOpen(false)} />
    </>
  );
}
