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
import { Url, Filter } from "@/features/business/lib"
import { useCity } from "@/hooks"
import { useActiveSpecialOffers } from "@/stores/special-offers"
import { XIcon } from "lucide-react"

export function SpecialOffers() {
  const city = useCity()
  const [params] = useSearchParams()

  const remoteData = useBusinesses()
  const remoteSpecialOffers = useActiveSpecialOffers()

  const businessesWithOffers = RemoteData.bind(remoteData, (businesses) => {
    return RemoteData.bind(remoteSpecialOffers, (specialOffers) => {
      const inCity = Filter.byCity(city, businesses)
      const filter = Filter.fromParams(params)

      const businessToSpecialOffers = Object.fromEntries(
        specialOffers.map((p) => [p.offeredBy.id, p.id]),
      )

      const final = Filter.apply(filter, inCity).filter((b) => {
        return businessToSpecialOffers[b.id] !== undefined
      })

      return RemoteData.of(final)
    })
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
            <Breadcrumbs.Crumb href={`/discover/${city}/special-offers`} active>
              Special Offers
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>Special Offers</Header.Title>
              <Header.Subtitle>
                {RemoteData.fold3Unsafe(businessesWithOffers, {
                  onNone: (): ReactNode => <Header.Skeleton.Subtitle />,
                  onSuccess: (businesses): ReactNode => {
                    return (
                      <>
                        <span className="font-semibold">
                          {businesses.length}
                        </span>
                        <span> businesses with special offers available </span>
                      </>
                    )
                  },
                })}
              </Header.Subtitle>
            </Header.Content>
          </Header.Root>
        </div>

        <Chips chips={chips} />

        {RemoteData.fold3Unsafe(businessesWithOffers, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            if (businesses.length === 0) {
              return (
                <section className="grow px-8 py-6 flex flex-col items-center justify-center gap-2">
                  <XIcon className="text-neutral-500 size-8" />
                  <h3 className="font-sora font-semibold text-lg text-neutral-600">
                    No offers at the moment
                  </h3>
                  <span className="font-sora text-netural-300 text-sm text-center text-neutral-500">
                    Unfortunately there are no businesses currently running
                    offers at this time. <br />
                    Check back later
                  </span>
                </section>
              )
            }

            return <Business.CardGrid businesses={businesses} />
          },
        })}
      </section>
    </section>
  )
}
