import { Field } from "@base-ui/react/field"
import { Autocomplete } from "@base-ui/react/autocomplete"
import * as React from "react"
import * as RemoteData from "@/lib/remote-data"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"
import { useBusinesses } from "@/features/business/stores"
import { getCities } from "@/utils/business"

type SelectedLocation =
  | {
      readonly city: string
      readonly town?: string
    }
  | {
      readonly city: string
      readonly town: string
    }

type Options = Readonly<Record<string, readonly string[]>>

export function Location({
  defaultSelected,
  handleSubmit,
}: {
  options: Options
  defaultSelected?: SelectedLocation
  handleSubmit: (selected: SelectedLocation) => void
}) {
  const [selected, setSelected] = React.useState<SelectedLocation | undefined>(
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
        <Field.Root name="city" className="flex flex-col">
          <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
            City
          </Field.Label>

          <div className="h-4" />

          {RemoteData.fold3Unsafe(cities, {
            onNone: () => <>loading</>,
            onSuccess: (cities) => {
              return (
                <Autocomplete.Root
                  name="city"
                  required
                  items={cities}
                  defaultValue={selected?.city}
                  openOnInputClick={true}
                  mode="both"
                  onValueChange={(value) => {
                    setSelected({ city: value })
                  }}
                >
                  <Autocomplete.Input
                    type="text"
                    className="
                        p-3 rounded-md text-sm
                        text-neutral-800
                        bg-neutral-50 outline-none border-2 border-neutral-400
                        data-invalid:border-red-700
                      "
                  />
                  <Autocomplete.Portal>
                    <Autocomplete.Positioner align="start" sideOffset={4}>
                      <Autocomplete.Popup className="data-empty:hidden w-(--anchor-width) bg-white border border-neutral-400 rounded-md shadow-md px-1 py-2">
                        <Autocomplete.List>
                          {(item: string) => {
                            return (
                              <Autocomplete.Item
                                key={item}
                                className="text-sm text-neutral-600 px-2 py-2 data-highlighted:bg-neutral-200  rounded-md"
                                value={item}
                              >
                                {item}
                              </Autocomplete.Item>
                            )
                          }}
                        </Autocomplete.List>
                      </Autocomplete.Popup>
                    </Autocomplete.Positioner>
                  </Autocomplete.Portal>
                </Autocomplete.Root>
              )
            },
          })}

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            City - This field is required
          </Field.Error>
        </Field.Root>
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={1} total={7} />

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
