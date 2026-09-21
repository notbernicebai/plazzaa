import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"
import { Skip } from "@/features/planner/components/skip"

export function Venue({
  options,
  defaultSelected,
  handleSubmit,
}: {
  options: readonly string[]
  defaultSelected?: readonly string[]
  handleSubmit: (selected: undefined | readonly string[]) => void
}) {
  const [selected, setSelected] = React.useState<readonly string[]>(
    defaultSelected ?? [],
  )

  function handleToggle(slug: string) {
    if (slug === "anything") {
      setSelected((prev) => (prev.includes("anything") ? [] : ["anything"]))
      return
    }

    setSelected((prev) => {
      const withoutAnything = prev.filter((item) => item !== "anything")
      if (withoutAnything.includes(slug)) {
        return withoutAnything.filter((item) => item !== slug)
      }
      return [...withoutAnything, slug]
    })
  }

  return (
    <>
      <div className="px-6">
        <Question
          title="Do you have a preferred type of place?"
          subtitle="Select all that apply"
        />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {options.map((item) => (
            <OptionListItem
              key={item}
              slug={item}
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
        <Pagination page={7} total={8} />

        {selected.length > 0 ? (
          <Next
            handleClick={() => {
              handleSubmit(selected)
            }}
          />
        ) : (
          <Skip
            handleClick={() => {
              handleSubmit(undefined)
            }}
          />
        )}
      </div>
    </>
  )
}
