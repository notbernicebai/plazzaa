import React from "react"

export type Review = Partial<{
  id: string
  businessId: string
  timestamp: number
  occasion: string
  date: string
  group: { min: number; max: number; label: string; value: string }
  photo: string | null
  rating: number
  title: string
  likes: string
  improvements: string
  review: string
  user_name: string
  user_age: number
  user_gender: string
  user_telephone: string
  user_email: string
}>

type Context = {
  reviews: readonly Review[]
  addReview: (review: Review) => void
}

const Context = React.createContext<null | Context>(null)

const STORAGE_KEY = "plazzaa:reviews"

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [reviews, setReviews] = React.useState<readonly Review[]>(() => {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
      try {
        return JSON.parse(cached)
      } catch (error) {
        console.error("[reviews store]: failed to parse cache", error)
        return []
      }
    }
    return []
  })

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews))
  }, [reviews])

  const addReview = (review: Review) => {
    setReviews((current) => [...current, review])
  }

  return (
    <Context.Provider value={{ reviews, addReview }}>
      {children}
    </Context.Provider>
  )
}

export function useReviews(): readonly [
  readonly Review[],
  (review: Review) => void,
] {
  const context = React.useContext(Context)

  if (context === null) {
    throw new Error("[reviews store]: provider not mounted")
  }

  return [context.reviews, context.addReview] as const
}
