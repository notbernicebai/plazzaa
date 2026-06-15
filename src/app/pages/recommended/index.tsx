import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import { Page } from "@/components/page"

import * as RemoteData from "@/lib/remote-data"
import { useBusinesses } from "@/features/business/stores"
import { ICONS, PERFECT_FOR } from "@/config"
import { isOpen } from "@/utils/business"

export function Results() {
  const businesses = useBusinesses()

  return (
    <Page>
      <section className="p-6">
        <header className="mb-6">
          <h3 className="text-neutral-800 text-2xl font-bold mb-2 tracking-tight">
            Our recommendations
          </h3>
          <p className="text-sm text-neutral-600">
            We think these fit what you are looking for
          </p>
        </header>

        <section></section>

        {RemoteData.fold3Unsafe(businesses, {
          onNone: () => (
            <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              loading
            </div>
          ),
          onSuccess: (businesses) => {
            return (
              <ul className="grid grid-cols-1 gap-6">
                {businesses
                  .filter((business) => business.city === "Lagos")
                  .slice(6)
                  .map((business) => {
                    const Icon = ICONS[business.category] ?? ICONS["default"]

                    const formatRating = new Intl.NumberFormat("en-NG", {
                      maximumFractionDigits: 1,
                      minimumFractionDigits: 1,
                    })

                    return (
                      <Wouter.Link
                        key={business.id}
                        href={`/business/${business.id}`}
                      >
                        <article className="snap-start h-100 rounded-lg border border-neutral-200 p-2">
                          <div className="p-0">
                            <div className="relative h-48 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden">
                              <img
                                alt={`${business.name}`}
                                src={business.logo}
                                className="size-full object-center object-cover absolute top-0 left-0"
                              />

                              <div className="absolute top-2 right-2 flex flex-row gap-1.5 items-center justify-center">
                                <button className="size-8 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-800">
                                  <Lucide.Heart className="stroke-neutral-800 size-5 fill-white" />
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="p-0 pt-2">
                            <header className="mb-2 px-1">
                              <div className="flex flex-row items-center gap-1 mb-1">
                                <div className="flex gap-0.5 items-center">
                                  <Icon className="shrink-0 size-3 stroke-neutral-700" />
                                  <p className="leading-none text-xs font-medium text-neutral-700">
                                    {business.category}
                                  </p>
                                </div>

                                <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

                                <div className="flex gap-0.5 items-center">
                                  <Lucide.MapPinned className="shrink-0 size-3 stroke-neutral-700" />
                                  <p className="leading-none text-xs font-medium text-neutral-700 whitespace-nowrap">
                                    {business.town}
                                  </p>
                                </div>
                              </div>

                              <h3 className="text-base text-neutral-700 font-bold mb-1 line-clamp-1">
                                {business.name}
                              </h3>

                              <div className="flex gap-1 justify-start items-center">
                                <div className="flex gap-0.5 items-center">
                                  <Lucide.Clock className="size-3 stroke-neutral-700" />

                                  {isOpen(business) && (
                                    <p className="leading-none text-xs text-green-600 font-medium">
                                      Open
                                    </p>
                                  )}

                                  {!isOpen(business) && (
                                    <p className="leadning-none text-xs text-red-600 font-medium">
                                      Closed
                                    </p>
                                  )}
                                </div>

                                <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

                                <div className="flex gap-1 items-center">
                                  <p className="leading-none text-xs font-semibold text-neutral-800">
                                    {formatRating.format(business.rating)}
                                  </p>

                                  <ul className="flex flex-row gap-0.5">
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-white" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-white" />
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </header>

                            <div className="h-px bg-neutral-200 mx-1 mt-4 mb-2" />

                            <ul className="flex flex-col gap-1">
                              {business.tags.slice(0, 4).map((tag) => {
                                const _ = PERFECT_FOR[tag]
                                if (_ === undefined) return

                                return (
                                  <li key={tag}>
                                    <div className="bg-white flex flex-row gap-1 items-center justify-start ">
                                      <Lucide.Check className="stroke-neutral-600 size-3.5" />
                                      <span className="text-sm text-neutral-600 font-medium">
                                        {_}
                                      </span>
                                    </div>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        </article>
                      </Wouter.Link>
                    )
                  })}
              </ul>
            )
          },
        })}
      </section>
    </Page>
  )
}
