import React from "react"

import * as RemoteData from "@/lib/remote-data"

import type { Menu } from "@/features/menu/types"
import { useEnv } from "@/stores/env"
import { fetchMenu } from "../api/endpoints/catalog/externalorganisations/[id]/offerings"

type T = RemoteData.RemoteData<unknown, Menu>
type Cache = Readonly<Record<string, T | undefined>>

type Context = Readonly<{ read: (id: string) => T }>
const Context = React.createContext<Context>({ read: () => RemoteData.initial })

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [cache, setCache] = React.useState<Cache>({})

  function read(id: string): T {
    const menu = cache[id] ?? RemoteData.initial

    React.useEffect(() => {
      if (RemoteData.isSuccess(menu)) {
        return
      }

      let ignore = false

      RemoteData.map(env, ({ API_URL }) => {
        setCache((cache) => {
          return { ...cache, [id]: RemoteData.pending }
        })

        fetchMenu(API_URL, id)
          .then((menu) => {
            if (ignore) return
            setCache((cache) => {
              return { ...cache, [id]: RemoteData.success(menu) }
            })
          })
          .catch((error) => {
            if (ignore) return
            setCache((cache) => {
              return { ...cache, [id]: RemoteData.failure(error) }
            })
          })
      })

      return () => {
        ignore = true
      }
    }, [id, JSON.stringify(env)])

    return menu
  }

  return <Context.Provider value={{ read }}>{children}</Context.Provider>
}

export function useMenu(id: string) {
  const { read } = React.useContext(Context)
  return read(id)
}
