import { cn } from "@/lib/cn";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass p-5 transition-all duration-500",
        hover && "hover:-translate-y-0.5 hover:border-foreground/10",
        className
      )}
    >
      {children}
    </div>
  );
}
