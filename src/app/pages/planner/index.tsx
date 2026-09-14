import * as React from "react"
import { Page } from "@/components/page"
import {
  Occasion,
  City,
  Town,
  GroupSize,
  Budget,
  Experience,
  Venue,
  Date as DateQuestion,
} from "./questions"
import { Previous } from "@/features/planner/components/previous"
import { useCity } from "@/stores/city"

type UserPlan = {
  readonly occasion?: string
  readonly city?: string
  readonly town?: string
  readonly groupSize?: string
  readonly budget?: string
  readonly experience?: string[]
  readonly venue?: string[]
  readonly date?: string
}

export default function Planner() {
  const [city] = useCity()
  const [plan, setPlan] = React.useState<UserPlan>({ city })
  const [questionNumber, setQuestionNumber] = React.useState<number>(0)

  return (
    <Page>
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
          city={plan.city ?? city}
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
            setPlan((value) => ({ ...value, date: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber >= 8 && (
        <div className="px-6 py-6">
          <h2 className="text-xl font-bold text-neutral-900">Plan Summary</h2>
          <p className="text-sm text-neutral-600 mt-1">
            All questions completed! Here are your draft selections:
          </p>
          <pre className="mt-4 p-4 bg-neutral-100 rounded-md text-xs text-neutral-800 overflow-x-auto">
            {JSON.stringify(plan, null, 2)}
          </pre>
        </div>
      )}
    </Page>
  )
}
