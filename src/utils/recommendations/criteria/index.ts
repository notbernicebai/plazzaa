/**
 * Toggles a criterion in the criteria array.
 * If it exists, it's removed. If not, it's added.
 */
export function toggle(criteria: string[], target: string): string[] {
  return criteria.includes(target)
    ? criteria.filter((item) => item !== target)
    : [...criteria, target]
}

/**
 * Removes criteria related to a specific question slug.
 * Handles dependencies (e.g. clearing 'category' also clears 'subcategory').
 * If questionSlug is undefined, returns an empty array (clears all).
 */
export function clear(
  criteria: string[],
  questionSlug: string | undefined,
): string[] {
  switch (questionSlug) {
    case undefined: {
      return []
    }
    case "category": {
      return criteria.filter(
        (item) =>
          !item.startsWith("category:") && !item.startsWith("subcategory:"),
      )
    }
    default: {
      const prefix = `${questionSlug}:`
      return criteria.filter((item) => !item.startsWith(prefix))
    }
  }
}
