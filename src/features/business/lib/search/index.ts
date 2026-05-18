import type { BusinessT } from "@/types/business"
import Fuse from "fuse.js"

export function forTerm(
  term: string,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  if (term.trim() === "") return []

  const keys = ["name", "description", "city", "town"]

  const threshold = 0.4
  const fuse = new Fuse(businesses, { keys, threshold })
  const results = fuse.search(term)

  return results.map((result) => result.item)
}
