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

export function formatRating(business: BusinessT) {
  const format = new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  })

  return format.format(business.rating)
}
