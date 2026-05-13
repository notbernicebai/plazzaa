import { type ReactNode } from "react"

import { useSearchParams } from "wouter"
import { useBusinesses } from "@/features/business/stores"

import * as RemoteData from "@/lib/remote-data"
import * as Business from "@/features/business/components"
import * as Breadcrumbs from "@/components/breadcrumbs"
import * as Scroll from "@/components/scroll"

import { Topbar } from "@/components/topbar"
import { WithControls as Header } from "@/components/header"

import { Chips } from "@/features/business/components/filter"
import { Url, Filter, Search, Sort } from "@/features/business/lib"

export function SearchResults() {
  const [params] = useSearchParams()
  const term = params.get("term")

  const filters = Url.Filter.enumerate(params)

  const remoteData = useBusinesses()
  const businesses = RemoteData.map(remoteData, (businesses) => {
    const searched =
      term === null ? businesses : Search.forTerm(term, businesses)

    const filtered = Filter.apply(Filter.fromParams(params), searched)
    const sorted = Sort.apply(filtered, Sort.fromParams(params))

    return sorted
  })

  return (
    <section className="min-h-screen">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <section className="p-4 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Breadcrumbs.Root>
            <Breadcrumbs.Crumb href="/search">Search</Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href="#" active>
              Results
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>Search</Header.Title>
              <Header.Subtitle>
                {RemoteData.fold3Unsafe(businesses, {
                  onNone: (): ReactNode => <Header.Skeleton.Subtitle />,
                  onSuccess: (businesses): ReactNode => {
                    return (
                      <>
                        <span>Showing </span>
                        <span className="font-semibold">
                          {businesses.length}
                        </span>
                        <span> results</span>
                        {term !== null && (
                          <span className="font-semibold"> for "{term}"</span>
                        )}
                        {0 < filters.length && <span> matching filters </span>}
                      </>
                    )
                  },
                })}
              </Header.Subtitle>
            </Header.Content>

            <Header.Control.Root>
              <Header.Control.Filters
                href={`/search/results/filters?${params.toString()}`}
              />
              <Header.Control.Sort
                href={`/search/results/sort?${params.toString()}`}
              />
            </Header.Control.Root>
          </Header.Root>
        </div>

        <Chips chips={filters} />

        {RemoteData.fold3Unsafe(businesses, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            return <Business.CardGrid businesses={businesses} />
          },
        })}
      </section>
    </section>
  )
}
