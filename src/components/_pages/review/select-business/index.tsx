import * as Lucide from "lucide-react"
import { Autocomplete } from "@base-ui/react/autocomplete"

import * as RemoteData from "@/lib/remote-data"

import { useBusinesses } from "@/features/business/stores"
import type { BusinessT as BusinessT } from "@/types/business"
import { ScrollArea } from "@base-ui/react/scroll-area"

export function SelectBusiness({
  handleSelect,
  handleCreate,
}: {
  handleSelect: (business: BusinessT) => void
  handleCreate: () => void
  handleClose: () => void
}) {
  const businesses = useBusinesses()

  return RemoteData.fold3Unsafe(businesses, {
    onNone: () => (
      <div className="h-full flex items-center justify-center text-sm font-medium text-neutral-800">
        loading
      </div>
    ),
    onSuccess: (businesses) => {
      return (
        <Autocomplete.Root limit={15} inline={true} items={businesses}>
          <div className="h-full p-6 flex flex-col gap-0">
            <Autocomplete.Input
              placeholder="Where did you go?"
              className="
              shrink-0
                  w-full h-12 px-6 
                  text-sm text-neutral-800 font-semibold
                  placeholder:text-neutral-600 placeholder:font-normal
                  flex flex-row items-center 
                  rounded-s-full rounded-e-full 
                  bg-neutral-50 border border-neutral-200 outline-1 outline-transparent
                  focus:border-neutral-700 focus:outline-neutral-400
                "
            />

            <Autocomplete.Empty className="mt-4">
              <button
                onClick={() => {
                  handleCreate()
                }}
                className="grid grid-cols-[60px_auto] gap-2"
              >
                <div className="relative aspect-square rounded-full overflow-hidden bg-neutral-50 border border-neutral-200 flex items-center justify-center">
                  <Lucide.MapPinned className="size-5 stroke-neutral-400" />
                </div>

                <div className="flex flex-col gap-1 justify-center">
                  <div className="text-sm text-neutral-800 font-semibold line-clamp-2">
                    Add a missing business
                  </div>
                </div>
              </button>
            </Autocomplete.Empty>

            <ScrollArea.Root className="contents">
              <ScrollArea.Viewport className="grow">
                <ScrollArea.Content className="px-2 mt-4">
                  <Autocomplete.List className="">
                    {(business: BusinessT) => (
                      <Autocomplete.Item
                        key={business.id}
                        className=""
                        value={business}
                        onClick={() => {
                          handleSelect(business)
                        }}
                      >
                        <div className="mb-4 grid grid-cols-[60px_auto] gap-2">
                          <div className="relative aspect-square rounded-full overflow-hidden bg-neutral-100 border-2 border-neutral-200">
                            <img
                              src={business.logo}
                              alt={`${business.name}`}
                              className="absolute top-0 left-0 size-full object-cover object-center"
                            />
                          </div>

                          <div className="flex flex-col gap-1 justify-center">
                            <p className="text-sm text-neutral-800 font-semibold line-clamp-2 leading-tight">
                              {business.name}
                            </p>
                            <p className="text-xs text-neutral-600 font-medium">
                              {business.town}, {business.city}
                            </p>
                          </div>
                        </div>
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.List>
                </ScrollArea.Content>
              </ScrollArea.Viewport>
            </ScrollArea.Root>
          </div>
        </Autocomplete.Root>
      )
    },
  })
}
