import * as React from "react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"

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
    <article className="p-4 rounded-3xl bg-white flex flex-col justify-between border border-neutral-200">
      <div className="flex flex-col gap-1">
        <div className="bg-neutral-50 rounded-xl h-64 relative overflow-hidden">
          <img
            src={offer.offeredBy.logo}
            className="size-full top-0 left-0 absolute object-center object-cover"
          />
        </div>
        <div className="h-2" />

        <header className="flex flex-col gap-1">
          <div className="flex justify-between">
            <div className="flex flex-row gap-1 items-center">
              {offer.recurrentDaysOfWeek.map((day) => {
                return (
                  <React.Fragment key={day}>
                    <div className="capitalize text-neutral-400 text-xs font-medium">
                      {mapping[day]}
                    </div>
                    <span className="last:hidden">
                      <Lucide.Circle className="size-1 fill-secondary stroke-primary" />
                    </span>
                  </React.Fragment>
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

          <div className="flex flex-col gap-0">
            <h3 className="text-lg text-neutral-600 font-semibold">
              {offer.name}
            </h3>

            <p className="text-neutral-400 font-normal text-sm line-clamp-4">
              {offer.description}
            </p>
          </div>
        </header>
      </div>

      <div className="h-8" />

      <div className="flex flex-row gap-4">
        <button className="border border-neutral-400 bg-secondary w-min rounded-s-full rounded-e-full px-4 py-2 flex flex-row gap-1 items-center justify-center">
          <Lucide.Tag className="stroke-neutral-700 size-3.5" />
          <span className="whitespace-nowrap text-neutral-700 text-xs font-semibold  text-center">
            View Offer
          </span>
        </button>

        <button className="flex flex-row gap-1 justify-center items-center">
          <div className="tracking-tighter text-neutral-500">
            &mdash;&mdash;
          </div>

          <div />

          <span className="capitalize text-neutral-500 text-sm font-semibold">
            {formatter.price.format(
              offer.discountPrice?.price ?? offer.originalPrice.price,
            )}
          </span>
        </button>
      </div>
    </article>
  )
}
