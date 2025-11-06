import React from "react"

import type { Env } from "@/types/env"

import * as RemoteData from "@/lib/remote-data"
import { fetchEnv } from "@/api/endpoints/env"

type RD = RemoteData.RemoteData<unknown, Env>
export const Context = React.createContext<RD>(RemoteData.initial)

export function useEnv(): RD {
  return React.useContext(Context)
}

export function useEnvUnsafe(): Env {
  const env = React.useContext(Context)
  return RemoteData.unwrap(env)
}

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [env, setEnv] = React.useState<RD>(RemoteData.initial)

  React.useEffect(() => {
    fetchEnv()
      .then((env) => setEnv(RemoteData.success(env)))
      .catch((error) => setEnv(RemoteData.failure(error)))
  }, [setEnv])

  return <Context.Provider value={env}>{children}</Context.Provider>
}
