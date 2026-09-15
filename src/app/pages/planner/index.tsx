import * as React from "react"
import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"
import { useCity } from "@/stores/city"
import { Questions, type UserPlan } from "./questions"
import { Recommendations } from "./recommendations"
import { useBusinesses } from "@/features/business/stores"
import { Loading } from "@/components/loading"
import { GenericError } from "@/components/generic-error"
import { getCitiesWithTowns } from "@/utils/business"

const SESSION_STORAGE_USER_PLAN = "planner:user_plan"

export default function Planner() {
  const [city] = useCity()
  const businesses = useBusinesses()
  const [plan, setPlan] = React.useState<UserPlan>(() => {
    const stored = sessionStorage.getItem(SESSION_STORAGE_USER_PLAN)

    if (stored === null) {
      return { city }
    }

    const parsed: UserPlan = JSON.parse(stored)

    return parsed
  })
  const [view, setView] = React.useState<"questions" | "recommendations">(
    "questions",
  )

  const handleRetake = () => {
    setView("questions")
  }

  return (
    <Page>
      {RemoteData.fold3(businesses, {
        onNone: () => <Loading />,
        onFailure: () => <GenericError />,
        onSuccess: (businesses) => {
          console.log(getCitiesWithTowns(businesses))
          switch (view) {
            case "questions": {
              return (
                <Questions
                  defaultPlan={plan}
                  businesses={businesses}
                  handleSubmit={(completedPlan) => {
                    setPlan(() => {
                      sessionStorage.setItem(
                        SESSION_STORAGE_USER_PLAN,
                        JSON.stringify(completedPlan),
                      )
                      return completedPlan
                    })

                    setView("recommendations")
                  }}
                />
              )
            }
            case "recommendations": {
              return (
                <Recommendations
                  businesses={businesses}
                  plan={plan}
                  handleRetake={handleRetake}
                />
              )
            }
          }
        },
      })}
    </Page>
  )
}
