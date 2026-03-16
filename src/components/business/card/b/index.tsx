import * as Lucide from "lucide-react"
import * as React from "react"
import * as RemoteData from "@/lib/remote-data"

import type { Business } from "@/features/business/types"
import { ICONS } from "@/config"
import { useOffersFromBusiness } from "@/stores/special-offers"
import * as Icon from "@/assets/icons"

import { Popover } from "@base-ui/react"

export function Card({ business }: { business: Business }) {
  const Icon = ICONS[business.category] ?? ICONS["default"]

  const offers = useOffersFromBusiness(business.id)
  const offersCount = RemoteData.isSuccess(offers) ? offers.value.length : 0

  return (
    <article className="relative rounded-4xl border border-neutral-200 aspect-8/10 w-full overflow-hidden shadow-lg">
      <img
        src={business.logo}
        className="absolute size-full object-cover object-center"
      />

      <div className="absolute top-0 left-0 size-full bg-linear-to-b from-black/0 from-30% to-black" />

      <div className="absolute top-0 w-full p-4 rounded-4xl flex items-center justify-between">
        <ChipOffers count={offersCount} />
        <QuickActions />
      </div>

      <div className="absolute bottom-0 w-full p-4 rounded-4xl">
        <header className="">
          <div className="flex flex-row items-center justify-between">
            <h2 className="text-2xl text-white font-bold">{business.name}</h2>
            {/* <ChipOffers count={offersCount} /> */}
          </div>

          <div className="h-2" />
          <p className="text-sm text-white/80 line-clamp-4 font-medium leading-tight">
            {business.description}
          </p>

          <div className="h-4" />

          <ul className="flex flex-row gap-2">
            <Snippet>
              <Lucide.Star className="size-3 fill-white stroke-white" />
              {business.rating}
            </Snippet>
            <Snippet>
              <Icon className="size-3 fill-white stroke-white" />
              {business.category}
            </Snippet>
            <Snippet>
              <Lucide.MapPinned className="size-3 stroke-white" />
              {business.town}
            </Snippet>
          </ul>
        </header>

        <div className="h-6" />

        <div className="bg-white w-full rounded-s-full rounded-e-full text-neutral-700 text-lg font-semibold  text-center py-3">
          View Business
        </div>
      </div>
    </article>
  )
}

function Snippet({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="leading-none text-white rounded-s-full bg-white/10 backdrop-blur-xs rounded-e-full text-xs font-medium flex flex-row gap-1 items-center justify-center py-2 px-2">
      {children}
    </div>
  )
}

function ChipOffers({ count }: { count: number }) {
  if (0 < count)
    return (
      <div className="flex flex-row items-center gap-0.5 bg-secondary p-1 rounded-md w-min">
        <Lucide.Tag className="fill-primary stroke-secondary size-4.5" />
        <span className="whitespace-nowrap text-xs font-medium text-black">
          {count} Offers
        </span>
      </div>
    )
}

function QuickActions() {
  const [state, setState] = React.useState(false)

  return (
    <Popover.Root defaultOpen={state} onOpenChange={(state) => setState(state)}>
      <Popover.Trigger>
        <div className="border border-white size-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xs">
          {state ? (
            <Lucide.ChevronDown className="rotate-180 size-5 stroke-white stroke-3" />
          ) : (
            <Lucide.ChevronDown className="size-5 stroke-white stroke-3" />
          )}
        </div>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Backdrop />
        <Popover.Positioner
          align="end"
          alignOffset={0}
          side="bottom"
          sideOffset={8}
          className="z-1"
        >
          <Popover.Popup>
            <div className="flex flex-col gap-2">
              <div className="leading-none text-white rounded-s-full bg-white/10 backdrop-blur-sm rounded-e-full text-sm font-medium grid grid-cols-[auto_min-content] gap-2  py-3 px-4 border border-white items-center">
                Like
                <Lucide.Heart className="size-4 stroke-white fill-white" />
              </div>
              <div className="leading-none text-white rounded-s-full bg-white/10 backdrop-blur-sm rounded-e-full text-sm font-medium grid grid-cols-[auto_min-content] gap-2  py-3 px-4 border border-white">
                Share
                <Lucide.Share2 className="size-4 stroke-white" />
              </div>
              <div className="leading-none text-white rounded-s-full bg-white/10 backdrop-blur-sm rounded-e-full text-sm font-medium grid grid-cols-[auto_min-content] gap-2  py-3 px-4 border border-white">
                Compare
                <Icon.Compare className="size-4 stroke-white" />
              </div>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
