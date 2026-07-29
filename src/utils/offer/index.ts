import Fuse from "fuse.js"
import type { SpecialOffer } from "@/types/special-offer"
import type { Weekday } from "@/types/weekday"

export function calculateOfferDiscountPercentage(
  offer: SpecialOffer,
): number | undefined {
  const original = offer.originalPrice.price
  const discount = offer.discountPrice?.price

  if (discount === undefined || original === 0) return

  return Math.round((discount * 100) / original)
}

export function searchOffers(
  value: string,
  offers: readonly SpecialOffer[],
): readonly SpecialOffer[] {
  if (value.trim() === "") return offers

  const keys = [
    "name",
    "description",
    "categories",
    "offeredBy.name",
    "offeredBy.city",
    "offeredBy.town",
  ]

  const threshold = 0.4
  const fuse = new Fuse(offers, { keys, threshold })
  const results = fuse.search(value)

  return results.map((result) => result.item)
}

export function getFeaturedOffer(
  offers: readonly SpecialOffer[],
): SpecialOffer | undefined {
  const filtered = offers.filter((offer) => {
    return offer.id === "ea1b1638-334c-4391-8401-a6122963b686"
  })

  return filtered[0] ?? offers[0]
}

export function getOffersAvailableToday(
  offers: readonly SpecialOffer[],
): readonly SpecialOffer[] {
  return offers.filter(isOfferToday)
}

export function isOfferToday(offer: SpecialOffer): boolean {
  const today = new Date()
  const weekday = new Intl.DateTimeFormat("en-NG", { weekday: "long" })
    .format(today)
    .toUpperCase()

  return offer.recurrentDaysOfWeek.includes(weekday.toUpperCase() as Weekday)
}

export function getOffersWeekend(
  offers: readonly SpecialOffer[],
): readonly SpecialOffer[] {
  return offers.filter(isOfferWeekend)
}

export function isOfferWeekend(offer: SpecialOffer): boolean {
  return (
    offer.recurrentDaysOfWeek.includes("SATURDAY") ||
    offer.recurrentDaysOfWeek.includes("SUNDAY")
  )
}

export function getOffersComingSoon(
  offers: readonly SpecialOffer[],
): readonly SpecialOffer[] {
  return offers.filter(isOfferComingSoon)
}

export function isOfferComingSoon(offer: SpecialOffer): boolean {
  const today = new Date().getTime()
  const startDate = offer.startDate?.getTime()
  if (startDate === undefined) return false

  const difference = (startDate - today) / (24 * 60 * 60 * 1000)

  if (difference <= 0) return false
  if (7 < difference) return false

  return true
}

export function getOffersExpiringSoon(
  offers: readonly SpecialOffer[],
): readonly SpecialOffer[] {
  return offers.filter(isOfferExpiringSoon)
}

export function isOfferExpiringSoon(offer: SpecialOffer): boolean {
  const today = new Date().getTime()
  const endDate = offer.endDate?.getTime()
  if (endDate === undefined) return false

  if (endDate < today) return false

  const daysTillExpiry = (endDate - today) / (24 * 60 * 60 * 1000)

  return daysTillExpiry < 7
}

export function isOfferRecentlyCreated(offer: SpecialOffer): boolean {
  const today = new Date().getTime()
  const createdOn = offer.createdOn.getTime()

  const difference = (today - createdOn) / (24 * 60 * 60 * 1000)

  if (difference < 0) return false // technically impossible
  if (7 < difference) return false

  return true
}

export function isOfferExpired(offer: SpecialOffer): boolean {
  const today = new Date().getTime()

  const endDate = offer.endDate?.getTime()

  if (endDate === undefined) return false

  return endDate < today
}

export function isOfferNotExpired(offer: SpecialOffer): boolean {
  const today = new Date().getTime()
  const endDate = offer.endDate?.getTime()

  if (endDate === undefined) return true

  return today < endDate
}
