export function getMonday(date: Date): Date {
  const result = new Date(date);

  const day = result.getDay();
  const difference = (day + 6) % 7;

  result.setDate(result.getDate() - difference);
  result.setHours(0, 0, 0, 0);

  return result;
}

export function getWeekDays(date: Date): Date[] {
  const monday = getMonday(date);
  const weekDays: Date[] = [];

  for (let i = 0; i < 7; i++) {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    weekDays.push(day);
  }

  return weekDays;
}

export function changeWeek(date: Date, direction: number): Date {
  const newDate = new Date(date);

  newDate.setDate(newDate.getDate() + direction * 7);

  return newDate;
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getISOWeekNumber(date: Date): number {
  const target = new Date(date);

  // Move to the Thursday of the current week
  target.setDate(target.getDate() + 4 - (target.getDay() || 7));

  // Find the first day of the ISO year
  const yearStart = new Date(target.getFullYear(), 0, 1);

  // Calculate the ISO week number
  return Math.ceil(
    ((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
  );
}
