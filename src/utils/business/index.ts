import Fuse from "fuse.js"
import { Temporal } from "temporal-polyfill"

import type { BusinessT as BusinessT } from "@/types/business"

export function search(
  value: string,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  if (value.trim() === "") return businesses

  const keys: (keyof BusinessT)[] = [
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

export function formatHours(time: Temporal.PlainTime): string {
  const formattedHours = `${(time.hour % 12).toString().padStart(2, "0")}`
  const formattedMinutes = `${time.minute.toString().padStart(2, "0")}`
  return `${formattedHours}:${formattedMinutes} ${time.hour < 12 ? "AM" : "PM"}`
}

export function isOpen(business: BusinessT): boolean {
  const now = Temporal.Now.plainDateTimeISO()

  const weekday = now.toLocaleString("en-NG", {
    weekday: "long",
  })

  const { opens, closes } = business.hours.find((item) => {
    return item.day === weekday.toUpperCase()
  })!

  const compareOpen = Temporal.PlainTime.compare(opens, now.toPlainTime())
  const compareClosed = Temporal.PlainTime.compare(now.toPlainTime(), closes)

  return compareOpen < 1 && compareClosed < 0
}

export function getHours(business: BusinessT, day: "today") {
  const now = Temporal.Now.plainDateTimeISO()
  const weekday = now.toLocaleString("en-NG", {
    weekday: "long",
  })

  return business.hours.find((item) => {
    switch (day) {
      case "today": {
        return item.day === weekday.toUpperCase()
      }
    }
  })!
}

export function getCities(businesses: readonly BusinessT[]): readonly string[] {
  const items = new Set(businesses.map((b) => b.city))
  return [...items]
}

export function getTowns(
  businesses: readonly BusinessT[],
  city?: string,
): readonly string[] {
  const businessesInCity =
    city === undefined ? businesses : businesses.filter((b) => b.city === city)
  const items = new Set(businessesInCity.map((b) => b.town))
  return [...items]
}

type T = Record<string, readonly string[]>

export function getCitiesWithTowns(
  businesses: readonly BusinessT[],
): Readonly<T> {
  const map: Map<string, Set<string>> = new Map()

  for (const { city, town } of businesses) {
    if (!map.has(city)) {
      map.set(city, new Set())
    }

    map.get(city)!.add(town)
  }

  const arrayed = Array.from(map).map(
    ([key, value]) => [key, Array.from(value)] as const,
  )

  return Object.fromEntries(arrayed) as Readonly<T>
}

export function getOccasions(
  businesses: readonly BusinessT[],
): readonly string[] {
  const items = new Set(businesses.flatMap((b) => b.occasions))
  return [...items]
}

export function getVibes(businesses: readonly BusinessT[]): readonly string[] {
  const items = new Set(businesses.flatMap((b) => b.vibes))
  return [...items]
}

export function getCategories(
  businesses: readonly BusinessT[],
): readonly string[] {
  const items = new Set(businesses.map((b) => b.category))
  return [...items]
}

export function getSubcategories(
  businesses: readonly BusinessT[],
): readonly string[] {
  const items = new Set(businesses.flatMap((b) => b.subcategories))
  return [...items]
}

export function formatRating(business: BusinessT) {
  const format = new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  })

  return format.format(business.rating)
}

export function rankByDataQuality(business: BusinessT): number {
  let score = 0

  if (business.occasions.length > 0) {
    score += Math.min(30, 20 + (business.occasions.length - 1) * 2.5)
  }

  if (business.images.length > 0) {
    score += Math.min(20, 10 + (business.images.length - 1) * 2)
  }

  if (
    business.averageSpent !== null &&
    typeof business.averageSpent.price === "number"
  ) {
    score += 15
  }

  if (30 < business.description.length) {
    score += business.description.length >= 300 ? 10 : 5
  }

  if (business.vibes.length > 0) score += 5
  if (business.ambience.length > 0) score += 5

  if (business.minGroupSize !== null || business.maxGroupSize !== null) {
    score += 5
  }

  if (business.costOfReservation !== null) {
    score += 5
  }

  if (business.hours.length > 0) {
    score += 5
  }

  if (business.street !== "" && business.street !== "No Street") score += 2.5
  if (business.telephone !== "" && business.telephone !== "No Telephone") {
    score += 2.5
  }

  score += Math.round(Math.max(0, Math.min(5, business.rating ?? 0)) / 2)

  return score
}

