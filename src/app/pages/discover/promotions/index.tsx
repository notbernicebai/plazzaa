import { type ReactNode } from "react"
import { Link as WouterLink, useSearchParams } from "wouter"

import { useBusinesses } from "@/features/business/stores"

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
import { usePromotions } from "@/stores/promotions"
import { useToken } from "@/stores/token"

export function Promotions() {
  const city = useCity()
  const [token] = useToken()
  const [params] = useSearchParams()

  const remoteData = useBusinesses()
  const remotePromotions = usePromotions()

  const businesses = RemoteData.map(remoteData, (businesses) => {
    const inCity = Filter.byCity(city, businesses)
    const filter = Filter.fromParams(params)
    return Filter.apply(filter, inCity)
  })

  const inspect = RemoteData.bind(remoteData, (businesses) => {
    return RemoteData.bind(remotePromotions, (promotions) => {
      const inCity = Filter.byCity(city, businesses)
      const filter = Filter.fromParams(params)

      const businessToPromotions = Object.fromEntries(
        promotions.map((p) => [p.offeredBy.id, p.id]),
      )

      const final = Filter.apply(filter, inCity).filter((b) => {
        return businessToPromotions[b.id] !== undefined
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

      {token === null && <Overlay city={city} />}

      <section className="grow p-4 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Breadcrumbs.Root>
            <Breadcrumbs.Crumb href={`/discover/${city}`}>
              {city}
            </Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href={`/discover/${city}/promotions`} active>
              Promotions
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>Promotions</Header.Title>
              <Header.Subtitle>
                {RemoteData.fold3Unsafe(businesses, {
                  onNone: (): ReactNode => <Header.Skeleton.Subtitle />,
                  onSuccess: (businesses): ReactNode => {
                    return (
                      <>
                        <span className="font-semibold">
                          {businesses.length}
                        </span>
                        <span> businesses with promotions available </span>
                      </>
                    )
                  },
                })}
              </Header.Subtitle>
            </Header.Content>
            {/**/}
            {/* <Header.Control.Root> */}
            {/*   <Header.Control.Filters */}
            {/*     href={`/discover/${city}/promotions/filters?${params.toString()}`} */}
            {/*   /> */}
            {/*   <Header.Control.Sort href="#" /> */}
            {/* </Header.Control.Root> */}
          </Header.Root>
        </div>

        <Chips chips={chips} />

        {RemoteData.fold3Unsafe(inspect, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            if (businesses.length === 0) {
              return <Empty>No businesses under this tag</Empty>
            }

            return <Business.CardGrid businesses={businesses} />
          },
        })}
      </section>
    </section>
  )
}

function Overlay({ city }: { city: string }) {
  return (
    <div className="h-full w-full bg-black/10 backdrop-blur-[2px] z-5 absolute flex justify-center">
      <div className="bg-white rounded-4xl border-1 border-neutral-100 h-min sticky top-[35%] my-16 w-4/5 p-8 flex flex-col justify-center">
        <div className="font-sora font-bold text-xl text-neutral-700 text-center">
          Want to access our Promotions?
        </div>

        <div className="h-2" />

        <div className="font-sora text-neutral-400 text-base text-center">
          Create an account to view amazing discounts and offers in{" "}
          <span className="font-semibold">{city}</span>
        </div>

        <div className="h-10" />

        <div className="flex flex-col gap-4 items-center">
          <WouterLink
            className="w-full"
            href={`/auth/sign-up?redirect=/discover/${city}/promotions`}
          >
            <div className="w-full bg-primary/90 p-4 rounded-2xl flex justify-center items-center">
              <span className="font-sora font-medium text-white">
                Create an account
              </span>
            </div>
          </WouterLink>

          <WouterLink href={`/discover/${city}`}>
            <span className="block text-neutral-400 font-sora text-xs font-semibold">
              Maybe later
            </span>
          </WouterLink>
        </div>
      </div>
    </div>
  )
}
