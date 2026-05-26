import type { BusinessT } from "@/types/business"
import criteriaData from "@/data/recommendations/criteria.json"

type Filter = {
  categories: string[]
  subcategories: string[]
  tags: string[]
  amenities: string[]
}

type Criterion = {
  score: number
  filter: Filter
}

const criteria = criteriaData as Record<string, Criterion>

export type ScoredBusiness = {
  business: BusinessT
  score: number
  matches: string[]
}

/**
 * A pure function that calculates and ranks business recommendations
 * based on city and selected criteria.
 */
export function calculate(
  businesses: readonly BusinessT[],
  city: string,
  criteriaArray: string[],
): ScoredBusiness[] {
  // 1. Filter by City
  const candidates = businesses.filter(
    (b) => b.city.toLowerCase() === city.toLowerCase(),
  )

  // 2. Score each candidate
  const scored = candidates.map((business) => {
    let totalScore = 0
    const matches: string[] = []

    criteriaArray.forEach((key) => {
      const criterion = criteria[key]
      if (!criterion) return

      const { score, filter } = criterion
      let isMatch = false

      // Check Category
      if (
        filter.categories.length > 0 &&
        filter.categories.some(
          (c) => c.toLowerCase() === business.category.toLowerCase(),
        )
      ) {
        isMatch = true
      }

      // Check Subcategory
      if (
        !isMatch &&
        filter.subcategories.length > 0 &&
        filter.subcategories.some((s) =>
          business.subcategories.some(
            (bs) => bs.toLowerCase() === s.toLowerCase(),
          ),
        )
      ) {
        isMatch = true
      }

      // Check Tags
      if (
        !isMatch &&
        filter.tags.length > 0 &&
        filter.tags.some((t) =>
          business.tags.some((bt) => bt.toLowerCase() === t.toLowerCase()),
        )
      ) {
        isMatch = true
      }

      // Check Amenities
      if (
        !isMatch &&
        filter.amenities.length > 0 &&
        filter.amenities.some((a) =>
          business.amenities.some((ba) => ba.toLowerCase() === a.toLowerCase()),
        )
      ) {
        isMatch = true
      }

      if (isMatch) {
        totalScore += score
        matches.push(key)
      }
    })

    // Add rating as tie-breaker (0-5 range)
    totalScore += business.rating

    return {
      business,
      score: totalScore,
      matches,
    }
  })

  // 3. Filter out zero-matches, Sort by score DESC, and return
  return scored
    .filter((s) => s.score > 5) // Minimum score to be relevant (rating alone isn't enough)
    .sort((a, b) => b.score - a.score)
}
