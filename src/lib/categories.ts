import {
  BookOpen,
  Brain,
  Briefcase,
  Dumbbell,
  Heart,
  Tag,
  type LucideIcon,
} from "lucide-react";
import type { HabitCategory } from "@/types/habit";

export interface CategoryConfig {
  id: HabitCategory;
  label: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  ring: string;
}

export const CATEGORIES: CategoryConfig[] = [
  {
    id: "study",
    label: "Study",
    icon: BookOpen,
    color: "text-sky-500",
    bg: "bg-sky-500/15",
    ring: "ring-sky-500/20",
  },
  {
    id: "exercise",
    label: "Exercise",
    icon: Dumbbell,
    color: "text-orange-500",
    bg: "bg-orange-500/15",
    ring: "ring-orange-500/20",
  },
  {
    id: "health",
    label: "Health",
    icon: Heart,
    color: "text-emerald-500",
    bg: "bg-emerald-500/15",
    ring: "ring-emerald-500/20",
  },
  {
    id: "productivity",
    label: "Productivity",
    icon: Briefcase,
    color: "text-amber-500",
    bg: "bg-amber-500/15",
    ring: "ring-amber-500/20",
  },
  {
    id: "mindfulness",
    label: "Mindfulness",
    icon: Brain,
    color: "text-violet-500",
    bg: "bg-violet-500/15",
    ring: "ring-violet-500/20",
  },
  {
    id: "custom",
    label: "Custom",
    icon: Tag,
    color: "text-pink-500",
    bg: "bg-pink-500/15",
    ring: "ring-pink-500/20",
  },
];

export function getCategoryConfig(category: HabitCategory) {
  return CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[5];
}

export interface HabitTemplate {
  name: string;
  emoji: string;
  category: HabitCategory;
}

export const HABIT_TEMPLATES: HabitTemplate[] = [
  { name: "Gym Workout", emoji: "💪", category: "exercise" },
  { name: "Read Book", emoji: "📚", category: "study" },
  { name: "Drink Water", emoji: "💧", category: "health" },
  { name: "Deep Work", emoji: "💼", category: "productivity" },
  { name: "Meditate", emoji: "🧘", category: "mindfulness" },
  { name: "Morning Run", emoji: "🏃", category: "exercise" },
  { name: "Study Session", emoji: "✏️", category: "study" },
];

export const NAV_ICON_COLORS: Record<string, { color: string; bg: string }> = {
  "/": { color: "text-blue-500", bg: "bg-blue-500/15" },
  "/todo": { color: "text-violet-500", bg: "bg-violet-500/15" },
  "/habits": { color: "text-orange-500", bg: "bg-orange-500/15" },
  "/analytics": { color: "text-emerald-500", bg: "bg-emerald-500/15" },
  "/history": { color: "text-amber-500", bg: "bg-amber-500/15" },
  "/settings": { color: "text-slate-500", bg: "bg-slate-500/15" },
};
