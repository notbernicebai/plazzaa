import * as React from "react"
import { Occasion } from "./occasion"
import { City } from "./city"
import { Town } from "./town"
import { GroupSize } from "./group-size"
import { Budget } from "./budget"
import { Vibe } from "./vibe"
import { Venue } from "./venue"
import { Date as DateQuestion } from "./date"
import { Previous } from "@/features/planner/components/previous"
import type { BusinessT } from "@/types/business"
import {
  getCities,
  getOccasions,
  getSubcategories,
  getTowns,
  getVibes,
} from "@/utils/business"
import { preferentialSort } from "@/lib/array"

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

export type QuestionsProps = {
  readonly defaultPlan: UserPlan
  readonly businesses: readonly BusinessT[]
  readonly handleSubmit: (plan: UserPlan) => void
}

export function Questions({
  defaultPlan,
  businesses,
  handleSubmit,
}: QuestionsProps) {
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
          options={getOccasions(businesses)}
          defaultSelected={plan.occasion}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, occasion: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 1 && (
        <City
          options={getCities(businesses)}
          defaultSelected={plan.city}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, city: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 2 && (
        <Town
          options={preferentialSort(
            getTowns(businesses, plan.city),
            [
              "Lekki",
              "Ikoyi",
              "Victoria Island",
              "Ikeja",
              "Yaba",
              "Wuse",
              "Wuse 2",
              "Maitama",
              "Gwarinpa",
              "Jabi",
              "Garki",
              "Asokoro",
            ],
            (item, orderingItem) =>
              item.toLowerCase() === orderingItem.toLowerCase(),
          )}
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
        <Vibe
          options={getVibes(businesses)}
          defaultSelected={plan.vibe}
          handleSubmit={(selected) => {
            setPlan((value) => ({ ...value, vibe: selected }))
            setQuestionNumber((value) => value + 1)
          }}
        />
      )}

      {questionNumber === 6 && (
        <Venue
          options={getSubcategories(businesses)}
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
