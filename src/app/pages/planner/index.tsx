import * as React from "react"
import { Page } from "@/components/page"
import { useCity } from "@/stores/city"
import { Questions, type UserPlan } from "./questions"
import { Recommendations } from "./recommendations"

export default function Planner() {
  const [city] = useCity()
  const [plan, setPlan] = React.useState<UserPlan>({ city })
  const [view, setView] = React.useState<"questions" | "recommendations">(
    "questions",
  )

  const handleRetake = () => {
    setView("questions")
  }

  return (
    <Page>
      {view === "questions" && (
        <Questions
          defaultPlan={plan}
          handleSubmit={(completedPlan) => {
            setPlan(completedPlan)
            setView("recommendations")
          }}
        />
      )}

      {view === "recommendations" && (
        <Recommendations plan={plan} handleRetake={handleRetake} />
      )}
    </Page>
  )
}
