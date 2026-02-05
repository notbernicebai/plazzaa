import * as RD from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

import { useActiveSpecialOffers } from "@/stores/special-offers"

import { useBusinessesMap } from "@/features/business/stores"

import { SearchBar } from "@/components/_pages/offers-marketplace/search-bar"
import {
  FeaturedOffer,
  FeaturedOfferSkeleton,
} from "@/components/_pages/offers-marketplace/featured-offer"
import { OfferCard } from "@/components/_pages/offers-marketplace/offer-card"
import { Navigation } from "@/components/_pages/offers-marketplace/navigation"
import { OffersLoading } from "@/components/_pages/offers-marketplace/offers-loading"

export function OffersMarketplace() {
  const remoteOffers = useActiveSpecialOffers()
  const remoteBusinesses = useBusinessesMap()

  const offersWithBusinesses = RD.bind(remoteOffers, (offers) => {
    return RD.bind(remoteBusinesses, (businesses) => {
      return RD.of(
        offers.map((offer) => {
          const business = businesses[offer.offeredBy.id]
          return { id: offer.id, offer, business }
        }),
      )
    })
  })

  const featuredOffer = RD.map(offersWithBusinesses, (items) => {
    const filtered = items.filter(
      (item) => item.offer.discountPrice !== undefined,
    )

    return filtered[Math.floor(Math.random() * filtered.length)]
  })

  return (
    <section className="min-h-screen flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <div className="grow flex flex-col gap-6 p-4">
        <header>
          <h1 className="text-center text-neutral-600 text-xl font-semibold">
            Special Offer Deals
          </h1>
        </header>

        {RD.fold3Unsafe(featuredOffer, {
          onNone: (): React.ReactNode => {
            return <FeaturedOfferSkeleton />
          },
          onSuccess: ({ offer, business }): React.ReactNode => {
            return <FeaturedOffer offer={offer} business={business} />
          },
        })}

        <SearchBar filterPage="#" />

        <Navigation />

        <ul className="flex flex-col gap-4 grow">
          {RD.fold3Unsafe(offersWithBusinesses, {
            onNone: (): React.ReactNode => {
              return <OffersLoading />
            },
            onSuccess: (offersWithBusinesses): React.ReactNode => {
              return offersWithBusinesses.map(({ offer, business }) => {
                return (
                  <li key={offer.id}>
                    <OfferCard offer={offer} business={business} />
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
