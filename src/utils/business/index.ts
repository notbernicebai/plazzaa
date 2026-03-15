import type { Business } from "@/features/business/types"
import Fuse from "fuse.js"

export function search(
  value: string,
  businesses: readonly Business[],
): readonly Business[] {
  if (value.trim() === "") return businesses

  const keys: (keyof Business)[] = [
    "id",
    "name",
    "description",
    "category",
    "tags",
    "city",
    "town",
    "amenities",
  ]

  const threshold = 0.4
  const fuse = new Fuse(businesses, { keys, threshold })
  const results = fuse.search(value)

  return results.map((result) => result.item)
}
