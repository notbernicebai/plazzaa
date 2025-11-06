import { type ReactNode } from "react"

import { useBusinesses } from "@/features/business/stores"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"

import * as Business from "@/features/business/components"
import * as RemoteData from "@/lib/remote-data"
import * as Breadcrumbs from "@/components/breadcrumbs"
import * as Scroll from "@/components/scroll"

import { Filter, Group } from "@/features/business/lib"
import { useCity } from "@/hooks"

export function Categories() {
  const city = useCity()
  const remoteData = useBusinesses()

  const data = RemoteData.map(remoteData, (businesses) => {
    const inCity = Filter.byCity(city, businesses)
    const groups = Group.byCategory(inCity)
    return { groups }
  })

  return (
    <section className="relative flex flex-col">
      <Topbar />
      <Scroll.Button.Top />

      <section className="p-4 flex flex-col gap-2">
        <div className="flex flex-col justify-center items-center gap-2">
          <Breadcrumbs.Root>
            <Breadcrumbs.Crumb href={`/discover/${city}`}>
              {city}
            </Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href="#" active>
              Categories
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Title>Discover Category</Header.Title>
            <Header.Subtitle>
              Browse different types of businesses.
            </Header.Subtitle>
          </Header.Root>
        </div>

        <div className="flex flex-col gap-6">
          {RemoteData.fold3Unsafe(data, {
            onNone: (): ReactNode => {
              return (
                <>
                  <Business.Skeleton.Tabs length={5} />
                  <Business.Skeleton.GroupList />
                </>
              )
            },
            onSuccess: ({ groups }): ReactNode => {
              const items = groups.map(([name, businesses]) => {
                return [
                  name,
                  `/discover/${city}/categories/${name}`,
                  businesses,
                ] as const
              })

              return (
                <>
                  <Business.Tabs items={items} />
                  <Business.GroupList items={items} />
                </>
              )
            },
          })}
        </div>
      </section>
    </section>
  )
}
