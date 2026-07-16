import {
  format,
  parseISO,
  subDays,
  eachDayOfInterval,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  addMonths,
  subMonths,
  isSameMonth,
  isToday,
} from "date-fns";

export function toDateKey(date: Date = new Date()): string {
  return format(date, "yyyy-MM-dd");
}

export function formatDisplayDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function formatShortDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d");
}

export function getLastNDays(n: number): string[] {
  const today = new Date();
  return eachDayOfInterval({
    start: subDays(today, n - 1),
    end: today,
  }).map(toDateKey);
}

export function getWeekDays(date: Date = new Date()): string[] {
  return eachDayOfInterval({
    start: startOfWeek(date, { weekStartsOn: 1 }),
    end: endOfWeek(date, { weekStartsOn: 1 }),
  }).map(toDateKey);
}

export function getGreeting(name?: string): string {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";

  const trimmed = name?.trim();
  return trimmed ? `${greeting}, ${trimmed}` : greeting;
}

export function getHeatmapDays(weeks: number = 12): string[] {
  const today = new Date();
  const totalDays = weeks * 7;
  return eachDayOfInterval({
    start: subDays(today, totalDays - 1),
    end: today,
  }).map(toDateKey);
}

export function getMonthGrid(date: Date): (Date | null)[][] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });
  const weeks: (Date | null)[][] = [];

  for (let i = 0; i < days.length; i += 7) {
    weeks.push(
      days.slice(i, i + 7).map((d) => (isSameMonth(d, date) ? d : null))
    );
  }
  return weeks;
}

export function formatMonthYear(date: Date): string {
  return format(date, "MMMM yyyy");
}

export { isToday, addMonths, subMonths, parseISO };
