import React from "react"

import type { Store } from "@/types/user/store"
import * as RemoteData from "@/lib/remote-data"
import * as ProblemDetail from "@/lib/http-problem-detail"

import * as ApiUserStore from "@/api/endpoints/core/userstores/me"
import { useEnv } from "@/stores/env"
import { useToken } from "@/stores/token"

type RemoteStore = RemoteData.RemoteData<unknown, Store>
type Context = {
  getStore: () => RemoteStore
  setStore: (store: Store) => void
  updateStore: (store: Store) => void
}

const Context = React.createContext<null | Context>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [token, setToken] = useToken()
  const [data, setData] = React.useState<RemoteStore>(RemoteData.initial)

  function getStore(): RemoteStore {
    return data
  }

  function setStore(updates: Store): void {
    RemoteData.map(data, (current) => {
      const updated = { ...current, ...updates }
      setData(RemoteData.success(updated))
    })
  }

  function updateStore(updates: Store): void {
    if (token === null) return

    RemoteData.bind(env, ({ API_URL }) => {
      return RemoteData.bind(data, (current) => {
        const updated = { ...current, ...updates }
        ApiUserStore.post(API_URL, token, updated)
          .then((updated) => {
            setData(RemoteData.success(updated as Store))
          })
          .catch((error) => {
            setData(RemoteData.failure(error))
            if (ProblemDetail.isProblemDetail(error) && error.status === 401) {
              setToken(null)
            }
          })
        return RemoteData.of(null)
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
          setData(RemoteData.success(store as Store))
        })
        .catch((error) => {
          if (discard) return
          if (ProblemDetail.isProblemDetail(error) && error.status === 401) {
            setToken(null)
          }
          setData(RemoteData.failure(error))
        })
    })

    return () => {
      discard = true
    }
  }, [JSON.stringify(env), token])

  return (
    <Context.Provider value={{ getStore, setStore, updateStore }}>
      {children}
    </Context.Provider>
  )
}

export function useStore(): readonly [
  RemoteStore,
  (store: Store) => void,
  (store: Store) => void,
] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user store]: provider not mounted"
    throw new Error(message)
  }

  return [context.getStore(), context.setStore, context.updateStore]
}
