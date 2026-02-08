import { WEEKDAYS } from "@/config"

export type Weekday = (typeof WEEKDAYS)[number]

export function isWeekday(value: unknown): value is Weekday {
  return WEEKDAYS.includes(value as Weekday)
}
