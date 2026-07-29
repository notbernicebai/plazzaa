import type { CityT } from "@/types/city"
import React from "react"

type Context = {
  city: CityT
  setCity: (city: CityT) => void
}

const Context = React.createContext<null | Context>(null)

export function Provider({ children }: React.PropsWithChildren) {
  const [city, setCity] = React.useState<CityT>("Lagos")

  return (
    <Context.Provider value={{ city, setCity }}>{children}</Context.Provider>
  )
}

export function useCity(): readonly [CityT, (city: CityT) => void] {
  const context = React.useContext(Context)

  if (context === null) {
    const message = "[city store]: provider not mounted"
    throw new Error(message)
  }

  return [context.city, context.setCity] as const
}
