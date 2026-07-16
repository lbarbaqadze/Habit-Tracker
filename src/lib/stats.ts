import type { Habit } from "@/types/habit";
import type { HabitLog } from "@/types/log";
import { getLastNDays, getWeekDays, toDateKey } from "./dates";

export function getLogsForDate(logs: HabitLog[], date: string): HabitLog[] {
  return logs.filter((l) => l.date === date && l.completed);
}

export function isHabitCompletedOnDate(
  logs: HabitLog[],
  habitId: string,
  date: string
): boolean {
  return logs.some(
    (l) => l.habitId === habitId && l.date === date && l.completed
  );
}

export function getCurrentStreak(
  logs: HabitLog[],
  habitId: string,
  activeHabits: Habit[]
): number {
  if (!activeHabits.find((h) => h.id === habitId)) return 0;

  let streak = 0;
  const today = new Date();

  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = toDateKey(d);
    if (isHabitCompletedOnDate(logs, habitId, key)) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

export function getBestStreak(logs: HabitLog[], habitId: string): number {
  const completedDates = logs
    .filter((l) => l.habitId === habitId && l.completed)
    .map((l) => l.date)
    .sort();

  if (completedDates.length === 0) return 0;

  let best = 1;
  let current = 1;

  for (let i = 1; i < completedDates.length; i++) {
    const prev = new Date(completedDates[i - 1]);
    const curr = new Date(completedDates[i]);
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      current++;
      best = Math.max(best, current);
    } else if (diff > 1) {
      current = 1;
    }
  }
  return best;
}

export function getTodayProgress(
  habits: Habit[],
  logs: HabitLog[]
): { completed: number; total: number; percentage: number } {
  const active = habits.filter((h) => !h.archived);
  const today = toDateKey();
  const completed = active.filter((h) =>
    isHabitCompletedOnDate(logs, h.id, today)
  ).length;
  const total = active.length;
  return {
    completed,
    total,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function getWeekCompletionRate(
  habits: Habit[],
  logs: HabitLog[]
): number {
  const active = habits.filter((h) => !h.archived);
  if (active.length === 0) return 0;

  const weekDays = getWeekDays();
  let total = 0;
  let done = 0;

  for (const day of weekDays) {
    for (const habit of active) {
      total++;
      if (isHabitCompletedOnDate(logs, habit.id, day)) done++;
    }
  }
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

export function getDailyCompletionCounts(
  habits: Habit[],
  logs: HabitLog[],
  days: number = 7
): { date: string; count: number; total: number }[] {
  const active = habits.filter((h) => !h.archived);
  return getLastNDays(days).map((date) => ({
    date,
    count: active.filter((h) => isHabitCompletedOnDate(logs, h.id, date))
      .length,
    total: active.length,
  }));
}

export function getCategoryCompletions(
  logs: HabitLog[],
  habits: Habit[],
  days: number = 7
): Record<string, number> {
  const recentDates = new Set(getLastNDays(days));
  const result: Record<string, number> = {};

  for (const log of logs) {
    if (!log.completed || !recentDates.has(log.date)) continue;
    const habit = habits.find((h) => h.id === log.habitId);
    if (!habit) continue;
    result[habit.category] = (result[habit.category] ?? 0) + 1;
  }
  return result;
}

export function getTrendPercentage(
  habits: Habit[],
  logs: HabitLog[],
  habitId: string
): number {
  const last7 = getLastNDays(7);
  const prev7 = getLastNDays(14).slice(0, 7);

  const countRange = (dates: string[]) =>
    dates.filter((d) => isHabitCompletedOnDate(logs, habitId, d)).length;

  const recent = countRange(last7);
  const previous = countRange(prev7);

  if (previous === 0) return recent > 0 ? 100 : 0;
  return Math.round(((recent - previous) / previous) * 100);
}
