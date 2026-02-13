import * as Wouter from "wouter"

import * as RD from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

import { Search } from "@/components/_pages/offers-marketplace/search-bar"
import { useOffers } from "@/stores/special-offers"
import { OffersLoading } from "@/components/_pages/offers-marketplace/offers-loading"
import { OffersListEmpty } from "@/components/_pages/offers-marketplace/no-offers-found"
import { OfferCard } from "@/components/_pages/offers-marketplace/offer-card"
import * as AppliedFilters from "@/components/applied-filters"

import { searchOffers } from "@/utils/offer"
import React from "react"
import { useOffersFilters } from "@/hooks/offers"
import { useToken } from "@/stores/token"

export function OffersSearchResults() {
  const offers = useOffers()
  const [filters] = useOffersFilters()
  const [params] = Wouter.useSearchParams()

  const [token] = useToken()

  if (token === null) {
    return (
      <Wouter.Redirect
        to="/auth/sign-in?redirect=/offers-marketplace/all"
        replace
      />
    )
  }

  const search = params.get("search") ?? ""

  const filteredOffers = RD.map(offers, (offers) => {
    const searched = searchOffers(search, offers)

    if (filters === null) {
      return searched
    }

    return searched.filter((offer) => {
      const price = offer.discountPrice?.price ?? offer.originalPrice.price
      const city = offer.offeredBy.city
      const category = offer.category
      const days = offer.recurrentDaysOfWeek.map((_) => _.toLowerCase())

      const isInCity = filters.city === null ? true : city === filters.city
      const isInPriceRange =
        (filters.price.min ?? 0) <= price &&
        price <= (filters.price.max ?? Infinity)
      const hasCategory =
        filters.category === null || category === undefined
          ? true
          : category === filters.category
      const isOnDay =
        filters.days.length === 0
          ? true
          : filters.days.some((day) => days.includes(day))

      return isInCity && isInPriceRange && isOnDay && hasCategory
    })
  })

  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  })

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <div className="grow flex flex-col gap-6 p-4">
        <header>
          <h1 className="text-center text-neutral-600 text-xl font-semibold">
            Special Offer Deals
          </h1>
        </header>
        <Search />
        {filters !== null && (
          <AppliedFilters.Root>
            {filters.city && (
              <AppliedFilters.Chip name="city" value={filters.city} />
            )}

            {filters.category && (
              <AppliedFilters.Chip name="category" value={filters.category} />
            )}

            {filters.price.min && (
              <AppliedFilters.Chip
                name="price"
                value={`above ${formatter.format(filters.price.min)}`}
              />
            )}

            {filters.price.max && (
              <AppliedFilters.Chip
                name="price"
                value={`below ${formatter.format(filters.price.max)}`}
              />
            )}

            {filters.days.map((day) => {
              return <AppliedFilters.Chip key={day} name="day" value={day} />
            })}
          </AppliedFilters.Root>
        )}

        <ul className="flex flex-col gap-4 grow">
          {RD.fold3Unsafe(filteredOffers, {
            onNone: (): React.ReactNode => {
              return <OffersLoading />
            },
            onSuccess: (offers): React.ReactNode => {
              if (offers.length === 0) {
                return <OffersListEmpty />
              }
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
      </div>
    </section>
  )
}
