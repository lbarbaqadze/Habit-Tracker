"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import type { Habit } from "@/types/habit";
import { useHabitStore } from "@/store/useHabitStore";
import { isHabitCompletedOnDate } from "@/lib/stats";
import {
  toDateKey,
  getMonthGrid,
  formatMonthYear,
  addMonths,
  subMonths,
  isToday,
  getWeekDays,
} from "@/lib/dates";
import { isAfter, startOfDay, addWeeks, subWeeks, format } from "date-fns";
import { cn } from "@/lib/cn";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

interface HabitCalendarProps {
  habit: Habit;
  monthOpen: boolean;
  onMonthOpenChange: (open: boolean) => void;
}

export function HabitCalendar({
  habit,
  monthOpen,
  onMonthOpenChange,
}: HabitCalendarProps) {
  const { logs, logHabit, unlogHabit } = useHabitStore();
  const [weekAnchor, setWeekAnchor] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());

  const weekDays = getWeekDays(weekAnchor);
  const monthWeeks = getMonthGrid(viewDate);

  const toggleDay = (date: Date) => {
    if (isAfter(startOfDay(date), startOfDay(new Date()))) return;
    const key = toDateKey(date);
    if (isHabitCompletedOnDate(logs, habit.id, key)) {
      unlogHabit(habit.id, key);
    } else {
      logHabit(habit.id, key);
    }
  };

  const weekLabel = `${format(weekDays[0], "MMM d")} – ${format(weekDays[6], "MMM d")}`;

  return (
    <div className="mt-2">
      <div className="rounded-lg bg-foreground/3 p-2">
        <div className="mb-1.5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setWeekAnchor(subWeeks(weekAnchor, 1))}
            className="rounded p-0.5 text-muted hover:bg-foreground/5"
            aria-label="Previous week"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="text-[10px] font-medium text-muted">{weekLabel}</span>
          <button
            type="button"
            onClick={() => setWeekAnchor(addWeeks(weekAnchor, 1))}
            className="rounded p-0.5 text-muted hover:bg-foreground/5"
            aria-label="Next week"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-0.5">
          {WEEKDAYS.map((d, i) => (
            <div
              key={`${d}-${i}`}
              className="text-center text-[8px] font-medium text-muted"
            >
              {d}
            </div>
          ))}
          {weekDays.map((key) => {
            const date = new Date(key + "T12:00:00");
            const done = isHabitCompletedOnDate(logs, habit.id, key);
            const today = isToday(date);
            const future = isAfter(startOfDay(date), startOfDay(new Date()));

            return (
              <button
                key={key}
                type="button"
                disabled={future}
                onClick={() => toggleDay(date)}
                title={key}
                className={cn(
                  "mx-auto flex h-6 w-6 items-center justify-center rounded-full text-[9px] transition-all duration-300",
                  future && "cursor-not-allowed opacity-25",
                  !future && "cursor-pointer",
                  !future && !done && "hover:bg-foreground/10",
                  done && "bg-emerald-600 text-white",
                  today && !done && "ring-1 ring-slate-500/40"
                )}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onMonthOpenChange(!monthOpen)}
        className="mt-1.5 flex items-center gap-1 text-[10px] text-muted hover:text-foreground"
      >
        <CalendarDays className="h-3 w-3" />
        {monthOpen ? "Hide month" : "Show month"}
      </button>

      {monthOpen && (
        <div className="mt-1.5 rounded-lg bg-foreground/2 p-1.5">
          <div className="mb-1 flex items-center justify-between px-0.5">
            <button
              type="button"
              onClick={() => setViewDate(subMonths(viewDate, 1))}
              className="rounded p-0.5 text-muted hover:bg-foreground/5"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <span className="text-[9px] font-medium text-muted">
              {formatMonthYear(viewDate)}
            </span>
            <button
              type="button"
              onClick={() => setViewDate(addMonths(viewDate, 1))}
              className="rounded p-0.5 text-muted hover:bg-foreground/5"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-px">
            {WEEKDAYS.map((d, i) => (
              <div
                key={`m-${d}-${i}`}
                className="text-center text-[7px] text-muted/70"
              >
                {d}
              </div>
            ))}
            {monthWeeks.flat().map((day, i) => {
              if (!day) return <div key={`e-${i}`} className="h-4" />;
              const key = toDateKey(day);
              const done = isHabitCompletedOnDate(logs, habit.id, key);
              const future = isAfter(startOfDay(day), startOfDay(new Date()));

              return (
                <button
                  key={key}
                  type="button"
                  disabled={future}
                  onClick={() => toggleDay(day)}
                  className={cn(
                    "h-4 rounded text-[8px] transition-colors",
                    future && "opacity-20",
                    done && "bg-emerald-600/80 text-white",
                    !done && !future && "hover:bg-foreground/10"
                  )}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
