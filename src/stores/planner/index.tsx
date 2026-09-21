import * as React from "react"
import { useCity } from "@/stores/city"

export type UserPlan = {
  readonly occasion?: string
  readonly city?: string
  readonly town?: string
  readonly groupSize?: string
  readonly budget?: string
  readonly vibe?: readonly string[]
  readonly venue?: readonly string[]
  readonly date?: string
}

type ContextT = {
  plan: UserPlan
  setPlan: (plan: UserPlan) => void
}

const Context = React.createContext<ContextT | undefined>(undefined)

export function PlannerContext({ children }: React.PropsWithChildren) {
  const [city] = useCity()
  const [plan, setPlan] = React.useState<UserPlan>({ city })
  return <Context value={{ plan, setPlan }}>{children}</Context>
}

export function usePlan() {
  const context = React.useContext(Context)

  if (context === undefined) {
    const message = "Planner context provider not found"
    throw new Error(message)
  }

  return [context.plan, context.setPlan] as const
}
