import * as Wouter from "wouter"
import * as RD from "@/lib/remote-data"

import { OfferCard } from "../offer-card"
import { OffersLoading } from "../offers-loading"

import { useSearchTerm } from "@/hooks/offers"
import { useOffers } from "@/stores/special-offers"
import { searchOffers } from "@/utils/offer"
import type { Weekday } from "@/types/weekday"

export function OffersList() {
  const offers = useOffers()
  const searchTerm = useSearchTerm()
  const filters = useOfferFilters()

  const filteredOffers = RD.map(offers, (offers) => {
    const searched = searchOffers(searchTerm, offers)
    return searched.filter((offer) => {
      const price = offer.discountPrice?.price ?? offer.originalPrice.price
      const city = offer.offeredBy.city
      const category = offer.category

      const hasCategory =
        filters.category === null || category === undefined
          ? true
          : category === filters.category
      const isInCity = filters.city === null ? true : city === filters.city
      const isBelowPriceMax = price < (filters.priceMax ?? Infinity)
      const isOnDay = filters.days.some((day) =>
        offer.recurrentDaysOfWeek.includes(day),
      )

      return isInCity && isBelowPriceMax && isOnDay && hasCategory
    })
  })

  return (
    <ul className="flex flex-col gap-4 grow">
      {RD.fold3Unsafe(filteredOffers, {
        onNone: (): React.ReactNode => {
          return <OffersLoading />
        },
        onSuccess: (offers): React.ReactNode => {
          return offers.map((offer) => {
            return (
              <li key={offer.id}>
                <OfferCard offer={offer} />
              </li>
            )
          })
        },
      })}
    </ul>
  )
}

function useOfferFilters() {
  const [params] = Wouter.useSearchParams()

  const priceMax = params.get("price_max")

  return {
    days: params.getAll("day").map((_) => _.toUpperCase()) as Weekday[],
    city: params.get("city"),
    category: params.get("category"),
    priceMax: priceMax ? parseInt(priceMax) : null,
  }
}
