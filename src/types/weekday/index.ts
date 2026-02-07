const WEEKDAY = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
]

export type Weekday = (typeof WEEKDAY)[number]

export function isWeekday(value: unknown): value is Weekday {
  return WEEKDAY.includes(value as Weekday)
}
