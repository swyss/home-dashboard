// utils/dateUtils.ts

// ---------------------------------------------------------------------------
// Local-timezone date helpers. Never use toISOString() for calendar dates:
// it converts to UTC and shifts the day in positive-offset timezones (CH).
// ---------------------------------------------------------------------------

// Local YYYY-MM-DD without UTC conversion
export function toLocalIso(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Parse a YYYY-MM-DD string into a local-midnight Date
export function fromLocalIso(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

// Monday-based weekday index (0=Mon .. 6=Sun)
export function mondayIndex(date: Date): number {
  return (date.getDay() + 6) % 7
}

export function isSameDay(a: Date, b: Date): boolean {
  return toLocalIso(a) === toLocalIso(b)
}

export function isToday(date: Date): boolean {
  return isSameDay(date, new Date())
}

// Build a 6x7 calendar grid (42 days) starting on the Monday of the week
// containing the first day of the given month
export function monthGrid(cursor: Date): Date[] {
  const first = startOfMonth(cursor)
  const offset = mondayIndex(first)
  const start = addDays(first, -offset)
  return Array.from({ length: 42 }, (_, i) => addDays(start, i))
}

// Return the Monday->Sunday range for the week containing the given date
export function weekRange(date: Date): { start: Date; end: Date; days: Date[] } {
  const offset = mondayIndex(date)
  const start = addDays(date, -offset)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  return { start, end: days[6], days }
}
