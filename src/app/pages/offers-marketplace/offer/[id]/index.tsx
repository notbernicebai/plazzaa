import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RD from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"
import { useOffer, useOffers } from "@/stores/special-offers"
import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"
import { DiscountChip } from "@/components/chip-discount"
import { OfferCard } from "@/components/_pages/offers-marketplace/offer-card"
import React from "react"
import { useToken } from "@/stores/token"

export function OfferProfile() {
  const [token] = useToken()
  const { id } = Wouter.useParams()

  if (id === undefined) {
    return "missing paramter :id"
  }

  if (token === null) {
    return (
      <Wouter.Redirect
        to="/auth/sign-in?redirect=/offers-marketplace/all"
        replace
      />
    )
  }

  return <Page id={id} />
}

function Page({ id }: { id: string }) {
  const offer = useOffer(id)
  const allOffers = useOffers()

  return (
    <section className="min-h-screen flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <div className="grow flex flex-col gap-6 p-4">
        <header>
          <h1 className="text-center text-neutral-600 text-xl font-semibold">
            Special Offer Deals
          </h1>
        </header>

        {RD.fold3Unsafe(offer, {
          onNone: (): React.ReactNode => {
            return (
              <div className="grow flex items-center justify-center">
                <Lucide.LoaderCircle className="animate-spin size-8 text-neutral-400" />
              </div>
            )
          },
          onSuccess: (offer): React.ReactNode => {
            return (
              <>
                <section className="flex flex-col gap-8">
                  <OfferDetails offer={offer} />

                  {RD.fold3Unsafe(allOffers, {
                    onNone: () => null,
                    onSuccess: (allOffers) => {
                      const filtered = allOffers.filter((o) => {
                        return (
                          o.offeredBy.id === offer.offeredBy.id &&
                          o.id !== offer.id
                        )
                      })

                      return (
                        <Gojo
                          title={`Other offers from this business`}
                          offers={filtered}
                        />
                      )
                    },
                  })}

                  {RD.fold3Unsafe(allOffers, {
                    onNone: () => null,
                    onSuccess: (allOffers) => {
                      const category = offer.category
                      if (category === undefined) return

                      const filtered = allOffers.filter(
                        (o) => category === o.category,
                      )

                      return (
                        <Gojo
                          title={`Other offers from this business`}
                          offers={filtered}
                        />
                      )
                    },
                  })}
                </section>
              </>
            )
          },
        })}
      </div>
    </section>
  )
}

function Gojo({
  title,
  offers,
}: {
  title: string
  offers: readonly SpecialOffer[]
}) {
  const [expand, setExpand] = React.useState(false)

  if (offers.length === 0) {
    return
  }

  return (
    <article className="flex flex-col gap-4">
      <button
        className="w-full flex items-center"
        onClick={() => {
          setExpand(!expand)
        }}
      >
        <header className="grow">
          <h2 className="capitalize text-left text-neutral-600 text-base font-medium">
            {title}
          </h2>
        </header>

        {1 < offers.length && (
          <div className="p-2 rounded-lg bg-neutral-100">
            {expand ? (
              <Lucide.ChevronUp className="text-neutral-400 size-5" />
            ) : (
              <Lucide.ChevronRight className="text-neutral-400 size-5" />
            )}
          </div>
        )}
      </button>

      <ul className="flex flex-col gap-4 grow">
        {offers.slice(0, expand ? offers.length : 1).map((offer) => {
          return (
            <li key={offer.id}>
              <OfferCard offer={offer} />
            </li>
          )
        })}
      </ul>
    </article>
  )
}

function OfferDetails({ offer }: { offer: SpecialOffer }) {
  const formatter = new Intl.NumberFormat("en-US", {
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
    year: "numeric",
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
    <section className="flex flex-col gap-2">
      <div className="relative flex flex-col justify-end rounded-2xl bg-neutral-50 border-1 border-neutral-100 h-60 p-4">
        <img
          className="object-cover rounded-2xl absolute h-full w-full inset-0"
          alt={`${offer.offeredBy.name} cover image`}
          src={offer.offeredBy.logo}
        />
      </div>

      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row flex-wrap gap-1 mt-1">
          {offer.recurrentDaysOfWeek.map((day) => {
            return (
              <Chip key={day} size="xxs" fill="light" color="neutral">
                {mapping[day]}
              </Chip>
            )
          })}
        </div>
        {offer.endDate !== undefined && (
          <div className="flex flex-row gap-1 justify-start items-center">
            <Lucide.CalendarIcon className="text-neutral-400 size-3.5" />
            <span className="font-sora font-medium text-xs text-neutral-400">
              {offer.startDate && dateFormatter.format(offer.startDate)}
              {offer.endDate && <span> &mdash; </span>}
              {offer.endDate && dateFormatter.format(offer.endDate)}
            </span>
          </div>
        )}
      </div>
      <div className="flex items-start">
        <div className="grow flex flex-col gap-3">
          <header className="">
            <h1 className="text-neutral-600 text-lg font-medium">
              {offer.name}
            </h1>
            <div className="flex flex-row gap-2 items-center justify-start">
              <p className="flex flex-row gap-2 items-center justify-start text-neutral-400 text-sm">
                {offer.offeredBy.name}
              </p>

              <Lucide.Circle className="fill-neutral-400 stroke-neutral-400 size-1" />

              <div className="flex flex-row gap-1 items-center justify-start">
                <Lucide.MapPin className="size-3.5 text-neutral-400" />
                <p className="flex flex-row gap-2 items-center justify-start text-neutral-400 text-sm">
                  {offer.offeredBy.town}
                </p>
              </div>
            </div>
          </header>

          {(offer.category || offer.discountPrice) && (
            <div className="flex flex-row items-center gap-2">
              {offer.category && (
                <Chip size="xs" color="neutral" fill="light">
                  {offer.category}
                </Chip>
              )}
              <DiscountChip offer={offer} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 items-center justify-end">
          <Chip size="xs" color="blue" fill="light">
            {formatter.format(displayPrice)}
          </Chip>

          {offer.discountPrice && (
            <span className="font-sora text-neutral-400 text-xs line-through">
              {formatter.format(offer.originalPrice.price)}
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-neutral-600">{offer.description}</p>

      <div className="h-2" />

      <Wouter.Link href={`/business/${offer.offeredBy.id}`}>
        <div className="bg-primary p-4 rounded-xl flex gap-4 items-center justify-center">
          <span className="text-white">View Business Menu</span>
          <Lucide.MoveRight className="stroke-white size-6" />
        </div>
      </Wouter.Link>
    </section>
  )
}
