"use client";

import { CheckCircle2, Circle, ListTodo, TrendingUp } from "lucide-react";
import type { Todo } from "@/types/todo";
import { StatStrip, type StatStripItem } from "@/components/ui/StatStrip";
import {
  getRollingWeekTotals,
  getTodayTodoProgress,
} from "@/lib/todoStats";
import { toDateKey } from "@/lib/dates";

interface TodoStatsBarProps {
  todos: Todo[];
}

export function TodoStatsBar({ todos }: TodoStatsBarProps) {
  const today = toDateKey();
  const { done, total, pending, pct } = getTodayTodoProgress(todos, today);
  const week = getRollingWeekTotals(todos);

  const stats: StatStripItem[] = [
    {
      icon: ListTodo,
      value: String(total),
      label: total === 1 ? "task today" : "tasks today",
      color: "text-foreground",
    },
    {
      icon: CheckCircle2,
      value: `${done}/${total || 0}`,
      label: "done",
      color: "text-emerald-500",
    },
    {
      icon: Circle,
      value: String(pending),
      label: "left",
      color: "text-muted",
    },
    {
      icon: TrendingUp,
      value: String(week.completed),
      label: "this week",
      color: "text-sky-500",
    },
  ];

  if (total > 0) {
    stats.push({
      value: `${pct}%`,
      label: "complete",
      color: "text-emerald-500",
    });
  }

  return <StatStrip stats={stats} className="mb-4" />;
}
