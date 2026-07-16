"use client";

import { useState, useEffect } from "react";
import type { Habit, HabitCategory } from "@/types/habit";
import { CATEGORIES, HABIT_TEMPLATES } from "@/lib/categories";
import { useHabitStore } from "@/store/useHabitStore";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Input";
import { cn } from "@/lib/cn";

interface AddHabitModalProps {
  open: boolean;
  onClose: () => void;
  editHabit?: Habit | null;
}

export function AddHabitModal({ open, onClose, editHabit }: AddHabitModalProps) {
  const addHabit = useHabitStore((s) => s.addHabit);
  const updateHabit = useHabitStore((s) => s.updateHabit);

  const [name, setName] = useState(editHabit?.name ?? "");
  const [emoji, setEmoji] = useState(editHabit?.emoji ?? "✨");
  const [category, setCategory] = useState<HabitCategory>(
    editHabit?.category ?? "custom"
  );

  useEffect(() => {
    if (editHabit) {
      setName(editHabit.name);
      setEmoji(editHabit.emoji);
      setCategory(editHabit.category);
    } else {
      setName("");
      setEmoji("✨");
      setCategory("custom");
    }
  }, [editHabit, open]);

  const applyTemplate = (template: (typeof HABIT_TEMPLATES)[0]) => {
    setName(template.name);
    setEmoji(template.emoji);
    setCategory(template.category);
  };

  const handleSave = () => {
    if (!name.trim()) return;
    if (editHabit) {
      updateHabit(editHabit.id, { name, emoji, category });
    } else {
      addHabit({ name, emoji, category });
    }
    onClose();
    setName("");
    setEmoji("✨");
    setCategory("custom");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editHabit ? "Edit Habit" : "Add Habit"}
    >
      {!editHabit && (
        <div className="mb-4">
          <Label>Quick templates</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {HABIT_TEMPLATES.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => applyTemplate(t)}
                className="rounded-lg border border-card-border bg-foreground/5 px-2.5 py-1 text-xs transition-all duration-300 hover:bg-foreground/10"
              >
                {t.emoji} {t.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="w-20">
            <Label>Emoji</Label>
            <Input
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              className="text-center text-lg"
              maxLength={2}
            />
          </div>
          <div className="flex-1">
            <Label>Name</Label>
            <Input
              placeholder="Morning workout"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label>Category</Label>
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value as HabitCategory)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button variant="ghost" className="flex-1" onClick={onClose}>
          Cancel
        </Button>
        <Button className="flex-1" onClick={handleSave} disabled={!name.trim()}>
          {editHabit ? "Save" : "Add Habit"}
        </Button>
      </div>
    </Modal>
  );
}

interface CategoryTabsProps {
  active: HabitCategory | "all";
  onChange: (cat: HabitCategory | "all") => void;
}

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <TabButton active={active === "all"} onClick={() => onChange("all")}>
        All
      </TabButton>
      {CATEGORIES.map((c) => {
        const Icon = c.icon;
        return (
          <TabButton
            key={c.id}
            active={active === c.id}
            onClick={() => onChange(c.id)}
            className={active === c.id ? cn(c.bg, c.color) : undefined}
          >
            <Icon className="h-3 w-3" />
            {c.label}
          </TabButton>
        );
      })}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-all duration-300 cursor-pointer",
        active
          ? cn("bg-foreground/8 text-foreground", className)
          : "text-muted hover:bg-foreground/4 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
