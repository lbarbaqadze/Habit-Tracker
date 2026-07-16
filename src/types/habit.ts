export type HabitCategory =
  | "study"
  | "exercise"
  | "health"
  | "productivity"
  | "mindfulness"
  | "custom";

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  category: HabitCategory;
  createdAt: string;
  archived: boolean;
}

export interface UserProfile {
  name?: string;
}
