import { useEffect, useState } from "react"

import * as RemoteData from "@/lib/remote-data"
import type { User } from "@/types/user/profile"

import fetchUserProfile from "@/api/endpoints/core/userprofiles/me"

export function useUserProfile(
  api: string,
  token: string | null,
): RemoteData.RemoteData<unknown, User> {
  type Status = RemoteData.RemoteData<unknown, User>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  useEffect(() => {
    if (token === null) return

    let discard = false
    setStatus(RemoteData.pending)

    fetchUserProfile(api, token)
      .then((profile) => {
        if (discard) return
        setStatus(RemoteData.success(profile))
      })
      .catch((error) => {
        if (discard) return
        setStatus(RemoteData.failure(error))
      })

    return () => {
      discard = true
    }
  }, [token])

  return status
}
