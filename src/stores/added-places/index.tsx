import React from "react"

export type AddedPlace = {
  id: string
  timestamp: number
  name: string
  category: string
  street: string
  city: string
  town: string
  telephone?: string
  logo: string
  user_name: string
  user_telephone: string
  user_email: string
}

type Context = {
  places: readonly AddedPlace[]
  addPlace: (place: AddedPlace) => void
}

const Context = React.createContext<null | Context>(null)

const STORAGE_KEY = "plazzaa:added_places"

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [places, setPlaces] = React.useState<readonly AddedPlace[]>(() => {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
      try {
        return JSON.parse(cached)
      } catch (error) {
        console.error("[added places store]: failed to parse cache", error)
        return []
      }
    }
    return []
  })

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(places))
  }, [places])

  const addPlace = (place: AddedPlace) => {
    setPlaces((current) => [...current, place])
  }

  return (
    <Context.Provider value={{ places, addPlace }}>{children}</Context.Provider>
  )
}

export function useAddedPlaces(): readonly [
  readonly AddedPlace[],
  (place: AddedPlace) => void,
] {
  const context = React.useContext(Context)

  if (context === null) {
    throw new Error("[added places store]: provider not mounted")
  }

  return [context.places, context.addPlace] as const
}
