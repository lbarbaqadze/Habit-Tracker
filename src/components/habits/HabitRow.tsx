"use client";

import { useState } from "react";
import {
  Check,
  Flame,
  MoreHorizontal,
  Pencil,
  Archive,
  Trash2,
} from "lucide-react";
import type { Habit } from "@/types/habit";
import { useHabitStore } from "@/store/useHabitStore";
import {
  getCurrentStreak,
  isHabitCompletedOnDate,
  getTrendPercentage,
} from "@/lib/stats";
import { getCategoryConfig } from "@/lib/categories";
import { toDateKey } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";

interface HabitRowProps {
  habit: Habit;
  onEdit?: (habit: Habit) => void;
  showTrend?: boolean;
}

export function HabitRow({ habit, onEdit, showTrend }: HabitRowProps) {
  const { logs, logHabit, unlogHabit, archiveHabit, deleteHabit } =
    useHabitStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const today = toDateKey();
  const completed = isHabitCompletedOnDate(logs, habit.id, today);
  const streak = getCurrentStreak(logs, habit.id, [habit]);
  const trend = showTrend ? getTrendPercentage([habit], logs, habit.id) : 0;
  const cat = getCategoryConfig(habit.category);

  const toggle = () => {
    if (completed) unlogHabit(habit.id, today);
    else logHabit(habit.id, today);
  };

  return (
    <div className="flex items-center gap-3 py-2.5">
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-all duration-300",
          completed
            ? "border-emerald-600/50 bg-emerald-600 text-white animate-check-pop"
            : "border-card-border hover:border-foreground/20"
        )}
        aria-label={completed ? "Mark incomplete" : "Mark complete"}
      >
        {completed && <Check className="h-3.5 w-3.5" />}
      </button>

      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <span className="text-lg">{habit.emoji}</span>
        <div className="min-w-0">
          <p
            className={cn(
              "truncate text-sm font-medium",
              completed && "text-muted line-through"
            )}
          >
            {habit.name}
          </p>
          <p className={cn("text-xs", cat.color)}>{cat.label}</p>
        </div>
      </div>

      {streak > 0 && (
        <div className="flex items-center gap-1 text-xs text-muted">
          <Flame className="h-3.5 w-3.5 text-orange-400/60" />
          {streak}d
        </div>
      )}

      {showTrend && trend !== 0 && (
        <Badge variant={trend > 0 ? "success" : "danger"}>
          {trend > 0 ? "↗" : "↘"} {Math.abs(trend)}%
        </Badge>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="cursor-pointer rounded-lg p-1.5 text-muted hover:bg-foreground/5"
          aria-label="More options"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
        {menuOpen && (
          <>
            <div
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setMenuOpen(false)}
            />
            <div className="glass-menu absolute right-0 top-8 z-20 min-w-[140px] overflow-hidden py-1">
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
        "flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-foreground/5",
        danger ? "text-red-400/80" : "text-foreground"
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}
