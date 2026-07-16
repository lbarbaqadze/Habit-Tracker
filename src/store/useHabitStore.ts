"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Habit, UserProfile } from "@/types/habit";
import type { HabitLog } from "@/types/log";
import { toDateKey } from "@/lib/dates";

interface HabitState {
  habits: Habit[];
  logs: HabitLog[];
  profile: UserProfile;
  addHabit: (habit: Omit<Habit, "id" | "createdAt" | "archived">) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  archiveHabit: (id: string) => void;
  logHabit: (habitId: string, date?: string, note?: string) => void;
  updateLogNote: (habitId: string, note: string, date?: string) => void;
  unlogHabit: (habitId: string, date?: string) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  importData: (data: {
    habits: Habit[];
    logs: HabitLog[];
    profile?: UserProfile;
  }) => void;
  clearAll: () => void;
}

function generateId() {
  return crypto.randomUUID();
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set) => ({
      habits: [],
      logs: [],
      profile: {},

      addHabit: (habit) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              ...habit,
              id: generateId(),
              createdAt: new Date().toISOString(),
              archived: false,
            },
          ],
        })),

      updateHabit: (id, updates) =>
        set((state) => ({
          habits: state.habits.map((h) =>
            h.id === id ? { ...h, ...updates } : h
          ),
        })),

      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== id),
          logs: state.logs.filter((l) => l.habitId !== id),
        })),

      archiveHabit: (id) =>
        set((state) => ({
          habits: state.habits.map((h) =>
            h.id === id ? { ...h, archived: true } : h
          ),
        })),

      logHabit: (habitId, date = toDateKey(), note) =>
        set((state) => {
          const existing = state.logs.find(
            (l) => l.habitId === habitId && l.date === date
          );
          if (existing) {
            return {
              logs: state.logs.map((l) =>
                l.id === existing.id
                  ? { ...l, completed: true, note: note ?? l.note }
                  : l
              ),
            };
          }
          return {
            logs: [
              ...state.logs,
              {
                id: generateId(),
                habitId,
                date,
                completed: true,
                note,
                createdAt: new Date().toISOString(),
              },
            ],
          };
        }),

      updateLogNote: (habitId, note, date = toDateKey()) =>
        set((state) => {
          const existing = state.logs.find(
            (l) => l.habitId === habitId && l.date === date
          );
          if (existing) {
            return {
              logs: state.logs.map((l) =>
                l.id === existing.id ? { ...l, note: note || undefined } : l
              ),
            };
          }
          return {
            logs: [
              ...state.logs,
              {
                id: generateId(),
                habitId,
                date,
                completed: true,
                note: note || undefined,
                createdAt: new Date().toISOString(),
              },
            ],
          };
        }),

      unlogHabit: (habitId, date = toDateKey()) =>
        set((state) => ({
          logs: state.logs.filter(
            (l) => !(l.habitId === habitId && l.date === date)
          ),
        })),

      updateProfile: (profile) =>
        set((state) => ({
          profile: { ...state.profile, ...profile },
        })),

      importData: (data) =>
        set({
          habits: data.habits,
          logs: data.logs,
          profile: data.profile ?? {},
        }),

      clearAll: () => set({ habits: [], logs: [], profile: {} }),
    }),
    {
      name: "habit-tracker-storage",
    }
  )
);

export function getTodayLog(habitId: string, logs: HabitLog[]) {
  const today = toDateKey();
  return logs.find((l) => l.habitId === habitId && l.date === today);
}
