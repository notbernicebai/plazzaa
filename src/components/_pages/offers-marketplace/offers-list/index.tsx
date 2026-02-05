import * as Wouter from "wouter"

import * as RD from "@/lib/remote-data"

import { OfferCard } from "../offer-card"
import { OffersLoading } from "../offers-loading"

import { useBusinessesMap } from "@/features/business/stores"
import { useSearchTerm, useOffersTab } from "@/hooks/offers"
import { useActiveSpecialOffers } from "@/stores/special-offers"
import {
  searchOffers,
  isOfferToday,
  isOfferWeekend,
  isOfferComingSoon,
  isOfferExpiringSoon,
} from "@/utils/offer"

export function OffersList() {
  const remoteOffers = useActiveSpecialOffers()
  const remoteBusinesses = useBusinessesMap()
  const searchTerm = useSearchTerm()
  const offersTab = useOffersTab()

  const searchedOffers = RD.map(remoteOffers, (offers) => {
    const searched = searchOffers(searchTerm, offers)

    switch (offersTab) {
      case "all":
        return searched
      case "today":
        return searched.filter(isOfferToday)
      case "weekend":
        return searched.filter(isOfferWeekend)
      case "coming-soon":
        return searched.filter(isOfferComingSoon)
      case "expiring-soon":
        return searched.filter(isOfferExpiringSoon)
      case null:
        return []
      default:
        return offersTab satisfies never
    }
  })

  const offersWithBusinesses = RD.bind(searchedOffers, (offers) => {
    return RD.bind(remoteBusinesses, (businesses) => {
      return RD.of(
        offers.map((offer) => {
          const business = businesses[offer.offeredBy.id]
          return { id: offer.id, offer, business }
        }),
      )
    })
  })

  if (offersTab === null) {
    return <Wouter.Redirect to="/page-not-found" replace={true} />
  }

  return (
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
  )
}
