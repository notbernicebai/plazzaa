import React from "react"

import type { User } from "@/types/user/profile"
import * as RemoteData from "@/lib/remote-data"

import fetchUserProfile from "@/api/endpoints/core/userprofiles/me"

import { useEnv } from "@/stores/env"
import { useToken } from "@/stores/token"

type RemoteUser = RemoteData.RemoteData<unknown, User>

type Context = {
  getUser: () => RemoteUser
}

const Context = React.createContext<Context | null>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [token] = useToken()
  const [data, setData] = React.useState<RemoteUser>(RemoteData.initial)

  function getUser(): RemoteUser {
    return data
  }

  React.useEffect(() => {
    if (token === null) return

    let discard = false

    RemoteData.map(env, ({ API_URL }) => {
      fetchUserProfile(API_URL, token)
        .then((data) => {
          if (discard) return
          setData(RemoteData.success(data))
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

  return <Context.Provider value={{ getUser }}>{children}</Context.Provider>
}

export function useUser(): readonly [RemoteUser] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user profile]: provider not mounted"
    throw new Error(message)
  }

  return [context.getUser()]
}
