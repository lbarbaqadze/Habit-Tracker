"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListChecks,
  CheckSquare,
  BarChart3,
  History,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { NAV_ICON_COLORS } from "@/lib/categories";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Greeting } from "@/components/ui/Greeting";
import { useUIStore } from "@/store/useUIStore";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { href: "/", label: "Dashboard", icon: LayoutDashboard },
      { href: "/todo", label: "To-Do", icon: CheckSquare },
      { href: "/habits", label: "Habits", icon: ListChecks },
    ],
  },
  {
    label: "Activity",
    items: [
      { href: "/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/history", label: "History", icon: History },
    ],
  },
  {
    label: "Other",
    items: [{ href: "/settings", label: "Settings", icon: Settings }],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt=""
            width={28}
            height={28}
            className="shrink-0 rounded-lg"
          />
          <span className="text-sm font-semibold tracking-tight">Habit Tracker</span>
        </div>
        <button
          type="button"
          className="lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5 text-muted" />
        </button>
      </div>

      <div className="px-4 pb-3">
        <Greeting className="text-xs font-medium" />
        <p className="text-[10px] text-muted">Track your daily habits</p>
        <div className="mt-3">
          <ThemeToggle className="w-full justify-start" />
        </div>
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto px-2">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                const colors = NAV_ICON_COLORS[item.href];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-all duration-300",
                        active
                          ? "bg-foreground/6 text-foreground"
                          : "text-muted hover:bg-foreground/4 hover:text-foreground"
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-slate-400" />
                      )}
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                          active ? colors.bg : "bg-transparent"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-3.5 w-3.5",
                            active ? colors.color : "text-muted"
                          )}
                        />
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="glass-sidebar hidden w-[260px] shrink-0 lg:block">
        {content}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="glass-sidebar absolute left-0 top-0 h-full w-[260px] animate-fade-in-up">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
