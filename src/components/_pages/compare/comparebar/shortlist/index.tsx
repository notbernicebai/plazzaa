import { Popover } from "@base-ui-components/react"

import * as React from "react"
import * as Lucide from "lucide-react"

import type { Business } from "@/features/business/types"
import { Preview } from "../../preview"

export function Shortlist({
  businesses,
  handleDelete,
  handleClear,
}: {
  businesses: readonly Business[]
  handleDelete: (business: Business) => void
  handleClear: () => void
}) {
  const anchor = React.useRef<null | Element>(null)

  React.useEffect(() => {
    const element = document.querySelector("[data-compare-bar]")
    anchor.current = element
  }, [])

  return (
    <Popover.Root modal={true}>
      <Popover.Trigger>
        <div className="p-2">
          <Lucide.FilePenLine className="stroke-neutral-400 size-5" />
        </div>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Backdrop className="fixed inset-0 bg-black/50 backdrop-blur-xs" />

        <Popover.Positioner
          anchor={anchor}
          align="center"
          alignOffset={0}
          side="top"
          sideOffset={4}
        >
          <Popover.Popup className="overflow-hidden w-(--anchor-width) border border-neutral-200 rounded-4xl bg-white flex flex-col p-6">
            <div className="flex gap-1 flex-col">
              <Popover.Title className="text-neutral-600 text-xl font-bold">
                Compare Businesses
              </Popover.Title>
              <div className="flex flex-row justify-between items-center">
                <Popover.Description className="text-neutral-400 text-sm font-medium">
                  You've selected {businesses.length} out of 4 businesses
                </Popover.Description>
                <button type="button" onClick={handleClear}>
                  <span className="text-red-500 font-medium text-sm">
                    Reset
                  </span>
                </button>
              </div>
            </div>

            <div className="h-6" />

            <ul className="flex flex-col gap-4">
              {businesses.map((business) => {
                return (
                  <li key={business.id}>
                    <Item
                      business={business}
                      handleDelete={() => handleDelete(business)}
                    />
                  </li>
                )
              })}

              {Array(4 - businesses.length)
                .fill(0)
                .map((_, i) => {
                  return (
                    <li key={`empty-${i}`}>
                      <Placeholder />
                    </li>
                  )
                })}
            </ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

function Placeholder() {
  return (
    <article className="flex flex-row gap-4 justify-center items-center">
      <div className="bg-neutral-50 aspect-square relative size-14 rounded-full border-dashed opacity-50 border-2 border-neutral-200 flex items-center justify-center">
        <Lucide.Plus className="size-5 stroke-neutral-300" />
      </div>
      <div className="grow truncate flex flex-col gap-0.75">
        <h3 className="w-min bg-neutral-50 border-neutral-200 border-2 opacity-50 border-dashed rounded-md text-transparent text-sm font-medium whitespace-nowrap truncate">
          Placeholder Name
        </h3>
        <p className="w-min bg-neutral-50 border-neutral-200 opacity-50 border-2 border-dashed rounded-md text-xs text-transparent truncate">
          placeholder street name, placeholder town
        </p>
      </div>
      <div>
        <Lucide.Trash2 className="size-5 stroke-neutral-200 opacity-50" />
      </div>
    </article>
  )
}

function Item({
  business,
  handleDelete,
}: {
  business: Business
  handleDelete: () => void
}) {
  return (
    <article className="flex flex-row gap-4 justify-between items-center overflow-hidden">
      <Preview business={business}>
        <div className="flex flex-row gap-4 justify-center items-center">
          <div
            key={business.id}
            className="aspect-square relative size-14 rounded-full border-2 border-primary"
          >
            <img
              className="absolute inset-0 rounded-full h-full w-full object-cover"
              src={business.logo}
              alt={business.name}
            />
          </div>
          <div className="truncate flex flex-col gap-0.5">
            <h3 className="text-left text-neutral-600 text-sm font-medium whitespace-nowrap truncate">
              {business.name}
            </h3>
            <p className="w-64 whitespace-nowrap text-left text-xs text-neutral-400 truncate">
              {business.street} {business.town}
            </p>
          </div>
        </div>
      </Preview>

      <button onClick={handleDelete}>
        <Lucide.Trash2 className="size-5 stroke-red-400" />
      </button>
    </article>
  )
}
