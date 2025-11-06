import React from "react"

import * as RemoteData from "@/lib/remote-data"

import type { Business } from "@/features/business/types"
import { fetchBusinesses } from "@/features/business/api/endpoints"
import { toBusiness } from "@/features/business/lib/transform"
import { useEnv } from "@/stores/env"

type R = RemoteData.RemoteData<unknown, readonly Business[]>

const Context = React.createContext<R>(RemoteData.initial)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [businesses, setBusinesses] = React.useState<R>(RemoteData.initial)

  React.useEffect(() => {
    RemoteData.map(env, ({ API_URL }) => {
      fetchBusinesses(API_URL)
        .then((value) => {
          const businesses = value.map(toBusiness)
          setBusinesses(RemoteData.success(businesses))
        })
        .catch((error) => setBusinesses(RemoteData.failure(error)))
    })
  }, [JSON.stringify(env)])

  return <Context.Provider value={businesses}>{children}</Context.Provider>
}

export function useBusinesses() {
  const context = React.useContext(Context)
  return context
}
