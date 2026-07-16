import { subDays } from "date-fns";
import type { Todo } from "@/types/todo";
import { getTodosForDate } from "@/store/useTodoStore";
import { getLastNDays, getWeekDays, toDateKey } from "./dates";

export function getTodayTodoProgress(todos: Todo[], date = toDateKey()) {
  const dayTodos = getTodosForDate(todos, date);
  const done = dayTodos.filter((t) => t.completed).length;
  const total = dayTodos.length;
  return {
    done,
    total,
    pending: total - done,
    pct: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

export function getWeekTodoSummary(todos: Todo[]) {
  return getWeekDays().map((date) => {
    const dayTodos = getTodosForDate(todos, date);
    const done = dayTodos.filter((t) => t.completed).length;
    const total = dayTodos.length;
    return {
      date,
      total,
      done,
      pct: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  });
}

export function getRollingWeekTotals(todos: Todo[]) {
  const days = getLastNDays(7);
  let created = 0;
  let completed = 0;
  let activeDays = 0;

  for (const date of days) {
    const dayTodos = getTodosForDate(todos, date);
    if (dayTodos.length === 0) continue;
    activeDays++;
    created += dayTodos.length;
    completed += dayTodos.filter((t) => t.completed).length;
  }

  return { created, completed, activeDays };
}

export function getYesterdayIncomplete(todos: Todo[]) {
  const yesterday = toDateKey(subDays(new Date(), 1));
  return getTodosForDate(todos, yesterday).filter((t) => !t.completed);
}
