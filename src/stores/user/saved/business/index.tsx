import React from "react"

import * as RemoteData from "@/lib/remote-data"
import * as ProblemDetail from "@/lib/http-problem-detail"

import * as ApiUserStore from "@/api/endpoints/core/userstores/me"
import { useEnv } from "@/stores/env"
import { useToken } from "@/stores/token"
import type { Deserialized } from "@/utils/kv"

type Status = RemoteData.RemoteData<unknown, boolean>

type Saved = RemoteData.RemoteData<
  unknown,
  Readonly<Record<string, undefined | Status>>
>

type SetStatusCallback = {
  onSuccess?: (status: boolean) => void
  onFailure?: (error: unknown) => void
}

type Context = Readonly<{
  getSaved: () => RemoteData.RemoteData<unknown, readonly string[]>
  getStatus: (id: string) => Status
  setStatus: (id: string, status: boolean, callback: SetStatusCallback) => void
}>

const Context = React.createContext<null | Context>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [token, setToken] = useToken()
  const [saved, setSaved] = React.useState<Saved>(RemoteData.initial)

  function getStatus(id: string): Status {
    return RemoteData.bind(saved, (saved) => {
      const status = saved[id]
      return status === undefined ? RemoteData.success(false) : status
    })
  }

  function getSaved(): RemoteData.RemoteData<unknown, readonly string[]> {
    return RemoteData.map(saved, (saved) => {
      return Object.entries(saved)
        .filter(
          ([_, v]) =>
            v &&
            RemoteData.fold(v, {
              onInitial: () => false,
              onPending: () => true,
              onFailure: () => false,
              onSuccess: (isSaved) => isSaved,
            }),
        )
        .map(([k]) => k)
    })
  }

  function setStatus(
    id: string,
    status: boolean,
    callback?: SetStatusCallback,
  ): void {
    if (token === null) {
      setSaved(RemoteData.initial)
      return
    }

    setSaved((value) => {
      return RemoteData.map(value, (value) => {
        return { ...value, [id]: RemoteData.pending }
      })
    })

    RemoteData.map(env, ({ API_URL }) => {
      ApiUserStore.get(API_URL, token)
        .then((store) => {
          const updated = {
            ...store,
            [`user:saved:business:${id}`]: JSON.stringify(status),
          }
          return ApiUserStore.post(API_URL, token, updated as Deserialized)
        })
        .then(() => {
          callback?.onSuccess?.(status)
          setSaved((current) => {
            return RemoteData.map(current, (saved) => {
              return { ...saved, [id]: RemoteData.success(status) }
            })
          })
        })
        .catch((error) => {
          callback?.onFailure?.(error)
          setSaved((current) => {
            return RemoteData.map(current, (saved) => {
              return { ...saved, [id]: RemoteData.failure(error) }
            })
          })

          setTimeout(() => {
            setSaved((current) =>
              RemoteData.map(current, (saved) => {
                return { ...saved, [id]: RemoteData.success(!status) }
              }),
            )
          }, 1000)
        })
    })
  }

  React.useEffect(() => {
    if (token === null) {
      setSaved(RemoteData.initial)
      return
    }

    let discard = false

    setSaved(RemoteData.pending)

    RemoteData.map(env, ({ API_URL }) => {
      ApiUserStore.get(API_URL, token)
        .then((store) => {
          if (discard) return

          const entries = Object.entries(store)
            .filter(([k]) => {
              return k.startsWith("user:saved:business")
            })
            .map(([k, v]) => {
              return [
                k.replace("user:saved:business:", ""),
                RemoteData.success(v === undefined ? false : JSON.parse(v)),
              ]
            })

          setSaved(RemoteData.success(Object.fromEntries(entries)))
        })
        .catch((error) => {
          if (discard) return
          setSaved(RemoteData.failure(error))
          if (ProblemDetail.isProblemDetail(error) && error.status === 401) {
            setToken(null)
          }
        })
    })

    return () => {
      discard = true
    }
  }, [JSON.stringify(env), token])

  return (
    <Context.Provider value={{ getStatus, setStatus, getSaved }}>
      {children}
    </Context.Provider>
  )
}

export function useSavedBusiness(
  id: string,
  callback: SetStatusCallback = {},
): readonly [Status, (status: boolean) => void] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user saved business]: provider not mounted"
    throw new Error(message)
  }

  return [
    context.getStatus(id),
    (status: boolean) => context.setStatus(id, status, callback),
  ]
}

export function useSavedBusinesses(): RemoteData.RemoteData<
  unknown,
  readonly string[]
> {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user saved business]: provider not mounted"
    throw new Error(message)
  }

  return context.getSaved()
}
