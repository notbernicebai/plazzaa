import React from "react"

import type { Profile } from "@/types/user/profile"
import * as RemoteData from "@/lib/remote-data"

import fetchProfile from "@/api/endpoints/core/userprofiles/me"
import fetchUpdateProfile from "@/api/endpoints/core/userprofiles/[id]"

import { useEnv } from "@/stores/env"
import { useToken } from "@/stores/token"

type RemoteProfile = RemoteData.RemoteData<unknown, Profile>

type Context = {
  getProfile: () => RemoteProfile
  setProfile: (profile: Partial<Profile>) => void
  updateProfile: (profile: Partial<Profile>) => void
}

const Context = React.createContext<Context | null>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const env = useEnv()
  const [token] = useToken()
  const [data, setData] = React.useState<RemoteProfile>(RemoteData.initial)

  function getProfile(): RemoteProfile {
    return data
  }

  function setProfile(updates: Partial<Profile>): void {
    RemoteData.map(data, (current) => {
      const updated = { ...current, ...updates }
      setData(RemoteData.success(updated))
    })
  }

  function updateProfile(updates: Partial<Profile>): void {
    if (token === null) return

    setData(RemoteData.pending)

    RemoteData.bind(env, ({ API_URL }) => {
      return RemoteData.bind(data, (current) => {
        const updated = { ...current, ...updates }

        fetchUpdateProfile(API_URL, token, current.id, updated)
          .then(() => setData(RemoteData.success(updated)))
          .catch((error) => setData(RemoteData.failure(error)))

        return RemoteData.of(null)
      })
    })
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

  return (
    <Context.Provider value={{ getProfile, setProfile, updateProfile }}>
      {children}
    </Context.Provider>
  )
}

export function useProfile(): readonly [
  RemoteProfile,
  Context["setProfile"],
  Context["updateProfile"],
] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[user profile]: provider not mounted"
    throw new Error(message)
  }

  return [context.getProfile(), context.setProfile, context.updateProfile]
}