export function sortByDataQuality(
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  return [...businesses].sort(
    (a, b) => rankByDataQuality(b) - rankByDataQuality(a),
  )
}

export type UserPlan = {
  readonly occasion?: string
  readonly city?: string
  readonly town?: string
  readonly groupSize?: string
  readonly budget?: string
  readonly vibe?: readonly string[]
  readonly venue?: readonly string[]
  readonly date?: string
}

export function rankByUserPlan(business: BusinessT, plan: UserPlan): number {
  let score = 0

  if (
    plan.town !== undefined &&
    business.town.toLowerCase() === plan.town.toLowerCase()
  ) {
    score += 25
  }

  if (plan.occasion !== undefined) {
    const targetOccasion = plan.occasion.toLowerCase()
    if (business.occasions.some((o) => o.toLowerCase() === targetOccasion)) {
      score += 25
    }
  }

  if (plan.vibe !== undefined && plan.vibe.length > 0) {
    let matchedVibes = 0
    for (const vibe of plan.vibe) {
      const targetVibe = vibe.toLowerCase()
      if (business.vibes.some((bv) => bv.toLowerCase() === targetVibe)) {
        matchedVibes += 1
      }
    }
    score += Math.min(30, matchedVibes * 10)
  }

  if (plan.venue !== undefined && plan.venue.length > 0) {
    if (plan.venue.includes("anything")) {
      score += 15
    } else {
      let matchedVenues = 0
      for (const venue of plan.venue) {
        const targetVenue = venue.toLowerCase()
        if (
          business.subcategories.some((s) => s.toLowerCase() === targetVenue)
        ) {
          matchedVenues += 1
        }
      }
      if (matchedVenues > 0) {
        score += Math.min(25, 15 + (matchedVenues - 1) * 5)
      }
    }
  }

  if (
    plan.budget !== undefined &&
    business.averageSpent !== null &&
    typeof business.averageSpent.price === "number"
  ) {
    const price = business.averageSpent.price
    let min = 0
    let max = Infinity

    if (plan.budget === "15k-20k") {
      min = 15_000
      max = 20_000
    } else if (plan.budget === "25k-40k") {
      min = 25_000
      max = 40_000
    } else if (plan.budget === "50k-plus") {
      min = 50_000
      max = Infinity
    }

    if (price >= min && price <= max) {
      score += 20
    } else if (
      price >= min * 0.75 &&
      (max === Infinity || price <= max * 1.25)
    ) {
      score += 10
    }
  }

  if (plan.groupSize !== undefined) {
    let reqMin = 1
    let reqMax = Infinity

    if (plan.groupSize === "1-5") {
      reqMin = 1
      reqMax = 5
    } else if (plan.groupSize === "6-10") {
      reqMin = 6
      reqMax = 10
    } else if (plan.groupSize === "11-15") {
      reqMin = 11
      reqMax = 15
    } else if (plan.groupSize === "15-plus") {
      reqMin = 15
      reqMax = Infinity
    }

    if (business.minGroupSize === null && business.maxGroupSize === null) {
      score += 5
    } else {
      const bMin = business.minGroupSize ?? 1
      const bMax = business.maxGroupSize ?? Infinity
      if (bMin <= reqMax && bMax >= reqMin) {
        score += 15
      }
    }
  }

  score += Math.max(0, Math.min(5, business.rating ?? 0))

  return score
}

export function sortByUserPlan(
  businesses: readonly BusinessT[],
  plan: UserPlan,
): readonly BusinessT[] {
  return [...businesses].sort((a, b) => {
    const scoreA = rankByUserPlan(a, plan)
    const scoreB = rankByUserPlan(b, plan)
    if (scoreB !== scoreA) {
      return scoreB - scoreA
    }
    return rankByDataQuality(b) - rankByDataQuality(a)
  })
}
