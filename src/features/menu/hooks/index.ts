import React from "react"

import * as RemoteData from "@/lib/remote-data"

import type { Menu } from "@/features/menu/types"
import { fetchMenu } from "@/features/menu/api/endpoints/catalog/externalorganisations/[id]/offerings"
import { useEnv } from "@/stores/env"

type T = RemoteData.RemoteData<unknown, Menu>

export function useMenu(id: string): T {
  const env = useEnv()
  const [menu, setMenu] = React.useState<T>(RemoteData.initial)
  React.useEffect(() => {
    let ignore = false

    RemoteData.map(env, ({ API_URL }) => {
      if (RemoteData.isSuccess(menu)) {
        return
      }

      fetchMenu(API_URL, id)
        .then((menu) => {
          if (ignore) return

          setMenu(RemoteData.success(menu))
        })
        .catch((error) => {
          if (ignore) return
          setMenu(RemoteData.failure(error))
        })
    })

    return () => {
      ignore = true
    }
  }, [id, JSON.stringify(env)])
  return menu
}
