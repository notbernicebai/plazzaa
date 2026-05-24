import React from "react"

import * as RemoteData from "@/lib/remote-data"

import { fetchBusinesses } from "@/features/business/api/endpoints"
import { toBusiness } from "@/features/business/lib/transform"
import { useEnv } from "@/stores/env"
import type { BusinessT } from "@/types/business"

type R = RemoteData.RemoteData<unknown, readonly BusinessT[]>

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
  // RemoteData.map(context, (businesses) => {
  // // get amenities
  // const mapped = businesses.flatMap((b) => b.amenities)
  // const unique = Array.from(new Set(mapped))
  // console.log(unique)

  // // get tags
  // const mapped = businesses.flatMap((b) => b.tags)
  // const unique = Array.from(new Set(mapped))
  // console.log(unique)

  // get categories and subcategories
  //   const mapped = businesses.map((b) => `${b.category}:${b.subcategories[0]}`)
  //   const unique = Array.from(new Set(mapped))
  //   const grouped = Object.groupBy(unique, (item) => item.split(":")[0])
  //
  //   console.log(
  //     Object.fromEntries(
  //       Object.entries(grouped).map(([k, v]) => [
  //         k,
  //         v!.map((v) => v.split(":")[1]),
  //       ]),
  //     ),
  //   )
  // })
  return context
}

export function useBusinessesMap() {
  const context = React.useContext(Context)

  return React.useMemo(() => {
    return RemoteData.map(context, (businesses) => {
      const entries = businesses.map((b) => [b.id, b] as const)
      return Object.fromEntries(entries)
    })
  }, [context])
}

export function useBusiness(id: string) {
  const context = React.useContext(Context)

  return React.useMemo(() => {
    return RemoteData.map(context, (businesses) => {
      const target = businesses.find((b) => b.id === id)

      if (target === undefined) {
        throw new Error(`[business not found]: ${id}`)
      }

      return target
    })
  }, [id, context])
}
