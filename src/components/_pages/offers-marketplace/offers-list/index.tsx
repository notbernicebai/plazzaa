import * as RD from "@/lib/remote-data"

import { OfferCard } from "../offer-card"
import { OffersLoading } from "../offers-loading"

import { useOffers } from "@/stores/special-offers"
import {
  isOfferNotExpired,
  isOfferComingSoon,
  isOfferExpiringSoon,
  isOfferRecentlyCreated,
  isOfferToday,
  isOfferWeekend,
} from "@/utils/offer"
import { useOffersTab } from "@/hooks/offers"
import { OffersListEmpty } from "../no-offers-found"

export function OffersList() {
  const offers = useOffers()
  const tab = useOffersTab()

  const filteredOffers = RD.map(offers, (offers) => {
    const active = offers.filter(isOfferNotExpired)

    switch (tab) {
      case "all":
        return active
      case "today":
        return active.filter(isOfferToday)
      case "weekend":
        return active.filter(isOfferWeekend)
      case "coming-soon":
        return active.filter(isOfferComingSoon)
      case "expiring-soon":
        return active.filter(isOfferExpiringSoon)
      case "new":
        return active.filter(isOfferRecentlyCreated)
      default:
        return []
    }
  })

  return (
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
  )
}
