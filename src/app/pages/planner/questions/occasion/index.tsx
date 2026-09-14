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

export const OCCASION_OPTIONS: readonly OccasionOption[] = [
  { slug: "birthday", title: "Birthday", icon: Lucide.PartyPopper },
  { slug: "date-night", title: "Date Night", icon: Lucide.Heart },
  {
    slug: "hangout-with-friends",
    title: "Hangout with Friends",
    icon: Lucide.Users,
  },
  { slug: "family-outing", title: "Family Outing", icon: Lucide.UsersRound },
  { slug: "anniversary", title: "Anniversary", icon: Lucide.Sparkles },
  { slug: "kids-party", title: "Kids Party", icon: Lucide.Gamepad2 },
  {
    slug: "corporate-hangout",
    title: "Corporate Hangout",
    icon: Lucide.Briefcase,
  },
  { slug: "team-bonding", title: "Team Bonding", icon: Lucide.Trophy },
  { slug: "graduation", title: "Graduation", icon: Lucide.GraduationCap },
  { slug: "engagement", title: "Engagement", icon: Lucide.Gem },
] as const

export function Occasion({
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
          title="What are you planning?"
          subtitle="Tell us what you're up to so we can find the best spots for your plans."
        />
      </div>

      <div className="h-6" />

      <div className="px-6">
        <OptionList>
          {OCCASION_OPTIONS.map((item) => (
            <OptionListItem
              key={item.slug}
              slug={item.slug}
              icon={item.icon}
              title={item.title}
              isSelected={selected === item.slug}
              handleClick={() => {
                setSelected(item.slug)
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
