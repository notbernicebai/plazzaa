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
      <article className="flex flex-col rounded-xl border-1 border-neutral-200">
        <div className="bg-neutral-50/50 border-b-1 flex flex-row justify-between items-center border-neutral-200 rounded-t-xl">
          <div className="py-1.5 px-3 flex flex-row flex-wrap gap-1">
            {offer.recurrentDaysOfWeek.length === 7 ? (
              <Chip size="xxs" fill="light" color="neutral">
                All Week
              </Chip>
            ) : (
              offer.recurrentDaysOfWeek.map((day) => {
                return (
                  <Chip key={day} size="xxs" fill="light" color="blue">
                    {mapping[day]}
                  </Chip>
                )
              })
            )}
          </div>

          <div className="flex flex-row">
            <div className="py-1.5 px-3 flex flex-row gap-1 justify-start items-center">
              <Lucide.CalendarIcon className="text-neutral-400 size-3.5" />
              <span className="font-sora font-medium text-xs text-neutral-400">
                {offer.startDate && dateFormatter.format(offer.startDate)}
                {offer.endDate && <span> &mdash; </span>}
                {offer.endDate && dateFormatter.format(offer.endDate)}
              </span>
            </div>
            {/* <button */}
            {/*   className="py-1.5 px-3" */}
            {/*   onClick={(event) => { */}
            {/*     event.preventDefault() */}
            {/*     console.log("[save]:", offer.name) */}
            {/*   }} */}
            {/* > */}
            {/*   <Lucide.Heart */}
            {/*     className={ */}
            {/*       Math.random() < 0.3 */}
            {/*         ? `stroke-red-500 fill-red-500 size-5` */}
            {/*         : `stroke-neutral-200 fill-white size-5` */}
            {/*     } */}
            {/*   /> */}
            {/* </button> */}
          </div>
        </div>
        <div className="p-3 grid grid-cols-[4fr_6fr] gap-2">
          <div className="items-center flex flex-col gap-2">
            <div className="w-full h-40 rounded-xl bg-neutral-50 border-neutral-200 border-1 relative">
              <img
                loading="lazy"
                className="object-cover w-full inset-0 h-40 rounded-lg absolute"
                src={offer.offeredBy.logo}
                alt="offer.offeredBy"
              />

              <div className="absolute inset-0 top-0 left-0 h-full w-full rounded-xl bg-linear-to-b from-black/0 from-60% to-black/75" />

              <div className="absolute bottom-0 left-0 flex flex-row items-center justify-start p-2 gap-0.5">
                <Lucide.MapPin className="size-3.5 text-white" />
                <p className="flex flex-row gap-2 font-medium items-center justify-start text-white text-xs">
                  {offer.offeredBy.town}
                </p>
              </div>
              <span></span>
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
                <div className="h-2" />
                <p className="line-clamp-3 text-xs text-neutral-500">
                  {offer.description}
                </p>
              </header>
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
        </div>
      </article>
    </Wouter.Link>
  )
}
