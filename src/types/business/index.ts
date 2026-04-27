import type { Weekday } from "../weekday"

export type Business = Readonly<{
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
  hours: readonly { opens: string; closes: string; day: Weekday }[]
}>
