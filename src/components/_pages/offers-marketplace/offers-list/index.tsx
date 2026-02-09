import * as Wouter from "wouter"
import * as RD from "@/lib/remote-data"

import { OfferCard } from "../offer-card"
import { OffersLoading } from "../offers-loading"

import { useSearchTerm } from "@/hooks/offers"
import { useOffers } from "@/stores/special-offers"
import { searchOffers } from "@/utils/offer"
import type { Weekday } from "@/types/weekday"

export function OffersList() {
  const offers = useOffers()
  const searchTerm = useSearchTerm()
  const filters = useOfferFilters()

  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  })
  const city: readonly [string, string][] = filters.city
    ? [["city", filters.city]]
    : []
  const category: readonly [string, string][] = filters.category
    ? [["category", filters.category]]
    : []
  const price: readonly [string, string][] = filters.priceMax
    ? [["priceMax", formatter.format(filters.priceMax)]]
    : []
  const days: readonly [string, string][] = filters.days.map(
    (day) => ["day", day.toLowerCase()] as const,
  )

  const chips = [...city, ...category, ...price, ...days]

  const filteredOffers = RD.map(offers, (offers) => {
    const searched = searchOffers(searchTerm, offers)
    return searched.filter((offer) => {
      const price = offer.discountPrice?.price ?? offer.originalPrice.price
      const city = offer.offeredBy.city
      const category = offer.category

      const hasCategory =
        filters.category === null || category === undefined
          ? true
          : category === filters.category
      const isInCity = filters.city === null ? true : city === filters.city
      const isOnDay =
        filters.days.length === 0
          ? true
          : filters.days.some((day) => offer.recurrentDaysOfWeek.includes(day))
      const isBelowPriceMax = price < (filters.priceMax ?? Infinity)

      return isInCity && isBelowPriceMax && isOnDay && hasCategory
    })
  })

  return (
    <div className="flex flex-col gap-6">
      <Chips chips={chips}></Chips>

      <ul className="flex flex-col gap-4 grow">
        {RD.fold3Unsafe(filteredOffers, {
          onNone: (): React.ReactNode => {
            return <OffersLoading />
          },
          onSuccess: (offers): React.ReactNode => {
            return offers.map((offer) => {
              return (
                <li key={offer.id}>
                  <OfferCard offer={offer} />
                </li>
              )
            })
          },
        })}
      </ul>
    </div>
  )
}

function useOfferFilters() {
  const [params] = Wouter.useSearchParams()

  const priceMax = params.get("price_max")

  return {
    days: params.getAll("day").map((_) => _.toUpperCase()) as Weekday[],
    city: params.get("city"),
    category: params.get("category"),
    priceMax: priceMax ? parseInt(priceMax) : null,
  }
}

type ChipsProps = {
  chips: readonly (readonly [string, string])[]
}

export function Chips({ chips }: ChipsProps) {
  const [params, setParams] = Wouter.useSearchParams()

  if (0 === chips.length) {
    return null
  }

  return (
    <Root
      handleClear={() => {
        params.delete("day")
        params.delete("price_max")
        params.delete("city")
        params.delete("category")
        setParams(params)
      }}
    >
      {chips.map(([name, value]) => {
        return <Chip key={`${name}:${value}`} name={name} value={value} />
      })}
    </Root>
  )
}

export function Root({
  children,
  handleClear,
}: React.PropsWithChildren<{ handleClear?: () => void }>) {
  return (
    <div className="border-1 border-neutral-100 flex flex-col gap-4 bg-neutral-50 rounded-xl p-4">
      <div className="flex flex-row justify-between items-center">
        <div className="font-sora font-medium text-neutral-600 text-sm">
          Filters
        </div>
        <button
          type="button"
          className="font-sora font-medium text-xs"
          onClick={() => {
            handleClear?.()
          }}
        >
          Clear
        </button>
      </div>

      <div className="flex flex-row flex-wrap gap-x-2 gap-y-3">{children}</div>
    </div>
  )
}

export function Chip({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex flex-col border-1 border-neutral-200 bg-neutral-100 px-3 py-3 rounded-xl relative">
      <span className="font-sora text-xxs font-bold text-neutral-400 capitalize absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-1 rounded-md bg-neutral-50 border-1 border-neutral-200">
        {name}
      </span>
      <span className="font-sora font-medium text-xs text-neutral-400 capitalize">
        {value}
      </span>
    </div>
  )
}
