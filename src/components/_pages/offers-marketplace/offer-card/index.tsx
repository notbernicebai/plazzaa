import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"
import { analytics } from "@/api/analytics"

export function OfferCard({ offer }: { offer: SpecialOffer }) {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: offer.originalPrice.priceCurrency,
    currencyDisplay: "narrowSymbol",
    roundingMode: "ceil",
    roundingIncrement: 1000,
    maximumFractionDigits: 0,
  })

  const dateFormatter = new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "2-digit",
  })

  const displayPrice = Math.min(
    offer.discountPrice?.price ?? offer.originalPrice.price,
  )

  const mapping: Record<string, string> = {
    MONDAY: "mon",
    TUESDAY: "tue",
    WEDNESDAY: "wed",
    THURSDAY: "thu",
    FRIDAY: "fri",
    SATURDAY: "sat",
    SUNDAY: "sun",
  }

  return (
    <Wouter.Link
      onClick={() => {
        analytics.trackEvent("#OfferCardClicked", {
          id: offer.id,
          name: offer.name,
          city: offer.offeredBy.city,
          town: offer.offeredBy.town,
          businessId: offer.offeredBy.id,
          businessName: offer.offeredBy.name,
        })
      }}
      href={`/offers-marketplace/offer/${offer.id}`}
    >
      <article className="p-3 rounded-xl border-1 border-neutral-100 grid grid-cols-[4fr_6fr] gap-4">
        <div className="items-center flex flex-col gap-2">
          <div className="w-full aspect-square rounded-xl bg-neutral-50 border-neutral-100 border-1 relative">
            <img
              className="object-cover w-full inset-0 aspect-square rounded-lg absolute"
              src={offer.offeredBy.logo}
              alt="offer.offeredBy"
            />
          </div>
          <div className="flex flex-row gap-1 justify-start items-center">
            <Lucide.CalendarIcon className="text-neutral-400 size-3.5" />
            <span className="font-sora font-medium text-xs text-neutral-400">
              {offer.startDate && dateFormatter.format(offer.startDate)}
              {offer.endDate && <span> &mdash; </span>}
              {offer.endDate && dateFormatter.format(offer.endDate)}
            </span>
          </div>
        </div>
        <div className="grow justify-between flex flex-col gap-2">
          <div className="flex flex-col gap-2">
            <header>
              <h3 className="text-neutral-600 text-base font-medium">
                {offer.name}
              </h3>
              <p className="flex flex-row gap-2 items-center justify-start text-neutral-400 text-sm">
                {offer.offeredBy.name}
              </p>
            </header>

            <div className="gap-2 flex flex-row items-center justify-start">
              <div className="flex flex-row items-center justify-start">
                <Lucide.MapPin className="size-3.5 text-neutral-400" />
                <p className="flex flex-row gap-2 items-center justify-start text-neutral-400 text-xs">
                  {offer.offeredBy.town}, {offer.offeredBy.city}
                </p>
              </div>
            </div>

            <div className="flex flex-row flex-wrap gap-1 mt-1">
              {offer.recurrentDaysOfWeek.map((day) => {
                return (
                  <Chip key={day} size="xxs" fill="light" color="neutral">
                    {mapping[day]}
                  </Chip>
                )
              })}
            </div>
          </div>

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
