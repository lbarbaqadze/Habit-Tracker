"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  ListChecks,
  BarChart3,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/cn";

const ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "Home" },
  { href: "/todo", icon: CheckSquare, label: "To-Do" },
  { href: "/habits", icon: ListChecks, label: "Habits" },
  { href: "/analytics", icon: BarChart3, label: "Stats" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="glass-mobile-nav fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around px-2 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      {ITEMS.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10px] transition-all duration-300",
              active ? "text-foreground" : "text-muted"
            )}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
