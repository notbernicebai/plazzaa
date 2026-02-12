import * as Wouter from "wouter"

import * as RD from "@/lib/remote-data"

import * as Filters from "@/components/filter"

import * as Scroll from "@/components/scroll"
import { useOffers } from "@/stores/special-offers"
import { WEEKDAYS } from "@/config"

export function OffersFilters() {
  const [params, setParams] = Wouter.useSearchParams()
  const [, navigate] = Wouter.useLocation()
  const searchTerm = params.get("search") ?? ""
  const base = "/offers-marketplace/search/results"

  const offers = useOffers()

  const data = RD.map(offers, (offers) => {
    const cities = new Set(offers.map((offer) => offer.offeredBy.city))

    const categories = new Set(
      offers.map((offer) => offer.category).filter((c) => c !== undefined),
    )

    return { cities, categories }
  })

  return (
    <section className="min-h-svh">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Filters.Form
        onSubmit={(event) => {
          event.preventDefault()
          navigate(`${base}?${params.toString()}`)
        }}
      >
        <Filters.Header.Root>
          <Filters.Header.Back />
          <Filters.Header.Content.Root>
            <Filters.Header.Content.Title>Filters</Filters.Header.Content.Title>
          </Filters.Header.Content.Root>
          <Filters.Header.Apply href={`${base}?${params.toString()}`} />
        </Filters.Header.Root>

        <Filters.Reset
          href={`${base}/filters?${searchTerm === "" ? "" : "search=" + searchTerm}`}
        />

        <Filters.FieldWrapped
          label="days"
          param="day"
          select="multiple"
          values={WEEKDAYS.map((w) => w.toLowerCase())}
        />

        {RD.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Filters.Skeleton.Field count={3} />,
          onSuccess: ({ cities }): React.ReactNode => {
            return (
              <Filters.FieldWrapped
                label="cities"
                param="city"
                select="single"
                values={[...cities]}
              />
            )
          },
        })}

        <Filters.Field.Root name="price">
          <Filters.Field.Header.Root>
            <Filters.Field.Header.Title>
              Price (&#8358;)
            </Filters.Field.Header.Title>
            <Filters.Field.Header.Clear
              handleClick={() => {
                params.delete("price_max")
                setParams(params, { replace: true })
              }}
            />
          </Filters.Field.Header.Root>

          <label htmlFor="price_max" className="flex flex-row items-center">
            <div className="grow">
              <span className="text-neutral-500">Offers less than</span>
            </div>
            <div className="items-center flex flex-row gap-2 text-neutral-600 font-medium">
              <input
                type="number"
                id="price_max"
                name="price_max"
                value={params.get("price_max") ?? ""}
                className="font-medium focus:border-neutral-200 transition-all text-center rounded-xl outline-none border-2 border-neutral-100 py-2 px-4 text-base text-neutral-600 w-28 user-invalid:border-red-600"
                onChange={(event) => {
                  params.set("price_max", event.target.value)
                  setParams(params, { replace: true })
                }}
              />
            </div>
          </label>
        </Filters.Field.Root>

        <div className="h-6" />
      </Filters.Form>
    </section>
  )
}
