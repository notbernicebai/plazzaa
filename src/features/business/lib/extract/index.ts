import type { Business } from "@/features/business/types"
import { get } from "@/lib/record"

export function amenities(businesses: readonly Business[]): readonly string[] {
  return get("amenities", businesses).flat(1).sort()
}

export function tags(businesses: readonly Business[]): readonly string[] {
  return get("tags", businesses).flat(1).sort()
}

export function cities(businesses: readonly Business[]): readonly string[] {
  return get("city", businesses).sort()
}

export function towns(businesses: readonly Business[]): readonly string[] {
  return get("town", businesses).sort()
}

export function categories(businesses: readonly Business[]): readonly string[] {
  return get("category", businesses).sort()
}

export function payments(businesses: readonly Business[]): readonly string[] {
  return get("payments", businesses).flat(1).sort()
}

export function subcategories(
  businesses: readonly Business[],
): readonly string[] {
  return get("subcategories", businesses).sort()
}
