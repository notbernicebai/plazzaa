import * as Wouter from "wouter"

import * as RD from "@/lib/remote-data"

import * as Filters from "@/components/filter"

import * as Scroll from "@/components/scroll"
import { useOffers } from "@/stores/special-offers"
import { WEEKDAYS } from "@/config"
import { useToken } from "@/stores/token"

export function OffersFilters() {
  const [token] = useToken()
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

  if (token === null) {
    return (
      <Wouter.Redirect
        to="/auth/sign-in?redirect=/offers-marketplace/all"
        replace
      />
    )
  }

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

          <div className="flex flex-row gap-2 items-center">
            <label
              htmlFor="price_min"
              className="grow flex flex-row items-center justify-center"
            >
              <input
                type="number"
                id="price_min"
                name="price_min"
                value={params.get("price_min") ?? ""}
                className="placeholder:text-neutral-300 focus:border-primary transition-all text-center rounded-md outline-none border-2 border-neutral-100 py-2 px-4 text-base text-neutral-600 w-full user-invalid:border-red-600"
                placeholder="Min"
                onChange={(event) => {
                  params.set("price_min", event.target.value)
                  setParams(params, { replace: true })
                }}
              />
            </label>
            <span className="text-neutral-400">&mdash;</span>
            <label
              htmlFor="price_max"
              className="flex grow flex-row items-center"
            >
              <input
                type="number"
                id="price_max"
                name="price_max"
                value={params.get("price_max") ?? ""}
                className="placeholder:text-neutral-300 focus:border-primary transition-all text-center rounded-md outline-none border-2 border-neutral-100 py-2 px-4 text-base text-neutral-600 w-full user-invalid:border-red-600"
                placeholder="Max"
                onChange={(event) => {
                  params.set("price_max", event.target.value)
                  setParams(params, { replace: true })
                }}
              />
            </label>
          </div>
        </Filters.Field.Root>

        <div className="h-6" />
      </Filters.Form>
    </section>
  )
}
