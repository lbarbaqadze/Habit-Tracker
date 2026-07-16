"use client";

import { useHabitStore } from "@/store/useHabitStore";
import { getGreeting } from "@/lib/dates";
import { cn } from "@/lib/cn";

export function Greeting({ className }: { className?: string }) {
  const name = useHabitStore((s) => s.profile.name);

  return <p className={cn(className)}>{getGreeting(name)}</p>;
}
