export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  note?: string;
  data?: Record<string, unknown>;
  createdAt: string;
}

export function getLogNote(log: HabitLog): string | undefined {
  if (log.note?.trim()) return log.note.trim();

  const data = log.data;
  if (!data) return undefined;

  if (typeof data.notes === "string" && data.notes.trim()) {
    return data.notes.trim();
  }

  const parts: string[] = [];
  if (data.exerciseName) parts.push(String(data.exerciseName));
  if (data.weightKg) parts.push(`${data.weightKg}kg`);
  if (data.sets && data.reps) parts.push(`${data.sets}×${data.reps}`);
  if (data.durationMin) parts.push(`${data.durationMin}min`);
  if (data.minutes) parts.push(`${data.minutes}min`);
  if (data.pages) parts.push(`${data.pages} pages`);
  if (data.topic) parts.push(String(data.topic));

  return parts.length > 0 ? parts.join(" · ") : undefined;
}
