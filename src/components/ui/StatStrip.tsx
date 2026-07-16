"use client";

import type { LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/cn";

export interface StatStripItem {
  icon?: LucideIcon;
  value: string;
  label: string;
  color?: string;
}

interface StatStripProps {
  stats: StatStripItem[];
  className?: string;
}

export function StatStrip({ stats, className }: StatStripProps) {
  return (
    <GlassCard
      className={cn(
        "flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:gap-x-10 sm:px-6",
        className
      )}
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <span
            key={stat.label}
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm"
          >
            {Icon && (
              <Icon
                className={cn("h-3.5 w-3.5 shrink-0", stat.color ?? "text-muted")}
              />
            )}
            <span
              className={cn(
                "font-semibold tabular-nums",
                stat.color ?? "text-foreground"
              )}
            >
              {stat.value}
            </span>
            <span className="text-muted">{stat.label}</span>
          </span>
        );
      })}
    </GlassCard>
  );
}
