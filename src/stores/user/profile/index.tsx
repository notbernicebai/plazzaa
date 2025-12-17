import React from "react"

import type { Profile } from "@/types/user/profile"
import * as RemoteData from "@/lib/remote-data"

import fetchProfile from "@/api/endpoints/core/userprofiles/me"

import { useEnv } from "@/stores/env"
import { useToken } from "@/stores/token"

type RemoteProfile = RemoteData.RemoteData<unknown, Profile>

type Context = {
  getProfile: () => RemoteProfile
}

const Context = React.createContext<Context | null>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [token] = useToken()
  const [data, setData] = React.useState<RemoteProfile>(RemoteData.initial)

  function getProfile(): RemoteProfile {
    return data
  }

  React.useEffect(() => {
    if (token === null) return

    let discard = false

    RemoteData.map(env, ({ API_URL }) => {
      fetchProfile(API_URL, token)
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

  return <Context.Provider value={{ getProfile }}>{children}</Context.Provider>
}

export function useProfile(): readonly [RemoteProfile] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user profile]: provider not mounted"
    throw new Error(message)
  }

  return [context.getProfile()]
}
