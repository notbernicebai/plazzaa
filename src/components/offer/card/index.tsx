import * as React from "react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"

export function Card({ offer }: { offer: SpecialOffer }) {
  const mapping: Record<string, string> = {
    MONDAY: "mon",
    TUESDAY: "tue",
    WEDNESDAY: "wed",
    THURSDAY: "thu",
    FRIDAY: "fri",
    SATURDAY: "sat",
    SUNDAY: "sun",
  }

  const formatter = React.useMemo(() => {
    return {
      date: new Intl.DateTimeFormat("en-NG", {
        month: "short",
        day: "2-digit",
      }),

      price: new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: offer.originalPrice.priceCurrency,
        currencyDisplay: "narrowSymbol",
        roundingMode: "ceil",
        roundingIncrement: 1000,
        maximumFractionDigits: 0,
      }),
    }
  }, [offer.id])

  return (
    <Wouter.Link href={`/offers-marketplace/offer/${offer.id}`}>
      <article className="border border-neutral-200 rounded-xl">
        <div className="flex justify-between bg-neutral-50 border-b border-neutral-200 rounded-t-xl py-1 px-4">
          <div className="flex flex-row gap-1">
            {offer.recurrentDaysOfWeek.map((day) => {
              return (
                <Chip key={day} size="xxs" fill="light" color="neutral">
                  {mapping[day]}
                </Chip>
              )
            })}
          </div>

          <div className="flex flex-row gap-1 justify-start items-center">
            <Lucide.CalendarIcon className="text-neutral-400 size-3.5" />
            <span className="font-sora font-medium text-xs text-neutral-400">
              {offer.startDate && formatter.date.format(offer.startDate)}
              {offer.endDate && <span> &mdash; </span>}
              {offer.endDate && formatter.date.format(offer.endDate)}
            </span>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-2">
          <p className="grow text-sm text-neutral-600 font-medium">
            {offer.name}
          </p>
          <p className="grow text-sm text-neutral-400">{offer.description}</p>
          <div className="flex flex-row gap-2 items-center justify-end">
            {offer.discountPrice && (
              <span className="font-sora text-neutral-400 text-xs line-through">
                {formatter.price.format(offer.originalPrice.price)}
              </span>
            )}

            <Chip size="xs" color="blue" fill="light">
              {formatter.price.format(
                Math.min(
                  offer.discountPrice?.price ?? offer.originalPrice.price,
                ),
              )}
            </Chip>
          </div>
        </div>
      </article>
    </Wouter.Link>
  )
}

export function CardLite({ offer }: { offer: SpecialOffer }) {
  const formatter = React.useMemo(() => {
    return {
      date: new Intl.DateTimeFormat("en-NG", {
        month: "short",
        day: "2-digit",
      }),

      price: new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: offer.originalPrice.priceCurrency,
        currencyDisplay: "narrowSymbol",
        roundingMode: "ceil",
        roundingIncrement: 1000,
        maximumFractionDigits: 0,
      }),
    }
  }, [offer.id])

  return (
    <Wouter.Link href={`/offers-marketplace/offer/${offer.id}`}>
      <article className="border border-neutral-200 rounded-xl">
        <div className="p-4 flex flex-col gap-2">
          <p className="grow text-sm text-neutral-600 font-medium">
            {offer.name}
          </p>
          <div className="flex flex-row gap-2 items-center justify-end">
            {offer.discountPrice && (
              <span className="font-sora text-neutral-400 text-xs line-through">
                {formatter.price.format(offer.originalPrice.price)}
              </span>
            )}

            <Chip size="xs" color="blue" fill="light">
              {formatter.price.format(
                Math.min(
                  offer.discountPrice?.price ?? offer.originalPrice.price,
                ),
              )}
            </Chip>
          </div>
        </div>
      </article>
    </Wouter.Link>
  )
}
