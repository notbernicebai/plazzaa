import { Chip } from "@/components/chip"
import type { Menu } from "@/features/menu/types"

export function MenuItem({
  item,
  variant = "Full",
}: {
  item: Menu[number]
  variant?: "Full" | "Lite"
}) {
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
      {variant === "Full" && 40 < (item.description?.length ?? 0) && (
        <p className="grow text-sm text-neutral-400">{item.description}</p>
      )}
      <Chip size="xs" color="blue" fill="light">
        {formatter.format(item.priceSpecification.price)}
      </Chip>
    </div>
  )
}
