import * as Lucide from "lucide-react"
import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"

export type ExperienceOption = {
  readonly slug: string
  readonly title: string
  readonly icon: Lucide.LucideIcon
}

export const EXPERIENCE_OPTIONS: readonly ExperienceOption[] = [
  { slug: "romantic", title: "Romantic", icon: Lucide.Heart },
  { slug: "chill", title: "Chill", icon: Lucide.Smile },
  { slug: "fun", title: "Fun", icon: Lucide.Sparkles },
  { slug: "party", title: "Party", icon: Lucide.Music },
  { slug: "luxury", title: "Luxury", icon: Lucide.Gem },
  { slug: "cozy", title: "Cozy", icon: Lucide.Flame },
  { slug: "scenic", title: "Scenic", icon: Lucide.Mountain },
  {
    slug: "family-friendly",
    title: "Family-Friendly",
    icon: Lucide.UsersRound,
  },
  { slug: "kid-friendly", title: "Kid-Friendly", icon: Lucide.Baby },
  {
    slug: "formal-corporate",
    title: "Formal / Corporate",
    icon: Lucide.Briefcase,
  },
  {
    slug: "activity-based",
    title: "Activity-Based",
    icon: Lucide.Gamepad2,
  },
  { slug: "outdoor", title: "Outdoor", icon: Lucide.Trees },
] as const

export function Experience({
  defaultSelected,
  handleSubmit,
}: {
  defaultSelected?: string[]
  handleSubmit: (selected: string[]) => void
}) {
  const [selected, setSelected] = React.useState<string[]>(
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
          {EXPERIENCE_OPTIONS.map((item) => (
            <OptionListItem
              key={item.slug}
              slug={item.slug}
              icon={item.icon}
              title={item.title}
              isSelected={selected.includes(item.slug)}
              handleClick={() => {
                handleToggle(item.slug)
              }}
            />
          ))}
        </OptionList>
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={6} total={8} />

        {selected.length === 3 && (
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
