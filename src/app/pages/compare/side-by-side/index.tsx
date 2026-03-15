import * as Lucide from "lucide-react"

import { Select } from "@base-ui-components/react/select"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

export function SideBySide() {
  const items = [
    { label: "Price", value: "price" },
    { label: "Location", value: "location" },
    { label: "Amenities", value: "amenities" },
    { label: "Offers Available", value: "offers" },
  ]

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />

      <Topbar />

      <div className="grow flex flex-col gap-6 p-4">
        <header className="flex flex-row justify-between items-center">
          <h1 className="text-neutral-600 text-xl font-semibold">Compare</h1>

          <Select.Root items={items} defaultValue="Compare by">
            <Select.Trigger className="flex flex-row gap-2 justify-between items-center py-2 px-2 border border-neutral-200 rounded-lg w-42">
              <Select.Value className="text-neutral-600 text-sm font-semibold" />
              <Select.Icon className="">
                <Lucide.ChevronDown className="stroke-neutral-400 size-5" />
              </Select.Icon>
            </Select.Trigger>

            <Select.Portal>
              <Select.Backdrop />
              <Select.Positioner sideOffset={4}>
                <Select.ScrollUpArrow />
                <Select.Popup className="bg-white border border-neutral-200 rounded-lg w-42 p-1">
                  <Select.List className=" flex flex-col gap-1">
                    {items.map((item) => {
                      return (
                        <Select.Item
                          key={item.label}
                          value={item.value}
                          className="flex flex-row py-1 px-2 text-neutral-500 text-sm data-selected:text-white data-selected:bg-primary/80 rounded-lg"
                        >
                          <Select.ItemText className="">
                            {item.label}
                          </Select.ItemText>
                        </Select.Item>
                      )
                    })}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </header>
      </div>
    </section>
  )
}
