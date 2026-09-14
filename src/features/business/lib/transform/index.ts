import { Temporal } from "temporal-polyfill"

import type { Business as BusinessApi } from "@/features/business/api/types"
import type { BusinessT } from "@/types/business"

const parse = (time: string) => {
  const regexp = /^T(?<hours>\d\d):(?<minutes>\d\d):(?<seconds>\d\d)Z$/m
  const match = time.match(regexp)

  if (match === null || match.groups === undefined) {
    throw new Error(`failed to parse business hours ${time}`)
  }

  const hours = parseInt(match.groups.hours)
  const minutes = parseInt(match.groups.minutes)
  const seconds = parseInt(match.groups.seconds)

  return new Temporal.PlainTime(hours, minutes, seconds)
}

export function toBusiness(business: BusinessApi): BusinessT {
  const amenities = business.amenities.map((item) => item.name.trim())
  const [category] = business.businessCategory.map((item) => item.trim())
  const tags = business.themes
    .map((item) => item.name.trim())
    .filter((item) => !/discounts/i.test(item))
  const logo = business.logo.contentUrl.url

  const subcategories = business.businessSubCategory.map((item) => item.trim())
  const city = business.city.trim()
  const town = business.town.trim()
  const rating = business.rating
  const payments = business.paymentOptions
  const name = business.name.trim()
  const id = business.id
  const telephone = business.telephone.trim()
  const description = business.description.trim()
  const street = business.street.trim()
  const hours = business.openingHours.map((hours) => {
    const opens = parse(hours.opens)
    const closes = parse(hours.closes)

    return {
      day: hours.dayOfWeek,
      opens: opens,
      closes: closes,
    }
  })

  const minGroupSize = business.minGroupSize ?? null
  const maxGroupSize = business.maxGroupSize ?? null
  const ambience = (business.ambienceTypes ?? []).map((item) => item.trim())
  const averageSpent = business.averageSpent ?? null
  const costOfReservation = business.costOfReservation ?? null
  const images = Object.values(business.imageGallery ?? {})
    .map((item) => item.contentUrl.url.trim())
    .filter((url) => url !== "")
  const occasions = (business.occasions ?? []).map((item) => item.trim())
  const vibes = (business.vibeTypes ?? []).map((item) => item.trim())

  return {
    amenities,
    category,
    subcategories,
    city,
    town,
    rating,
    payments,
    name,
    id,
    telephone,
    tags,
    logo,
    description,
    street,
    hours,
    minGroupSize,
    maxGroupSize,
    ambience,
    averageSpent,
    costOfReservation,
    images,
    occasions,
    vibes,
  }
}
