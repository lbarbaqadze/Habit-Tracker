"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search habits...",
  className,
}: SearchInputProps) {
  return (
    <div
      className={cn("search-field", className)}
      data-has-value={value ? "true" : undefined}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="search-field-icon" aria-hidden />
      </div>

      <input
        type="text"
        role="searchbox"
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        data-has-value={value ? "true" : undefined}
        className="search-field-input"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-muted transition-colors hover:text-foreground"
          aria-label="Clear search"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground/5 hover:bg-foreground/10">
            <X className="h-3 w-3" />
          </span>
        </button>
      )}
    </div>
  );
}
