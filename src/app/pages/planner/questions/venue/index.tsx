import * as Lucide from "lucide-react"
import * as React from "react"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"

export type VenueOption = {
  readonly slug: string
  readonly title: string
  readonly icon: Lucide.LucideIcon
}

export const VENUE_OPTIONS: readonly VenueOption[] = [
  { slug: "restaurant", title: "Restaurant", icon: Lucide.Utensils },
  { slug: "rooftop", title: "Rooftop", icon: Lucide.Telescope },
  { slug: "lounge", title: "Lounge", icon: Lucide.Wine },
  {
    slug: "private-dining",
    title: "Private Dining",
    icon: Lucide.UtensilsCrossed,
  },
  {
    slug: "beach-outdoor",
    title: "Beach / Outdoor",
    icon: Lucide.Palmtree,
  },
  {
    slug: "event-space",
    title: "Event Space",
    icon: Lucide.Building2,
  },
  { slug: "cafe", title: "Café", icon: Lucide.Coffee },
  {
    slug: "apartment-hotel",
    title: "Apartment / Hotel",
    icon: Lucide.Hotel,
  },
  {
    slug: "beauty-parlour-spa",
    title: "Beauty Parlour / Spa",
    icon: Lucide.Flower2,
  },
  {
    slug: "anything",
    title: "Show me anything",
    icon: Lucide.Compass,
  },
] as const

export function Venue({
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
          {VENUE_OPTIONS.map((item) => (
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
        <Pagination page={7} total={8} />

        {selected.length > 0 && (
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
