import React from "react"

import * as RD from "@/lib/remote-data"
import type { SpecialOffer } from "@/types/special-offer"
import { useEnv } from "@/stores/env"
import fetchSpecialOffers from "@/api/endpoints/catalog/promotions"
import { useBusinesses } from "@/features/business/stores"

type R = RD.RemoteData<unknown, readonly SpecialOffer[]>
const Context = React.createContext<R>(RD.initial)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const businesses = useBusinesses()

  const [specialOffers, setSpecialOffers] = React.useState<R>(RD.initial)

  React.useEffect(() => {
    let discard = false

    RD.bind(env, ({ API_URL }) => {
      return RD.bind(businesses, (businesses) => {
        const map = Object.fromEntries(
          businesses.map((b) => [b.id, b] as const),
        )

        fetchSpecialOffers(API_URL)
          .then((offers) => {
            if (discard) return

            const offersWithBusinesses: readonly SpecialOffer[] = offers.map(
              (offer) => {
                const business = map[offer.offeredBy.id]
                return { ...offer, offeredBy: business }
              },
            )

            setSpecialOffers(RD.success(offersWithBusinesses))
          })
          .catch((error) => {
            if (discard) return
            setSpecialOffers(RD.failure(error))
          })

        return RD.of(null)
      })
    })

    return () => {
      discard = true
    }
  }, [JSON.stringify(env), businesses])

  return <Context.Provider value={specialOffers}>{children}</Context.Provider>
}

export function useActiveSpecialOffers() {
  const context = React.useContext(Context)
  return RD.map(context, (offers) => {
    const now = Date.now()

    return offers.filter((offer) => {
      let isActive = true

      if (offer.startDate !== undefined && now < offer.startDate.getTime()) {
        isActive = false
      }

      if (offer.endDate !== undefined && offer.endDate.getTime() < now) {
        isActive = false
      }

      return isActive
    })
  })
}

export function useOffers() {
  const context = React.useContext(Context)
  return context
}

export function useOffer(id: string) {
  const context = React.useContext(Context)
  return React.useMemo(() => {
    return RD.map(context, (offers) => {
      const offer = offers.find((offer) => offer.id === id)

      if (offer === undefined) {
        throw new Error(`[offer not found]: ${id}`)
      }

      return offer
    })
  }, [context, id])
}

export function useOffersFromBusiness(id: string) {
  const context = React.useContext(Context)
  return React.useMemo(() => {
    return RD.map(context, (offers) => {
      return offers.filter((offer) => offer.offeredBy.id === id)
    })
  }, [context, id])
}
