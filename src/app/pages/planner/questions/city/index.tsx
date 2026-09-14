import * as React from "react"
import * as RemoteData from "@/lib/remote-data"
import {
  OptionListItem,
  OptionList,
} from "@/features/planner/components/option"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"
import { useBusinesses } from "@/features/business/stores"
import { getCities } from "@/utils/business"

export function City({
  defaultSelected,
  handleSubmit,
}: {
  defaultSelected?: string
  handleSubmit: (selected: string) => void
}) {
  const [selected, setSelected] = React.useState<string | undefined>(
    defaultSelected,
  )

  const businesses = useBusinesses()
  const cities = RemoteData.map(businesses, getCities)

  return (
    <>
      <div className="px-6">
        <Question title="Where should this happen" />
      </div>

      <div className="h-6" />

      <div className="px-6">
        {RemoteData.fold3Unsafe(cities, {
          onNone: () => <>loading</>,
          onSuccess: (cities) => {
            return (
              <OptionList>
                {cities.map((city) => (
                  <OptionListItem
                    key={city}
                    slug={city}
                    title={city}
                    isSelected={selected === city}
                    handleClick={() => {
                      setSelected(city)
                    }}
                  />
                ))}
              </OptionList>
            )
          },
        })}
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={2} total={8} />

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
