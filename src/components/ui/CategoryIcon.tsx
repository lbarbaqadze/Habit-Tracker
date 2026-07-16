import { cn } from "@/lib/cn";
import { getCategoryConfig } from "@/lib/categories";
import type { HabitCategory } from "@/types/habit";

interface CategoryIconProps {
  category: HabitCategory;
  emoji?: string;
  size?: "sm" | "md";
}

export function CategoryIcon({ category, emoji, size = "md" }: CategoryIconProps) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const textSize = size === "sm" ? "text-base" : "text-lg";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-foreground/5",
        dim
      )}
    >
      {emoji ? (
        <span className={cn("leading-none select-none", textSize)}>{emoji}</span>
      ) : (
        <span className="text-xs font-medium text-muted">
          {getCategoryConfig(category).label.charAt(0)}
        </span>
      )}
    </div>
  );
}
