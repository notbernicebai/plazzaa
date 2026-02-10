import * as RD from "@/lib/remote-data"

import { OfferCard } from "../offer-card"
import { OffersLoading } from "../offers-loading"

import { useOffers } from "@/stores/special-offers"
import {
  isOfferComingSoon,
  isOfferExpiringSoon,
  isOfferRecentlyCreated,
  isOfferToday,
  isOfferWeekend,
} from "@/utils/offer"
import { useOffersTab } from "@/hooks/offers"
import { useEnvUnsafe } from "@/stores/env"

export function OffersList() {
  const offers = useOffers()
  const tab = useOffersTab()

  const filteredOffers = RD.map(offers, (offers) => {
    switch (tab) {
      case "all":
        return offers
      case "today":
        return offers.filter(isOfferToday)
      case "weekend":
        return offers.filter(isOfferWeekend)
      case "coming-soon":
        return offers.filter(isOfferComingSoon)
      case "expiring-soon":
        return offers.filter(isOfferExpiringSoon)
      case "new":
        return offers.filter(isOfferRecentlyCreated)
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

function OffersListEmpty() {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <div className="py-12 flex flex-col items-center justify-center gap-4">
      <img
        src={`${APP_ROOT}/images/offers-cta-graphic.jpg`}
        alt="see our offers"
        className="size-48 rounded-4xl object-cover"
      />
      <header>
        <h3 className="text-lg text-neutral-400 capitalize text-center font-medium">
          no promotions found!
        </h3>
        <p className="text-center text-base text-neutral-400">
          Come back some other time to discover new adventures
        </p>
      </header>
    </div>
  )
}
