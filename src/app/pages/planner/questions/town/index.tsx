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
  handleSubmit: (selected: string) => void
}) {
  const [selected, setSelected] = React.useState<string | undefined>(
    defaultSelected,
  )

  return (
    <>
      <div className="px-6">
        <Question title="Where should this happen" />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {options.map((town) => (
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
        </OptionList>
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={3} total={8} />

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
