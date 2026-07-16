import { cn } from "@/lib/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "danger";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variant === "default" && "bg-foreground/10 text-muted",
        variant === "success" && "bg-emerald-500/10 text-emerald-400/80",
        variant === "danger" && "bg-red-500/10 text-red-400/80",
        className
      )}
    >
      {children}
    </span>
  );
}
