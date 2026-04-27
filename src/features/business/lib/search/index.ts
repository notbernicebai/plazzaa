import type { Business } from "@/types/business"
import Fuse from "fuse.js"

export function forTerm(
  term: string,
  businesses: readonly Business[],
): readonly Business[] {
  if (term.trim() === "") return []

  const keys = ["name"]

  const threshold = 0.4
  const fuse = new Fuse(businesses, { keys, threshold })
  const results = fuse.search(term)

  return results.map((result) => result.item)
}
