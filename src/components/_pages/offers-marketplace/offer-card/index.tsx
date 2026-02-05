import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import type { Business } from "@/features/business/types"
import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"

export function OfferCard({
  offer,
  business,
}: {
  offer: SpecialOffer
  business: Business
}) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: offer.originalPrice.priceCurrency,
    currencyDisplay: "narrowSymbol",
    roundingMode: "ceil",
    roundingIncrement: 1000,
    maximumFractionDigits: 0,
  })

  const displayPrice = Math.min(
    offer.discountPrice?.price ?? offer.originalPrice.price,
  )

  return (
    <Wouter.Link href="#">
      <article className="p-3 rounded-xl border-1 border-neutral-100 grid grid-cols-[4fr_6fr] gap-4">
        <div className="rounded-xl bg-neutral-50 border-neutral-100 border-1 relative">
          <img
            className="object-cover h-full w-full inset-0 aspect-square rounded-lg absolute"
            src={business.logo}
            alt="business"
          />
        </div>
        <div className="grow flex flex-col gap-2">
          <header>
            <h3 className="text-neutral-600 text-base font-medium">
              {offer.name}
            </h3>
            <p className="flex flex-row gap-2 items-center justify-start text-neutral-400 text-sm truncate ellipis">
              {business.name}
            </p>
          </header>

          <div className="flex flex-row items-center justify-start">
            <Lucide.MapPin className="size-3.5 text-neutral-400" />
            <p className="flex flex-row gap-2 items-center justify-start text-neutral-400 text-xs">
              {business.town}
            </p>
          </div>

          {offer.category && (
            <Chip size="xs" color="neutral" fill="light">
              {offer.category}
            </Chip>
          )}

          <div className="h-6" />

          <div className="flex flex-row gap-2 items-center justify-end">
            {offer.discountPrice && (
              <span className="font-sora text-neutral-400 text-xs line-through">
                {formatter.format(offer.originalPrice.price)}
              </span>
            )}

            <Chip size="xs" color="blue" fill="light">
              {formatter.format(displayPrice)}
            </Chip>
          </div>
        </div>
      </article>
    </Wouter.Link>
  )
}
