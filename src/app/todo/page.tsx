"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import { useTodoStore, getTodosForDate } from "@/store/useTodoStore";
import { toDateKey, formatDisplayDate } from "@/lib/dates";
import {
  getRollingWeekTotals,
  getTodayTodoProgress,
  getYesterdayIncomplete,
} from "@/lib/todoStats";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Greeting } from "@/components/ui/Greeting";
import { TodoStatsBar } from "@/components/todo/TodoStatsBar";
import { TodoWeekStrip } from "@/components/todo/TodoWeekStrip";
import {
  TodoItem,
  TodoInput,
  TodoProgress,
  CompletedSection,
  TodoEmptyIllustration,
  TodoQuickAdd,
} from "@/components/todo/TodoList";

export default function TodoPage() {
  const { todos, addTodo, reassignTodoDate } = useTodoStore();
  const today = toDateKey();
  const todayTodos = getTodosForDate(todos, today);
  const active = todayTodos.filter((t) => !t.completed);
  const done = todayTodos.filter((t) => t.completed);
  const yesterdayLeft = getYesterdayIncomplete(todos);
  const week = getRollingWeekTotals(todos);
  const progress = getTodayTodoProgress(todos, today);

  const handleAdd = (text: string) => addTodo(text, today);

  return (
    <>
      <PageHeader
        title="To-Do"
        breadcrumbs={[{ label: "Home" }, { label: "To-Do" }]}
      />

      <TodoStatsBar todos={todos} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px] animate-fade-in-up">
        <GlassCard className="flex min-h-[520px] flex-col p-5">
          <div className="mb-5 flex flex-col gap-4 border-b border-card-border pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <Greeting className="text-base font-semibold" />
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDisplayDate(today)}
              </p>
            </div>
            <TodoProgress done={progress.done} total={progress.total} />
          </div>

          <TodoInput onAdd={handleAdd} />
          <TodoQuickAdd onAdd={handleAdd} />

          {yesterdayLeft.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-500/15 bg-amber-500/5 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
                  From yesterday ({yesterdayLeft.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    yesterdayLeft.forEach((t) => reassignTodoDate(t.id, today))
                  }
                  className="flex cursor-pointer items-center gap-1 text-[11px] text-muted transition-colors hover:text-foreground"
                >
                  Move all to today
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <ul className="space-y-1">
                {yesterdayLeft.map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-foreground/3 px-2.5 py-1.5 text-xs"
                  >
                    <span className="min-w-0 truncate">{t.text}</span>
                    <button
                      type="button"
                      onClick={() => reassignTodoDate(t.id, today)}
                      className="shrink-0 cursor-pointer text-muted transition-colors hover:text-foreground"
                    >
                      Add today
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 flex-1">
            {todayTodos.length === 0 ? (
              <div className="mt-4">
                <TodoEmptyIllustration />
              </div>
            ) : (
              <>
                {active.length > 0 && (
                  <section className="mb-4">
                    <h2 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                      To do
                      <span className="rounded-md bg-foreground/6 px-1.5 py-0.5 text-[10px] tabular-nums text-foreground">
                        {active.length}
                      </span>
                    </h2>
                    <div className="space-y-1.5">
                      {active.map((t, i) => (
                        <TodoItem key={t.id} todo={t} index={i} />
                      ))}
                    </div>
                  </section>
                )}

                {done.length > 0 && active.length === 0 && (
                  <div className="mb-4 rounded-xl border border-emerald-500/15 bg-emerald-500/5 px-4 py-6 text-center">
                    <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                      All done for today
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Nice work — every task is complete.
                    </p>
                  </div>
                )}

                <CompletedSection todos={done} startIndex={active.length} />
              </>
            )}
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-4">
            <h2 className="mb-3 text-sm font-semibold">This week</h2>
            <TodoWeekStrip todos={todos} />
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-card-border pt-4">
              <WeekStat label="Tasks added" value={String(week.created)} />
              <WeekStat label="Completed" value={String(week.completed)} />
              <WeekStat label="Active days" value={String(week.activeDays)} />
              <WeekStat
                label="Today"
                value={`${progress.pct}%`}
                highlight={progress.pct === 100 && progress.total > 0}
              />
            </div>
          </GlassCard>

          <GlassCard className="p-4 lg:hidden">
            <h2 className="mb-2 text-sm font-semibold">How it works</h2>
            <ul className="space-y-2 text-[11px] text-muted">
              <li>Press Enter to add a task quickly</li>
              <li>Click a task to edit it inline</li>
              <li>Check off when done — progress updates live</li>
            </ul>
          </GlassCard>

          <GlassCard className="hidden p-4 lg:block">
            <h2 className="mb-2 text-sm font-semibold">Focus</h2>
            <p className="text-sm leading-relaxed text-muted">
              {progress.total === 0
                ? "Start with one small task. Momentum builds from the first checkbox."
                : progress.pending === 0
                  ? "You're clear for today. Add more if something else comes up."
                  : progress.pending === 1
                    ? "One task left — finish it and close the day strong."
                    : `${progress.pending} tasks left. Tackle the easiest one first.`}
            </p>
          </GlassCard>
        </div>
      </div>
    </>
  );
}

function WeekStat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-lg bg-foreground/3 px-3 py-2">
      <p className="text-[10px] text-muted">{label}</p>
      <p
        className={
          highlight
            ? "text-lg font-semibold tabular-nums text-emerald-500"
            : "text-lg font-semibold tabular-nums"
        }
      >
        {value}
      </p>
    </div>
  );
}
