import React from "react"

import * as RemoteData from "@/lib/remote-data"
import type { SpecialOffer } from "@/types/special-offer"
import { useEnv } from "@/stores/env"
import fetchSpecialOffers from "@/api/endpoints/catalog/promotions"

type R = RemoteData.RemoteData<unknown, readonly SpecialOffer[]>
const Context = React.createContext<R>(RemoteData.initial)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [specialOffers, setSpecialOffers] = React.useState<R>(
    RemoteData.initial,
  )

  React.useEffect(() => {
    let discard = false

    RemoteData.map(env, ({ API_URL }) => {
      fetchSpecialOffers(API_URL)
        .then((value) => {
          if (discard) return
          setSpecialOffers(RemoteData.success(value))
        })
        .catch((error) => {
          if (discard) return
          setSpecialOffers(RemoteData.failure(error))
        })

      return () => {
        discard = true
      }
    })
  }, [JSON.stringify(env)])

  return <Context.Provider value={specialOffers}>{children}</Context.Provider>
}

export function useActiveSpecialOffers() {
  const context = React.useContext(Context)
  return RemoteData.map(context, (offers) => {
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
