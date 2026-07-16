"use client";

import { useState, KeyboardEvent } from "react";
import { Check, Plus, ChevronDown, CheckSquare, Trash2 } from "lucide-react";
import type { Todo } from "@/types/todo";
import { useTodoStore } from "@/store/useTodoStore";
import { cn } from "@/lib/cn";

interface TodoItemProps {
  todo: Todo;
  index: number;
}

export function TodoItem({ todo, index }: TodoItemProps) {
  const { toggleTodo, updateTodo, deleteTodo } = useTodoStore();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    if (text.trim()) updateTodo(todo.id, text);
    else deleteTodo(todo.id);
    setEditing(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") {
      setText(todo.text);
      setEditing(false);
    }
  };

  return (
    <div
      className="group animate-fade-in-up"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div
        className={cn(
          "flex items-center gap-2.5 rounded-lg border px-3 py-2 transition-all duration-300",
          todo.completed
            ? "border-card-border bg-foreground/2 opacity-60"
            : "border-card-border bg-foreground/3 hover:border-foreground/15 hover:bg-foreground/5"
        )}
      >
        <button
          type="button"
          onClick={() => toggleTodo(todo.id)}
          className={cn(
            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
            todo.completed
              ? "border-emerald-500 bg-emerald-500 text-white animate-check-pop"
              : "border-card-border group-hover:border-foreground/25"
          )}
          aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
        >
          {todo.completed && <Check className="h-3 w-3" strokeWidth={3} />}
        </button>

        {editing ? (
          <input
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={save}
            onKeyDown={onKeyDown}
            className="flex-1 bg-transparent text-base outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => !todo.completed && setEditing(true)}
            className={cn(
              "min-w-0 flex-1 text-left text-sm transition-all duration-300",
              todo.completed && "text-muted line-through"
            )}
          >
            {todo.text}
          </button>
        )}

        <button
          type="button"
          onClick={() => deleteTodo(todo.id)}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted opacity-60 transition-all duration-300 hover:bg-red-500/10 hover:text-red-400 sm:opacity-0 sm:group-hover:opacity-100"
          aria-label="Delete task"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  const submit = () => {
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-500",
        focused
          ? "border-slate-500/30 bg-foreground/4"
          : "border-dashed border-card-border bg-transparent"
      )}
    >
      <Plus className="h-4 w-4 shrink-0 text-muted" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="What needs to get done?"
        className="flex-1 bg-transparent text-base placeholder:text-muted/70 outline-none"
      />
      {value.trim() && (
        <button
          type="button"
          onClick={submit}
          className="cursor-pointer rounded-lg bg-foreground/90 px-3 py-1 text-xs text-background transition-colors hover:bg-foreground"
        >
          Add
        </button>
      )}
    </div>
  );
}

interface TodoProgressProps {
  done: number;
  total: number;
  compact?: boolean;
}

export function TodoProgress({ done, total, compact }: TodoProgressProps) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="relative h-8 w-8 shrink-0">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-foreground/5" />
            <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray={`${pct * 0.942} 100`} strokeLinecap="round" className="text-emerald-500/60 transition-all duration-700" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-semibold">{pct}%</span>
        </div>
        <span className="text-[11px] text-muted">{done}/{total}</span>
      </div>
    );
  }

  return (
    <div className="mb-4 flex items-center gap-3">
      <div className="relative h-12 w-12 shrink-0">
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-foreground/5"
          />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={`${pct * 0.942} 100`}
            strokeLinecap="round"
            className="text-slate-500/60 transition-all duration-700"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold">
          {pct}%
        </span>
      </div>
      <div>
        <p className="text-sm font-medium">
          {total === 0
            ? "No tasks yet"
            : done === total
              ? "All done!"
              : `${total - done} task${total - done === 1 ? "" : "s"} left`}
        </p>
        <p className="text-xs text-muted">
          {total === 0
            ? "Add your first task below"
            : `${done} of ${total} completed`}
        </p>
      </div>
    </div>
  );
}

interface CompletedSectionProps {
  todos: Todo[];
  startIndex: number;
}

export function CompletedSection({ todos, startIndex }: CompletedSectionProps) {
  const [open, setOpen] = useState(false);

  if (todos.length === 0) return null;

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2 rounded-lg px-1 py-2 text-xs text-muted transition-colors hover:text-foreground"
      >
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180"
          )}
        />
        Completed ({todos.length})
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          {todos.map((t, i) => (
            <TodoItem key={t.id} todo={t} index={startIndex + i} />
          ))}
        </div>
      )}
    </div>
  );
}

export function TodoEmptyIllustration() {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-card-border bg-foreground/2 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground/5">
        <CheckSquare className="h-5 w-5 text-muted" />
      </div>
      <p className="text-sm font-medium">Nothing planned yet</p>
      <p className="mt-1 max-w-xs text-[11px] text-muted">
        Add a task above or pick a quick suggestion to start your day.
      </p>
    </div>
  );
}

const QUICK_SUGGESTIONS = [
  { emoji: "📚", text: "Read for 30 minutes" },
  { emoji: "🏃", text: "Workout" },
  { emoji: "💼", text: "Deep work session" },
  { emoji: "🧘", text: "Meditate" },
  { emoji: "📞", text: "Call someone" },
  { emoji: "🛒", text: "Run errands" },
];

interface TodoQuickAddProps {
  onAdd: (text: string) => void;
}

export function TodoQuickAdd({ onAdd }: TodoQuickAddProps) {
  return (
    <div className="mt-3">
      <p className="mb-2 text-[11px] font-medium text-muted">Quick add</p>
      <div className="flex flex-wrap gap-1.5">
        {QUICK_SUGGESTIONS.map((item) => (
          <button
            key={item.text}
            type="button"
            onClick={() => onAdd(`${item.emoji} ${item.text}`)}
            className="cursor-pointer rounded-lg border border-card-border bg-foreground/3 px-2.5 py-1.5 text-[11px] transition-colors hover:border-foreground/15 hover:bg-foreground/6"
          >
            {item.emoji} {item.text}
          </button>
        ))}
      </div>
    </div>
  );
}
