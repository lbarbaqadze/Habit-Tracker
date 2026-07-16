"use client";

import { useState } from "react";
import type { Habit, HabitCategory } from "@/types/habit";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoryTabs, AddHabitModal } from "@/components/habits/AddHabitModal";
import { HabitCard } from "@/components/habits/HabitCard";
import { EmptyState } from "@/components/layout/EmptyState";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useHabitStore } from "@/store/useHabitStore";

export default function HabitsPage() {
  const habits = useHabitStore((s) => s.habits);
  const [category, setCategory] = useState<HabitCategory | "all">("all");
  const [addOpen, setAddOpen] = useState(false);
  const [editHabit, setEditHabit] = useState<Habit | null>(null);
  const [search, setSearch] = useState("");

  const filtered = habits.filter((h) => {
    if (h.archived) return false;
    if (category !== "all" && h.category !== category) return false;
    if (search && !h.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <>
      <PageHeader
        title="Habits"
        breadcrumbs={[{ label: "Home" }, { label: "Habits" }]}
        search={search}
        onSearchChange={setSearch}
      >
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Habit
        </Button>
      </PageHeader>

      <div className="mb-3">
        <CategoryTabs active={category} onChange={setCategory} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No habits found"
          description="Add a habit and mark days on the calendar."
          action={{ label: "Add Habit", onClick: () => setAddOpen(true) }}
        />
      ) : (
        <div className="grid items-start gap-2 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in-up">
          {filtered.map((h) => (
            <HabitCard
              key={h.id}
              habit={h}
              onEdit={(habit) => {
                setEditHabit(habit);
                setAddOpen(true);
              }}
            />
          ))}
        </div>
      )}

      <AddHabitModal
        open={addOpen}
        onClose={() => {
          setAddOpen(false);
          setEditHabit(null);
        }}
        editHabit={editHabit}
      />
    </>
  );
}
