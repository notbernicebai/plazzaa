import { Dialog } from "@base-ui/react"
import * as Lucide from "lucide-react"

import { City } from "@/stores"
import { ICONS } from "@/config"

export const handle = Dialog.createHandle()

export default function Sidebar() {
  const [city, setCity] = City.useCity()

  return (
    <Dialog.Root handle={handle}>
      <Dialog.Trigger className="flex gap-1 justify-center items-center">
        <Lucide.TextAlignJustify className="size-5 text-neutral-600" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 h-dvh bg-black/30 backdrop-blur-xs">
          <Dialog.Popup className="fixed h-full w-8/10 bg-white flex flex-col">
            <Dialog.Close className="flex justify-end w-full p-4">
              <Lucide.X className="stroke-neutral-800 stroke-3 size-5" />
            </Dialog.Close>

            <div className="flex items-center justify-start px-6 py-4 gap-4">
              <div className="">
                <Lucide.UserRoundPlus className="size-4.5 stroke-neutral-700" />
              </div>
              <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                Create an account
              </p>
            </div>

            <div className="h-3" />
            <div className="h-px mx-6 bg-neutral-200" />
            <div className="h-3" />

            <div className="">
              <div className="flex items-center justify-start px-6 py-4 gap-4">
                <div className="">
                  <Lucide.Search className="size-4.5 stroke-neutral-700" />
                </div>
                <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                  Search
                </p>
              </div>

              <div className="flex items-center justify-start px-6 py-4 gap-4">
                <div className="">
                  <Lucide.Telescope className="size-4.5 stroke-neutral-700" />
                </div>
                <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                  Discover
                </p>
              </div>

              <div className="flex items-center justify-start px-6 py-4 gap-4">
                <div className="">
                  <Lucide.MapPinPlus className="size-4.5 stroke-neutral-700" />
                </div>
                <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                  Add a place
                </p>
              </div>

              <div className="flex items-center justify-start px-6 py-4 gap-4">
                <div className="">
                  <Lucide.Pencil className="size-4.5 stroke-neutral-700" />
                </div>
                <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                  Write a review
                </p>
              </div>
            </div>

            <div className="h-3" />
            <div className="h-px mx-6 bg-neutral-200" />
            <div className="h-3" />

            {["Food", "Activities", "Beauty", "Nightlife", "Stays"].map(
              (category) => {
                const Icon = ICONS[category] ?? ICONS["default"]
                return (
                  <div className="flex items-center justify-start px-6 py-4 gap-4">
                    <div className="">
                      <Icon className="size-4.5 stroke-neutral-700" />
                    </div>
                    <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                      {category}
                    </p>
                  </div>
                )
              },
            )}

            <div className="h-3" />
            <div className="h-px mx-6 bg-neutral-200" />
            <div className="h-3" />

            <button
              className="flex items-center justify-start px-6 py-8 gap-4"
              onClick={() => setCity(city === "Lagos" ? "Abuja" : "Lagos")}
            >
              <div className="">
                <Lucide.MapPinned className="size-4.5 stroke-neutral-700" />
              </div>
              <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
                {city}, Nigeria
              </p>
            </button>
          </Dialog.Popup>
        </Dialog.Backdrop>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
