import * as Wouter from "wouter"
import * as RemoteData from "@/lib/remote-data"

import { Page } from "@/components/page"
import { Questions } from "./questions"
import { useBusinesses } from "@/features/business/stores"
import { Loading } from "@/components/loading"
import { GenericError } from "@/components/generic-error"
import { usePlan } from "@/stores/planner"

export { Recommendations } from "./recommendations"

export default function Planner() {
  const [, navigate] = Wouter.useLocation()
  const [plan, setPlan] = usePlan()
  const businesses = useBusinesses()

  return (
    <Page>
      {RemoteData.fold3(businesses, {
        onNone: () => <Loading />,
        onFailure: () => <GenericError />,
        onSuccess: (businesses) => {
          return (
            <Questions
              defaultPlan={plan}
              businesses={businesses}
              handleSubmit={(completedPlan) => {
                setPlan(completedPlan)
                navigate("/planner/recommendations")
              }}
            />
          )
        },
      })}
    </Page>
  )
}
