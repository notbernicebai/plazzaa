import React from "react"

type Context = {
  criteria: string[]
  setCriteria: (criteria: string[] | ((prev: string[]) => string[])) => void
}

const Context = React.createContext<null | Context>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [criteria, setCriteria] = React.useState<string[]>([])

  return (
    <Context.Provider value={{ criteria, setCriteria }}>
      {children}
    </Context.Provider>
  )
}

export function useRecommendationCriteria(): [
  string[],
  (criteria: string[] | ((prev: string[]) => string[])) => void,
] {
  const context = React.useContext(Context)

  if (context === null) {
    throw new Error("[recommendation criteria store]: provider not mounted")
  }

  return [context.criteria, context.setCriteria]
}
