import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"
import { ICONS } from "@/config"

export function Vibe({
  options,
  defaultSelected,
  handleSubmit,
}: {
  options: readonly string[]
  defaultSelected?: readonly string[]
  handleSubmit: (selected: readonly string[]) => void
}) {
  const [selected, setSelected] = React.useState<readonly string[]>(
    defaultSelected ?? [],
  )

  function handleToggle(slug: string) {
    if (selected.includes(slug)) {
      setSelected((prev) => prev.filter((item) => item !== slug))
    } else if (selected.length < 3) {
      setSelected((prev) => [...prev, slug])
    }
  }

  return (
    <>
      <div className="px-6">
        <Question
          title="What kind of experience are you looking for?"
          subtitle="Pick up to 3"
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
              isSelected={selected.includes(item)}
              handleClick={() => {
                handleToggle(item)
              }}
            />
          ))}
        </OptionList>
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={6} total={8} />

        {selected.length >= 1 && selected.length <= 3 && (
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
