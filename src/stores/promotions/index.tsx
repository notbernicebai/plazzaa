import React from "react"

import * as RemoteData from "@/lib/remote-data"
import type { Promotion } from "@/types/promotion"
import { useEnv } from "@/stores/env"
import fetchPromotions from "@/api/endpoints/catalog/promotions"

type R = RemoteData.RemoteData<unknown, readonly Promotion[]>
const Context = React.createContext<R>(RemoteData.initial)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [promotions, setPromotions] = React.useState<R>(RemoteData.initial)

  React.useEffect(() => {
    let discard = false

    RemoteData.map(env, ({ API_URL }) => {
      fetchPromotions(API_URL)
        .then((value) => {
          if (discard) return
          setPromotions(RemoteData.success(value))
        })
        .catch((error) => {
          if (discard) return
          setPromotions(RemoteData.failure(error))
        })

      return () => {
        discard = true
      }
    })
  }, [JSON.stringify(env)])

  return <Context.Provider value={promotions}>{children}</Context.Provider>
}

export function usePromotions() {
  const context = React.useContext(Context)
  return context
}
