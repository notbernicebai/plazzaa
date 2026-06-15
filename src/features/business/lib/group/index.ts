import { groupBy, type Grouping } from "@/lib/record"
import type { BusinessT } from "@/types/business"

export function byCity(businesses: readonly BusinessT[]): Grouping<BusinessT> {
  return groupBy(businesses, "city")
}

export function byTown(businesses: readonly BusinessT[]): Grouping<BusinessT> {
  return groupBy(businesses, "town")
}

export function byCategory(
  businesses: readonly BusinessT[],
): Grouping<BusinessT> {
  return groupBy(businesses, "category")
}

export function byTag(businesses: readonly BusinessT[]): Grouping<BusinessT> {
  return groupBy(businesses, "tags")
}

export function byAmenity(
  businesses: readonly BusinessT[],
): Grouping<BusinessT> {
  return groupBy(businesses, "amenities")
}
