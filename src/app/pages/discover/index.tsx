import * as Wouter from "wouter"

import { useBusinesses } from "@/features/business/stores"

import * as RemoteData from "@/lib/remote-data"

import * as Scroll from "@/components/scroll"
import * as Business from "@/features/business/components"

import { Extract, Filter, Group } from "@/features/business/lib"
import { useCity } from "@/stores/city"
import { preferentialSort } from "@/lib/array"
import { ScrollArea } from "@base-ui/react"
import { Page } from "@/components/page"

export { SpecialOffers } from "./special-offers"

export { Tags } from "./tags"
export { Tag } from "./tags/[name]"
export { Filters as TagFilters } from "./tags/[name]/filters"

export { Categories } from "./categories"
export { Category } from "./categories/[name]"
export { Filters as CategoryFilters } from "./categories/[name]/filters"

export function Discover() {
  const [city] = useCity()
  const remoteData = useBusinesses()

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

  return (
    <Page>
      <section className="relative flex flex-col">
        <Scroll.Button.Top />

        <div className="h-12" />

        <FindThingsToDo />

        <div className="h-8" />

        <section className="px-6">
          <div className="flex flex-col gap-4">
            {RemoteData.fold3Unsafe(data, {
              onNone: () => {
                return <Business.Skeleton.GroupList />
              },
              onSuccess: ({ groups }) => {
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
    </Page>
  )
}

function FindThingsToDo() {
  const [city] = useCity()
  return (
    <section className="px-6">
      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
          <ScrollArea.Content className="flex flex-row gap-2">
            {["Food", "Activities", "Beauty", "Stays", "Nightlife"].map(
              (category) => {
                return (
                  <Wouter.Link
                    href={`/discover/${city}/categories/${category}`}
                    key={category}
                  >
                    <article className="snap-start w-56 rounded-md">
                      <div className="relative h-56 rounded-md border border-neutral-100 bg-neutral-50 overflow-hidden mb-2">
                        <img
                          alt={`Find businesses about ${category}`}
                          src={`/images/categories/${category.toLowerCase()}.jpg`}
                          className="size-full object-center object-cover absolute top-0 left-0"
                        />

                        <div className="bg-linear-to-b from-black/0 from-50% to-black absolute top-0 left-0 size-full" />

                        <header className="absolute bottom-0 left-0 p-2">
                          <h3 className="text-2xl text-white font-bold capitalize">
                            {category}
                          </h3>
                        </header>
                      </div>
                    </article>
                  </Wouter.Link>
                )
              },
            )}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  )
}
