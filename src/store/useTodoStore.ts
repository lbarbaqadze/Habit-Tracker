"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Todo } from "@/types/todo";
import { toDateKey } from "@/lib/dates";

interface TodoState {
  todos: Todo[];
  addTodo: (text: string, date?: string) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (id: string, text: string) => void;
  reassignTodoDate: (id: string, date: string) => void;
  deleteTodo: (id: string) => void;
  importTodos: (todos: Todo[]) => void;
  clearAll: () => void;
}

function generateId() {
  return crypto.randomUUID();
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],

      addTodo: (text, date = toDateKey()) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              id: generateId(),
              text: text.trim(),
              completed: false,
              date,
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      updateTodo: (id, text) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, text: text.trim() } : t
          ),
        })),

      reassignTodoDate: (id, date) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, date } : t
          ),
        })),

      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),

      importTodos: (todos) => set({ todos }),

      clearAll: () => set({ todos: [] }),
    }),
    { name: "habit-tracker-todos" }
  )
);

export function getTodosForDate(todos: Todo[], date: string) {
  return todos
    .filter((t) => t.date === date)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}
