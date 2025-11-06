import { type ReactNode } from "react"
import { useParams, useSearchParams } from "wouter"

import { useBusinesses } from "@/features/business/stores"

import { PathParameterError } from "@/lib/errors/ui"
import * as RemoteData from "@/lib/remote-data"

import * as Business from "@/features/business/components"
import * as Breadcrumbs from "@/components/breadcrumbs"
import * as Scroll from "@/components/scroll"

import { Topbar } from "@/components/topbar"
import { WithControls as Header } from "@/components/header"

import { Chips } from "@/features/business/components/filter"

import { Url, Filter } from "@/features/business/lib"
import { Empty } from "@/components/empty"
import { useCity } from "@/hooks"

export function Category() {
  const city = useCity()
  const { name } = useParams()
  const [params] = useSearchParams()

  if (name === undefined) {
    const tag = "missing"
    const details = { tag } as const
    const parameter = "name"
    const schema = "/discover/:city/categories/:name"
    throw new PathParameterError(parameter, schema, details)
  }

  const remoteData = useBusinesses()

  const businesses = RemoteData.map(remoteData, (businesses) => {
    const inCity = Filter.byCity(city, businesses)
    const underCategory = Filter.byCategory(name, inCity)
    return Filter.apply(Filter.fromParams(params), underCategory)
  })

  const chips = Url.Filter.enumerate(params)

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <section className="grow p-4 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Breadcrumbs.Root>
            <Breadcrumbs.Crumb href={`/discover/${city}`}>
              {city}
            </Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href={`/discover/${city}/categories`}>
              Categories
            </Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href="#" active>
              {name}
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>{name}</Header.Title>
              <Header.Subtitle>
                {RemoteData.fold3Unsafe(businesses, {
                  onNone: (): ReactNode => <Header.Skeleton.Subtitle />,
                  onSuccess: (businesses): ReactNode => {
                    return (
                      <>
                        <span className="font-semibold">
                          {businesses.length}
                        </span>
                        <span> businesses under </span>
                        <span className="font-semibold capitalize">{name}</span>
                        {0 < chips.length ? (
                          <span> matching filters</span>
                        ) : (
                          <span> category</span>
                        )}
                      </>
                    )
                  },
                })}
              </Header.Subtitle>
            </Header.Content>

            <Header.Control.Root>
              <Header.Control.Filters
                href={`/discover/${city}/categories/${name}/filters?${params.toString()}`}
              />
              <Header.Control.Sort href="#" />
            </Header.Control.Root>
          </Header.Root>
        </div>

        <Chips chips={chips} />

        {RemoteData.fold3Unsafe(businesses, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            if (businesses.length === 0) {
              return <Empty>No businesses under in this category</Empty>
            }

            return <Business.CardGrid businesses={businesses} />
          },
        })}
      </section>
    </section>
  )
}
