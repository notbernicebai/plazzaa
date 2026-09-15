import * as Lucide from "lucide-react"
import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"

export type GroupSizeOption = {
  slug: string
  title: string
  min: number
  max: number | null
  icon?: Lucide.LucideIcon
}

export const GROUP_SIZE_OPTIONS: readonly GroupSizeOption[] = [
  { slug: "1-5", title: "1 – 5", min: 1, max: 5, icon: Lucide.UserRound },
  { slug: "6-10", title: "6 – 10", min: 6, max: 10, icon: Lucide.UserRound },
  {
    slug: "11-15",
    title: "11 – 15",
    min: 11,
    max: 15,
    icon: Lucide.UsersRound,
  },
  {
    slug: "15-plus",
    title: "15+",
    min: 15,
    max: null,
    icon: Lucide.UsersRound,
  },
] as const

export function GroupSize({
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
          title="How many people are going?"
          subtitle="We'll find venues with the right capacity for your party."
        />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {GROUP_SIZE_OPTIONS.map((item) => (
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
        <Pagination page={4} total={8} />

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
