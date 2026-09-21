import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"

export type BudgetOption = {
  slug: string
  title: string
  min: number
  max: number | null
}

export const BUDGET_OPTIONS: readonly BudgetOption[] = [
  {
    slug: "15k-20k",
    title: "₦15k – ₦20k",
    min: 15_000,
    max: 20_000,
  },
  {
    slug: "25k-40k",
    title: "₦25k – ₦40k",
    min: 25_000,
    max: 40_000,
  },
  {
    slug: "50k-plus",
    title: "₦50k+",
    min: 50_000,
    max: null,
  },
] as const

export function Budget({
  defaultSelected,
  handleSubmit,
}: {
  defaultSelected?: string
  handleSubmit: (selected: string) => void
}) {
  const [selected, setSelected] = React.useState<string | undefined>(
    defaultSelected,
  )

  return (
    <>
      <div className="px-6">
        <Question
          title="What is your budget per person"
          subtitle="Estimated spend per person to help us match the right price range."
        />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {BUDGET_OPTIONS.map((item) => (
            <OptionListItem
              key={item.slug}
              slug={item.slug}
              title={item.title}
              isSelected={selected === item.slug}
              handleClick={() => {
                setSelected(item.slug)
              }}
            />
          ))}
        </OptionList>
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={5} total={8} />

        {selected !== undefined && (
          <Next
            handleClick={() => {
              handleSubmit(selected)
            }}
          />
        )}
      </div>
    </>
  )
}
