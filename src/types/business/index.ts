import type { Temporal } from "temporal-polyfill"
import type { Weekday } from "../weekday"

export type BusinessT = Readonly<{
  amenities: readonly string[]
  category: string
  subcategories: readonly string[]
  city: string
  description: string
  id: string
  logo: string
  name: string
  payments: readonly string[]
  rating: number
  street: string
  telephone: string
  tags: readonly string[]
  town: string
  hours: readonly {
    day: Weekday
    opens: Temporal.PlainTime
    closes: Temporal.PlainTime
  }[]
}>
