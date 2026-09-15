import * as React from "react"
import { Occasion } from "./occasion"
import { City } from "./city"
import { Town } from "./town"
import { GroupSize } from "./group-size"
import { Budget } from "./budget"
import { Experience } from "./experience"
import { Venue } from "./venue"
import { Date as DateQuestion } from "./date"
import { Previous } from "@/features/planner/components/previous"

export type UserPlan = {
  readonly occasion?: string
  readonly city?: string
  readonly town?: string
  readonly groupSize?: string
  readonly budget?: string
  readonly experience?: string[]
  readonly venue?: string[]
  readonly date?: string
}

export type QuestionsProps = {
  readonly defaultPlan: UserPlan
  readonly handleSubmit: (plan: UserPlan) => void
}

export function Questions({ defaultPlan, handleSubmit }: QuestionsProps) {
  const [plan, setPlan] = React.useState<UserPlan>(defaultPlan)
  const [questionNumber, setQuestionNumber] = React.useState<number>(0)

  return (
    <>
      <div className="h-8" />

      <div className="px-6">
        <Previous
          disabled={questionNumber === 0}
          handleClick={() => {
            setQuestionNumber((value) => Math.max(0, value - 1))
          }}
        />
      </div>

      <div className="h-4" />

      {questionNumber === 0 && (
        <Occasion
          defaultSelected={plan.occasion}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, occasion: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 1 && (
        <City
          defaultSelected={plan.city}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, city: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 2 && (
        <Town
          city={plan.city ?? defaultPlan.city ?? "Lagos"}
          defaultSelected={plan.town}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, town: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 3 && (
        <GroupSize
          defaultSelected={plan.groupSize}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, groupSize: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 4 && (
        <Budget
          defaultSelected={plan.budget}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, budget: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 5 && (
        <Experience
          defaultSelected={plan.experience}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, experience: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 6 && (
        <Venue
          defaultSelected={plan.venue}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, venue: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 7 && (
        <DateQuestion
          defaultSelected={plan.date}
          handleSubmit={(selected) => {
            const nextPlan = { ...plan, date: selected }
            setPlan(nextPlan)
            handleSubmit(nextPlan)
          }}
        />
      )}
    </>
  )
}
