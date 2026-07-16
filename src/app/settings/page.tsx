"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useHabitStore } from "@/store/useHabitStore";
import { useTodoStore } from "@/store/useTodoStore";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getGreeting } from "@/lib/dates";

export default function SettingsPage() {
  const { profile, updateProfile, clearAll } = useHabitStore();
  const { clearAll: clearTodos } = useTodoStore();
  const { resolvedTheme } = useTheme();
  const [clearOpen, setClearOpen] = useState(false);

  const handleClearAll = () => {
    clearAll();
    clearTodos();
    setClearOpen(false);
  };

  return (
    <>
      <PageHeader
        title="Settings"
        breadcrumbs={[{ label: "Home" }, { label: "Settings" }]}
      />

      <div className="mx-auto max-w-lg space-y-4 animate-fade-in-up">
        <GlassCard>
          <h2 className="mb-1 text-sm font-semibold">Profile</h2>
          <p className="mb-4 text-xs text-muted">
            Used in greetings across the app — e.g.{" "}
            <span className="font-medium text-foreground">
              {getGreeting(profile.name || "Lasha")}
            </span>
          </p>
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            enterKeyHint="done"
            placeholder="Lasha"
            value={profile.name ?? ""}
            onChange={(e) =>
              updateProfile({ name: e.target.value || undefined })
            }
          />          
        </GlassCard>

        <GlassCard>
          <h2 className="mb-4 text-sm font-semibold">Appearance</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Theme</p>
              <p className="text-xs text-muted">
                Currently {resolvedTheme ?? "dark"} mode
              </p>
            </div>
            <ThemeToggle />
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="mb-1 text-sm font-semibold text-red-400/90">
            Danger Zone
          </h2>
          <p className="mb-4 text-xs text-muted">
            Permanently remove all habits, completion history, to-dos, and your
            profile from this browser.
          </p>
          <Button variant="danger" size="sm" onClick={() => setClearOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Clear all data
          </Button>
        </GlassCard>
      </div>

      <Modal
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        title="Clear all data?"
      >
        <p className="text-sm text-muted">
          This will permanently delete all habits, logs, to-dos, and your
          profile from this browser. This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setClearOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleClearAll}>
            <Trash2 className="h-4 w-4" />
            Delete everything
          </Button>
        </div>
      </Modal>
    </>
  );
}
