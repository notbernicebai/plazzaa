import * as Lucide from "lucide-react"
import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"

export type OccasionOption = {
  readonly slug: string
  readonly title: string
  readonly icon: Lucide.LucideIcon
}

export function Town({
  options,
  defaultSelected,
  handleSubmit,
}: {
  options: readonly string[]
  defaultSelected?: string
  handleSubmit: (selected: string | undefined) => void
}) {
  const [selected, setSelected] = React.useState<string | undefined>(
    defaultSelected,
  )

  const [expand, setExpand] = React.useState(false)

  return (
    <>
      <div className="px-6">
        <Question
          title="Where should this happen"
          subtitle="Pick a neighborhood or area you'd like to visit."
        />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {options.slice(0, expand ? undefined : 6).map((town) => (
            <OptionListItem
              key={town}
              slug={town}
              title={town}
              isSelected={selected === town}
              handleClick={() => {
                setSelected(town)
              }}
            />
          ))}
          <button
            className="py-8 flex gap-1 items-center justify-center"
            onClick={() => {
              setExpand((value) => !value)
            }}
          >
            <p className="text-xs text-neutral-700 font-medium">
              {expand ? "Show less areas" : "Show more areas"}
            </p>
            {expand ? (
              <Lucide.X className="size-3.5 stroke-neutral-700" />
            ) : (
              <Lucide.Plus className="size-3.5 stroke-neutral-700" />
            )}
          </button>
        </OptionList>
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={3} total={8} />

        {selected !== undefined ? (
          <Next
            handleClick={() => {
              handleSubmit(selected)
            }}
          />
        ) : (
          <button
            onClick={() => {
              handleSubmit(undefined)
            }}
            className="flex gap-1 items-center"
          >
            <p className="whitespace-nowrap text-sm text-neutral-900 font-medium">
              Anywhere is fine
            </p>

            <Lucide.ArrowRight className="size-3.5 stroke-neutral-900" />
          </button>
        )}
      </div>
    </>
  )
}
