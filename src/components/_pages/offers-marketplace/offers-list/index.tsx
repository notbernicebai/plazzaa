import * as Wouter from "wouter"

import * as RD from "@/lib/remote-data"

import { OfferCard } from "../offer-card"
import { OffersLoading } from "../offers-loading"

import { useSearchTerm, useOffersTab } from "@/hooks/offers"
import { useOffers } from "@/stores/special-offers"
import {
  searchOffers,
  isOfferToday,
  isOfferWeekend,
  isOfferComingSoon,
  isOfferExpiringSoon,
} from "@/utils/offer"

export function OffersList() {
  const offers = useOffers()
  const searchTerm = useSearchTerm()
  const offersTab = useOffersTab()

  const searchedOffers = RD.map(offers, (offers) => {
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

  if (offersTab === null) {
    return <Wouter.Redirect to="/page-not-found" replace={true} />
  }

  return (
    <ul className="flex flex-col gap-4 grow">
      {RD.fold3Unsafe(searchedOffers, {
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
