"use client";

import { Menu } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { SearchInput } from "@/components/ui/SearchInput";
import { cn } from "@/lib/cn";

interface PageHeaderProps {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  title,
  breadcrumbs,
  search,
  onSearchChange,
  searchPlaceholder,
  children,
}: PageHeaderProps) {
  const setSidebarOpen = useUIStore((s) => s.setSidebarOpen);

  return (
    <header className="mb-4 animate-fade-in-up">
      {breadcrumbs && (
        <p className="mb-2 hidden text-xs text-muted sm:block">
          {breadcrumbs.map((b, i) => (
            <span key={b.label}>
              {i > 0 && " / "}
              {b.label}
            </span>
          ))}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            className="shrink-0 rounded-lg p-2 hover:bg-foreground/5 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="truncate text-xl font-semibold tracking-tight">
            {title}
          </h1>
        </div>

        <div
          className={cn(
            "flex flex-col gap-2 sm:flex-row sm:items-center",
            onSearchChange && "sm:gap-3"
          )}
        >
          {onSearchChange && (
            <SearchInput
              value={search ?? ""}
              onChange={onSearchChange}
              placeholder={searchPlaceholder}
              className="w-full sm:w-56 lg:w-64"
            />
          )}
          {children && (
            <div className="flex shrink-0 items-center gap-2">{children}</div>
          )}
        </div>
      </div>
    </header>
  );
}
