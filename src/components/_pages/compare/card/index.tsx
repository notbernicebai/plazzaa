import * as Lucide from "lucide-react"

import type { Business } from "@/features/business/types"
import { Chip } from "@/components/chip"
import { useCompare } from "@/stores/compare"
import { Dialog, ScrollArea } from "@base-ui/react"
import { handle } from "../preview"
import { LimitReached } from "../limit-reached"

export function Card({ business }: { business: Business }) {
  const compare = useCompare()

  const included = compare.includes(business.id)
  const index = compare.getIndex(business.id)

  const formatter = new Intl.NumberFormat("en-NG", {
    style: "decimal",
    minimumFractionDigits: 1,
  })

  return (
    <article
      className={`bg-white relative overflow-x-hidden flex flex-col rounded-xl border outline-2 ${included ? "border-primary outline-primary" : "border-neutral-200 outline-transparent"}`}
    >
      <div
        className={`h-9 relative bg-neutral-50/50 border-b gap-2 flex flex-row justify-between items-center border-neutral-200 rounded-t-xl`}
      >
        <ScrollArea.Root className="pl-3 pr-3 grow overflow-x-scroll scrollbar-none">
          <ScrollArea.Viewport className="flex flex-row gap-2 justify-start items-center">
            <ScrollArea.Content className="contents">
              <ul className="contents">
                {business.tags.map((item) => (
                  <li key={item}>
                    <span className="text-xs text-neutral-400 whitespace-nowrap">
                      #{item}
                    </span>
                  </li>
                ))}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
        </ScrollArea.Root>

        <div
          className={`transition-all ${index === undefined ? "opacity-0" : "opacity-100"} h-full px-3 text-white text-xs font-semibold bg-primary top-0 right-0 rounded-bl-xl flex items-center justify-center`}
        >
          {(index ?? 0) + 1}/{compare.max}
        </div>
      </div>
      <div className="p-3 grid grid-cols-[4fr_6fr] gap-2">
        <div className="items-center flex flex-col gap-2">
          <div className="w-full h-44 rounded-xl bg-neutral-50 border-neutral-200 border relative">
            <img
              loading="lazy"
              className="object-cover w-full inset-0 h-40 rounded-lg absolute"
              src={business.logo}
              alt={business.name}
            />

            <div className="absolute inset-0 top-0 left-0 h-full w-full rounded-xl bg-linear-to-b from-black/0 from-60% to-black/75" />

            <div className="absolute bottom-0 left-0 flex flex-row items-center justify-start p-2 gap-0.5">
              <div className="flex flex-row items-center justify-center gap-0.5">
                <Lucide.MapPin className="size-3.5 text-white" />
                <p className="flex flex-row gap-2 font-medium items-center justify-start text-white text-xs">
                  {business.town}
                </p>
              </div>
            </div>
            <span></span>
          </div>
        </div>
        <div className="grow justify-between flex flex-col gap-2">
          <div className="flex flex-col gap-2">
            <header>
              <div className="flex flex-row justify-between items-center">
                <p className="text-neutral-400 flex flex-row gap-2 font-medium items-center justify-start text-xs">
                  {business.category}
                </p>
                <div className="flex gap-1 items-center justify-center">
                  <Lucide.Star className="size-3 stroke-secondary fill-secondary" />
                  <span className="text-xs font-medium text-neutral-400 font-sora">
                    {formatter.format(business.rating)}
                  </span>
                </div>
              </div>
              <div className="h-2" />
              <h3 className="text-neutral-600 text-base font-medium leading-none">
                {business.name}
              </h3>
              <div className="h-1" />
              <p className="line-clamp-4 text-xs text-neutral-500">
                {business.description}
              </p>
            </header>
          </div>

          <div className="flex flex-row gap-1 items-center justify-end">
            <Dialog.Trigger handle={handle} payload={business}>
              <Chip size="xs" color="plain" fill="light">
                View More
              </Chip>
            </Dialog.Trigger>

            {included ? (
              <button onClick={() => compare.toggle(business)}>
                <Chip size="xs" color="red" fill="light">
                  Remove
                </Chip>
              </button>
            ) : compare.full ? (
              <LimitReached
                handleReset={() => {
                  console.log("clearing list")
                  compare.clear()
                  console.log("list cleared")

                  console.log("adding business", business.id)
                  compare.toggle(business, (error, list) => {
                    if (error !== null) {
                      console.log(error)
                      return
                    }

                    console.log("business added", list)
                  })
                }}
              >
                <Chip size="xs" color="neutral" fill="light" disabled>
                  Compare
                </Chip>
              </LimitReached>
            ) : (
              <button onClick={() => compare.toggle(business)}>
                <Chip size="xs" color="primary" fill="dark">
                  Compare
                </Chip>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
