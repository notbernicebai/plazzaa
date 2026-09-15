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

export function rankByUserPlan(business: BusinessT): number {
  throw "unimplemented"
}
