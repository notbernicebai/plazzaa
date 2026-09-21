import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"
import { ICONS } from "@/config"

export type OccasionOption = {
  readonly title: string
}

export function Occasion({
  defaultSelected,
  handleSubmit,
  options,
}: {
  defaultSelected?: string
  options: readonly string[]
  handleSubmit: (selected: string) => void
}) {
  const [selected, setSelected] = React.useState<string | undefined>(
    defaultSelected,
  )

  return (
    <>
      <div className="px-6">
        <Question
          title="What are you planning?"
          subtitle="Tell us what you're up to so we can find the best spots for your plans."
        />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {options.map((item) => (
            <OptionListItem
              key={item}
              slug={item}
              icon={ICONS[item]}
              title={item}
              isSelected={selected === item}
              handleClick={() => {
                setSelected(item)
              }}
            />
          ))}
        </OptionList>
      </div>

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={1} total={8} />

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
