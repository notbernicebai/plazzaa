import { groupBy, type Grouping } from "@/lib/record"
import type { Business } from "@/features/business/types"

export function byCity(businesses: readonly Business[]): Grouping<Business> {
  return groupBy(businesses, "city")
}

export function byTown(businesses: readonly Business[]): Grouping<Business> {
  return groupBy(businesses, "town")
}

export function byCategory(
  businesses: readonly Business[],
): Grouping<Business> {
  return groupBy(businesses, "category")
}

export function byTag(businesses: readonly Business[]): Grouping<Business> {
  return groupBy(businesses, "tags")
}

export function byAmenity(businesses: readonly Business[]): Grouping<Business> {
  return groupBy(businesses, "amenities")
}
