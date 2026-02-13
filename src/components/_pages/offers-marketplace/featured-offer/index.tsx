import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RD from "@/lib/remote-data"

import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"

import {
  calculateOfferDiscountPercentage,
  getFeaturedOffer,
} from "@/utils/offer"
import { useOffers } from "@/stores/special-offers"

export function FeaturedOffer() {
  const offers = useOffers()

  const featuredOffer = RD.map(offers, getFeaturedOffer)

  return RD.fold3Unsafe(featuredOffer, {
    onNone: (): React.ReactNode => {
      return <FeaturedOfferCardSkeleton />
    },
    onSuccess: (featuredOffer): React.ReactNode => {
      if (featuredOffer === undefined) return undefined
      return <FeaturedOfferCard offer={featuredOffer} />
    },
  })
}

export function FeaturedOfferCard({ offer }: { offer: SpecialOffer }) {
  const discountPercentage = calculateOfferDiscountPercentage(offer)

  return (
    <Wouter.Link href={`/offers-marketplace/offer/${offer.id}`}>
      <article className="relative flex flex-col justify-end rounded-2xl bg-neutral-50 border-1 border-neutral-100 h-40 p-4">
        <img
          className="object-cover rounded-2xl absolute h-full w-full inset-0"
          src={offer.offeredBy.logo}
        />

        <div className="absolute inset-0 top-0 left-0 h-full w-full rounded-xl bg-linear-to-b from-black/0 from-10% to-black/75" />

        <header className="z-10">
          {discountPercentage !== undefined && (
            <Chip size="xs" color="secondary" fill="dark">
              <Lucide.BadgePercentIcon className="stroke-secondary fill-primary size-4" />
              {discountPercentage}% off
            </Chip>
          )}

          <div className="h-3" />

          <h2 className="text-lg text-white font-semibold leading-none">
            {offer.name}
          </h2>
          <p className="text-sm text-white font-normal">
            At {offer.offeredBy.name}
          </p>
        </header>
      </article>
    </Wouter.Link>
  )
}

export function FeaturedOfferCardSkeleton() {
  return (
    <article className="relative flex flex-col justify-end rounded-2xl bg-neutral-50 border-1 border-neutral-200 h-40 p-4 animate-pulse"></article>
  )
}
