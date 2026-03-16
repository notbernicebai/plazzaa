import { Chip } from "@/components/chip"
import type { MenuItem } from "@/types/menu"

export function Card({ item }: { item: MenuItem }) {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: item.priceSpecification.priceCurrency,
    currencyDisplay: "narrowSymbol",
    roundingMode: "ceil",
    roundingIncrement: 1000,
    maximumFractionDigits: 0,
  })

  return (
    <div className="flex flex-col gap-2 border border-neutral-200 p-4 rounded-xl">
      <p className="grow text-sm text-neutral-600 font-medium">{item.name}</p>
      <p className="grow text-sm text-neutral-400">{item.description}</p>
      <Chip size="xs" color="blue" fill="light">
        {formatter.format(item.priceSpecification.price)}
      </Chip>
    </div>
  )
}

export function CardLite({ item }: { item: MenuItem }) {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: item.priceSpecification.priceCurrency,
    currencyDisplay: "narrowSymbol",
    roundingMode: "ceil",
    roundingIncrement: 1000,
    maximumFractionDigits: 0,
  })

  return (
    <div className="flex flex-col gap-2 border border-neutral-200 p-4 rounded-xl">
      <p className="grow text-sm text-neutral-600 font-medium">{item.name}</p>
      <Chip size="xs" color="blue" fill="light">
        {formatter.format(item.priceSpecification.price)}
      </Chip>
    </div>
  )
}
