import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RD from "@/lib/remote-data"

import type { Business } from "@/features/business/types"
import type { SpecialOffer } from "@/types/special-offer"
import { Chip } from "@/components/chip"

import {
  calculateOfferDiscountPercentage,
  getFeaturedOffer,
} from "@/utils/offer"
import { useActiveSpecialOffers } from "@/stores/special-offers"
import { useBusinessesMap } from "@/features/business/stores"

export function FeaturedOffer() {
  const remoteOffers = useActiveSpecialOffers()
  const remoteBusinesses = useBusinessesMap()

  const featuredOffer = RD.bind(remoteOffers, (offers) => {
    return RD.bind(remoteBusinesses, (businesses) => {
      const offer = getFeaturedOffer(offers)
      if (offer === undefined) return RD.of(undefined)

      const business = businesses[offer.offeredBy.id]
      return RD.of({ offer, business })
    })
  })

  return RD.fold3Unsafe(featuredOffer, {
    onNone: (): React.ReactNode => {
      return <FeaturedOfferCardSkeleton />
    },
    onSuccess: (featured): React.ReactNode => {
      if (featured === undefined) return undefined
      const { offer, business } = featured
      return <FeaturedOfferCard offer={offer} business={business} />
    },
  })
}

export function FeaturedOfferCard({
  offer,
  business,
}: {
  offer: SpecialOffer
  business: Business
}) {
  const discountPercentage = calculateOfferDiscountPercentage(offer)

  return (
    <Wouter.Link href="#">
      <article className="relative flex flex-col justify-end rounded-2xl bg-neutral-50 border-1 border-neutral-100 h-40 p-4">
        <img
          className="object-cover rounded-2xl absolute h-full w-full inset-0"
          src={business.logo}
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
          <p className="text-sm text-white font-normal">At {business.name}</p>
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
