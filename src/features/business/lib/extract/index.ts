import { get } from "@/lib/record"
import type { BusinessT } from "@/types/business"

export function amenities(businesses: readonly BusinessT[]): readonly string[] {
  return get("amenities", businesses).flat(1).sort()
}

export function tags(businesses: readonly BusinessT[]): readonly string[] {
  return get("tags", businesses).flat(1).sort()
}

export function cities(businesses: readonly BusinessT[]): readonly string[] {
  return get("city", businesses).sort()
}

export function towns(businesses: readonly BusinessT[]): readonly string[] {
  return get("town", businesses).sort()
}

export function categories(
  businesses: readonly BusinessT[],
): readonly string[] {
  return get("category", businesses).sort()
}

export function payments(businesses: readonly BusinessT[]): readonly string[] {
  return get("payments", businesses).flat(1).sort()
}

export function subcategories(
  businesses: readonly BusinessT[],
): readonly string[] {
  return get("subcategories", businesses).sort()
}
