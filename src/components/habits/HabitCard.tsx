"use client";

import { useState } from "react";
import {
  Flame,
  MoreHorizontal,
  Pencil,
  Archive,
  Trash2,
} from "lucide-react";
import type { Habit } from "@/types/habit";
import { useHabitStore } from "@/store/useHabitStore";
import { getCurrentStreak } from "@/lib/stats";
import { getCategoryConfig } from "@/lib/categories";
import { cn } from "@/lib/cn";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { HabitCalendar } from "./HabitCalendar";

interface HabitCardProps {
  habit: Habit;
  onEdit?: (habit: Habit) => void;
}

export function HabitCard({ habit, onEdit }: HabitCardProps) {
  const { logs, archiveHabit, deleteHabit } = useHabitStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [monthOpen, setMonthOpen] = useState(false);

  const streak = getCurrentStreak(logs, habit.id, [habit]);
  const cat = getCategoryConfig(habit.category);

  return (
    <div className="glass self-start p-3 transition-all duration-300 hover:border-foreground/10">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <CategoryIcon
            category={habit.category}
            emoji={habit.emoji}
            size="sm"
          />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold">{habit.name}</h3>
            <p className={cn("text-[10px] font-medium", cat.color)}>
              {cat.label}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {streak > 0 && (
            <div className="flex items-center gap-0.5 rounded-full bg-orange-500/10 px-1.5 py-0.5 text-[10px] text-orange-500">
              <Flame className="h-3 w-3" />
              {streak}d
            </div>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-1 text-muted hover:bg-foreground/5"
              aria-label="More options"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="glass-menu absolute right-0 top-8 z-20 min-w-[130px] overflow-hidden py-1">
                  {onEdit && (
                    <MenuItem
                      icon={Pencil}
                      label="Edit"
                      onClick={() => {
                        onEdit(habit);
                        setMenuOpen(false);
                      }}
                    />
                  )}
                  <MenuItem
                    icon={Archive}
                    label="Archive"
                    onClick={() => {
                      archiveHabit(habit.id);
                      setMenuOpen(false);
                    }}
                  />
                  <MenuItem
                    icon={Trash2}
                    label="Delete"
                    danger
                    onClick={() => {
                      deleteHabit(habit.id);
                      setMenuOpen(false);
                    }}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <HabitCalendar
        habit={habit}
        monthOpen={monthOpen}
        onMonthOpenChange={setMonthOpen}
      />
    </div>
  );
}

function MenuItem({
  icon: Icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-foreground/5",
        danger ? "text-red-400/80" : "text-foreground"
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}
