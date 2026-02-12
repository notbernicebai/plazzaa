import type { Weekday } from "@/types/weekday"

export type OffersFilters = Readonly<{
  days: readonly Weekday[]
  city: null | string
  category: null | string
  price: Readonly<{ min: null | number; max: null | number }>
}>

export function toParams(filters: Partial<OffersFilters>): URLSearchParams {
  const params = new URLSearchParams()

  filters.days?.forEach((day) => params.append("day", day))
  filters.city && params.append("city", filters.city)
  filters.category && params.append("category", filters.category)
  filters.price?.min && params.append("price_min", filters.price.min.toString())
  filters.price?.max && params.append("price_max", filters.price.max.toString())

  return params
}

export function fromParams(params: URLSearchParams): OffersFilters {
  const days = params.getAll("day") as Weekday[]
  const city = params.get("city")
  const category = params.get("category")
  const priceMin = params.get("price_min")
  const priceMax = params.get("price_max")

  const parsedMin = priceMin === null ? null : parseInt(priceMin)
  const parsedMax = priceMax === null ? null : parseInt(priceMax)

  return {
    days,
    city,
    category,
    price: {
      min: parsedMin === null || Number.isNaN(parsedMin) ? null : parsedMin,
      max: parsedMax === null || Number.isNaN(parsedMax) ? null : parsedMax,
    },
  }
}

export function appendParams(
  params: URLSearchParams,
  filters: Partial<OffersFilters>,
): URLSearchParams {
  const entriesA = params.entries()
  const entriesB = toParams(filters).entries()
  const entries = [...entriesA, ...entriesB]
  return new URLSearchParams(entries)
}

export function removeParams(params: URLSearchParams): URLSearchParams {
  const clone = new URLSearchParams(params)
  clone.delete("day")
  clone.delete("category")
  clone.delete("city")
  clone.delete("price_min")
  clone.delete("price_max")
  return clone
}

export function toString(filters: OffersFilters): string {
  return toParams(filters).toString()
}

export function isEmpty(filters: OffersFilters): boolean {
  return (
    filters.city === null &&
    filters.category === null &&
    filters.days.length === 0 &&
    filters.price.min === null &&
    filters.price.max === null
  )
}

export function merge(
  filterA: OffersFilters,
  filterB: OffersFilters,
): OffersFilters {
  return {
    city: filterA.city ?? filterB.city,
    category: filterA.category ?? filterB.category,
    price: filterA.price ?? filterB.price,
    days: [...new Set([...filterA.days, ...filterB.days])],
  }
}

export const empty: OffersFilters = {
  days: [],
  city: null,
  category: null,
  price: { min: null, max: null },
}
