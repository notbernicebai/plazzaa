import React from "react"

import type { Store } from "@/types/user/store"
import * as RemoteData from "@/lib/remote-data"

import * as ApiUserStore from "@/api/endpoints/core/userstores/me"
import { useEnv } from "@/stores/env"
import { useToken } from "@/stores/token"

type RemoteStore = RemoteData.RemoteData<unknown, Store>
type Context = {
  getStore: () => RemoteStore
  setStore: (store: Store) => void
}

const Context = React.createContext<null | Context>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [token] = useToken()
  const [data, setData] = React.useState<RemoteStore>(RemoteData.initial)

  function getStore(): RemoteStore {
    return data
  }

  function setStore(store: Store): void {
    if (token === null) return

    RemoteData.map(env, ({ API_URL }) => {
      ApiUserStore.post(API_URL, token, store)
        .then((updated) => {
          console.log("[user store]: updated")
          setData(RemoteData.success(updated))
        })
        .catch((error) => {
          console.error("[user store]", error)
          setData(RemoteData.failure(error))
        })
    })
  }

  React.useEffect(() => {
    if (token === null) return

    let discard = false

    RemoteData.map(env, ({ API_URL }) => {
      ApiUserStore.get(API_URL, token)
        .then((store) => {
          if (discard) return
          setData(RemoteData.success(store))
        })
        .catch((error) => {
          if (discard) return
          setData(RemoteData.failure(error))
        })
    })

    return () => {
      discard = true
    }
  }, [JSON.stringify(env), token])

  return (
    <Context.Provider value={{ getStore, setStore }}>
      {children}
    </Context.Provider>
  )
}

export function useStore(): readonly [RemoteStore, (store: Store) => void] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user store]: provider not mounted"
    throw new Error(message)
  }

  return [context.getStore(), context.setStore]
}
