import type { PriceSpecification } from "../price-specification"
import type { Weekday } from "../weekday"

export type SpecialOffer = Readonly<{
  id: string
  name: string
  description: string
  category?: string
  createdOn: Date
  offeredBy: Readonly<{
    id: string
    name: string
    logo: string
    city: string
    town: string
    category: string
  }>
  endDate?: Date
  startDate?: Date
  originalPrice: PriceSpecification
  discountPrice: PriceSpecification | undefined
  recurrentDaysOfWeek: readonly Weekday[]
}>
