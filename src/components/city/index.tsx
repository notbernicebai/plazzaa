import { Dialog } from "@base-ui/react/dialog"
import { ScrollArea } from "@base-ui/react/scroll-area"
import * as Lucide from "lucide-react"
import { selectCityDialogHandle } from "./handle"
import { useCity } from "@/stores/city"
import type { CityT } from "@/types/city"

export function SelectCityDialog() {
  const [city, setCity] = useCity()
  const cityOptions: readonly CityT[] = ["Lagos", "Abuja"]

  return (
    <Dialog.Root handle={selectCityDialogHandle}>
      <Dialog.Portal>
        <Dialog.Viewport className="z-50 fixed inset-0 h-dvh">
          <Dialog.Popup className="fixed inset-0 h-dvh bg-white flex flex-col">
            <Dialog.Close className="contents">
              <div className="ml-auto p-6">
                <Lucide.X className="size-5 stroke-neutral-800" />
              </div>
            </Dialog.Close>

            <Dialog.Title className="px-6 text-2xl text-neutral-900 font-black tracking-tight leading-none">
              Select your city
            </Dialog.Title>

            <div className="h-6" />

            <ScrollArea.Root className="contents">
              <ScrollArea.Viewport className="px-4 grow">
                <ScrollArea.Content className="min-h-full overscroll-contain">
                  <ul className="flex flex-col gap-1">
                    {cityOptions.map((item) => {
                      const isSelected = item === city

                      return (
                        <li key={item}>
                          <Dialog.Close
                            className="contents"
                            onClick={() => {
                              setCity(item)
                            }}
                          >
                            <div
                              className={`w-full px-2 py-2.5 rounded-sm text-left text-sm font-normal ${isSelected ? "text-neutral-800 bg-neutral-200 font-semibold" : "text-neutral-800"}`}
                            >
                              {item}
                            </div>
                          </Dialog.Close>
                        </li>
                      )
                    })}
                  </ul>
                </ScrollArea.Content>
              </ScrollArea.Viewport>
            </ScrollArea.Root>

            <div className="h-6" />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
