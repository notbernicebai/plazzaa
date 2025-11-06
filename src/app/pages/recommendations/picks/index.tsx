import { useBusinesses } from "@/features/business/stores"
import { /*Url*/ Filter } from "@/features/business/lib"
import * as RemoteData from "@/lib/remote-data"
import { useSearchParams } from "wouter"

import * as Scroll from "@/components/scroll"
import { Topbar } from "@/components/topbar"
import { WithControls as Header } from "@/components/header"
import * as Breadcrumbs from "@/components/breadcrumbs"
// import { Chips } from "@/features/business/components/filter"
import * as Business from "@/features/business/components"
import { Empty } from "@/components/empty"

export function Picks() {
  const [params] = useSearchParams()
  const remoteData = useBusinesses()

  const businesses = RemoteData.map(remoteData, (businesses) => {
    const filter = Filter.fromParams(params)
    return Filter.apply(filter, businesses)
  })

  // const chips = Url.Filter.enumerate(params)

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <section className="grow p-4 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Breadcrumbs.Root>
            <Breadcrumbs.Crumb href="/recommendations">
              Recommendations
            </Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href="#" active>
              Picks
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>We picked these for you</Header.Title>
            </Header.Content>

            <Header.Control.Root>
              <Header.Control.Filters
                href={`/recommendations/picks/filters?${params.toString()}`}
              />
            </Header.Control.Root>
          </Header.Root>
        </div>

        {/* <Chips chips={chips} /> */}

        {RemoteData.fold3Unsafe(businesses, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            if (businesses.length === 0) {
              return <Empty>We couldn't find a match for you</Empty>
            }

            return <Business.CardGrid businesses={businesses} />
          },
        })}
      </section>
    </section>
  )
}
