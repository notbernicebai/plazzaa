import { type ReactNode } from "react"
import { Link as LinkWouter, useLocation } from "wouter"

import { useBusinesses } from "@/features/business/stores"

import * as RemoteData from "@/lib/remote-data"

import * as Scroll from "@/components/scroll"
import * as Business from "@/features/business/components"
import * as Hero from "./hero"

import { Menu } from "@/components/menu"

import { Extract, Filter, Group } from "@/features/business/lib"
import { SearchIcon } from "lucide-react"
import { ICONS } from "@/config"
import { RecommendationsCta, OffersCta } from "@/components/card"
import { analytics } from "@/api/analytics"
import { useCity } from "@/hooks"
import { preferentialSort } from "@/lib/array"
import { useActiveSpecialOffers } from "@/stores/special-offers"
import { ScrollArea } from "@base-ui-components/react/scroll-area"

export { SpecialOffers } from "./special-offers"

export { Tags } from "./tags"
export { Tag } from "./tags/[name]"
export { Filters as TagFilters } from "./tags/[name]/filters"

export { Categories } from "./categories"
export { Category } from "./categories/[name]"
export { Filters as CategoryFilters } from "./categories/[name]/filters"

export function Discover() {
  const [, setLocation] = useLocation()
  const remoteData = useBusinesses()
  const remoteSpecialOffers = useActiveSpecialOffers()

  const city = useCity()

  const data = RemoteData.map(remoteData, (businesses) => {
    const cities = Extract.cities(businesses)
    const categories = Extract.categories(businesses)
    const filtrate = Filter.byCity(city, businesses)

    const groups = Group.byTag(filtrate)
    const sorted = preferentialSort(
      groups,
      ["Plazzaa Picks", "Discounts", "Local Favourites"],
      (item, ord) => {
        return item[0] === ord
      },
    )
    return { categories, cities, groups: sorted }
  })

  const businessesWithSpecialOffers = RemoteData.bind(
    remoteData,
    (businesses) => {
      return RemoteData.bind(remoteSpecialOffers, (specialOffers) => {
        const businessToSpecialOffers = Object.fromEntries(
          specialOffers.map((o) => [o.offeredBy.id, o.id]),
        )

        const final = Filter.byCity(city, businesses).filter((b) => {
          return businessToSpecialOffers[b.id] !== undefined
        })

        return RemoteData.of(final)
      })
    },
  )

  return (
    <section className="relative flex flex-col">
      <Scroll.Button.Top />

      <Hero.Root>
        <div className="flex justify-between items-center">
          {RemoteData.fold3Unsafe(data, {
            onNone: (): ReactNode => <Hero.SelectCitySkeleton />,
            onSuccess: ({ cities }): ReactNode => (
              <Hero.SelectCity
                city={city}
                cities={cities}
                handleCityChange={(city) => {
                  setLocation(`/discover/${city}`)
                }}
              />
            ),
          })}

          <div className="place-self-end">
            <Menu color="white" />
          </div>
        </div>

        <div className="h-8" />

        <Hero.Preface city={city} />

        <div className="h-6" />

        <div className="flex gap-2 items-center justify-center">
          <LinkWouter
            href="/search"
            className="bg-secondary px-4 py-2 rounded-full flex flex-row gap-2 justify-center items-center"
          >
            <SearchIcon className="text-black size-5" />
            <span className="font-sora font-semibold text-sm text-black">
              Search Plazzaa
            </span>
          </LinkWouter>
        </div>
      </Hero.Root>

      <section className="p-4">
        <div className="flex flex-col gap-4">
          {RemoteData.fold3Unsafe(data, {
            onNone: (): ReactNode => {
              return (
                <>
                  <div />
                  <div className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar">
                    {Array(20)
                      .fill(0)
                      .map((_, index) => {
                        const count = 5 + Math.floor(Math.random() * 8)
                        const text = "x".repeat(count)
                        return (
                          <div key={index}>
                            <div className="flex gap-2 items-center p-4 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
                              <div className="text-transparent size-4" />
                              <div className="whitespace-nowrap capitalize font-sora text-xs text-transparent">
                                {text}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </>
              )
            },
            onSuccess: ({ categories }): ReactNode => {
              return (
                <>
                  <div />
                  <ul className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar snap-x snap-mandatory">
                    {categories.map((name) => {
                      const trackCategoryClik = () => {
                        analytics.trackEvent("Category Card Clicked", {
                          category_name: name,
                        })
                      }
                      const Icon = ICONS[name] ?? ICONS["default"]

                      return (
                        <li key={name} className="snap-start">
                          <LinkWouter
                            onClick={trackCategoryClik}
                            href={`/discover/${city}/categories/${name}`}
                          >
                            <div className="flex gap-2 items-center p-4 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
                              <Icon className="text-neutral-400 size-4" />
                              <div className="whitespace-nowrap capitalize font-sora text-xs text-neutral-400">
                                {name}
                              </div>
                            </div>
                          </LinkWouter>
                        </li>
                      )
                    })}
                  </ul>
                </>
              )
            },
          })}

          <ScrollArea.Root>
            <ScrollArea.Viewport className="snap-x snap-mandatory flex gap-4">
              <ScrollArea.Content className="contents">
                <ul className="contents">
                  <li className="snap-start">
                    <RecommendationsCta />
                  </li>
                  <li className="snap-start">
                    <OffersCta />
                  </li>
                </ul>
              </ScrollArea.Content>
            </ScrollArea.Viewport>
          </ScrollArea.Root>

          {RemoteData.fold3Unsafe(businessesWithSpecialOffers, {
            onNone: (): ReactNode => {
              return <Business.Skeleton.Group />
            },
            onSuccess: (businesses): ReactNode => {
              if (businesses.length === 0) {
                return <></>
              }

              return (
                <Business.Group
                  businesses={businesses}
                  href={`/discover/${city}/special-offers`}
                  name="Special Offers"
                />
              )
            },
          })}

          {RemoteData.fold3Unsafe(data, {
            onNone: (): ReactNode => {
              return <Business.Skeleton.GroupList />
            },
            onSuccess: ({ groups }): ReactNode => {
              const items = groups.map(([name, businesses]) => {
                return [
                  name,
                  `/discover/${city}/tags/${name}`,
                  businesses,
                ] as const
              })

              return <Business.GroupList items={items} />
            },
          })}
        </div>
      </section>
    </section>
  )
}
