import * as Lucide from "lucide-react"
import { Link as LinkWouter } from "wouter"

import type { Business } from "@/features/business/types"
import { analytics } from "@/api/analytics"
import { useActiveSpecialOffers } from "@/stores/special-offers"
import * as RemoteData from "@/lib/remote-data"
import { useCompare } from "@/stores/compare"
import { Chip } from "@/components/chip"
import { Badge } from "@/components/badge"

type BusinessCardProps = {
  business: Business
  variant?: "compact" | "default" | "featured"
}

export function Card({ business, variant = "default" }: BusinessCardProps) {
  const compare = useCompare()
  const remoteSpecialOffers = useActiveSpecialOffers()

  const included = compare.includes(business.id)
  const offersCount = RemoteData.map(remoteSpecialOffers, (offers) => {
    return offers.filter((o) => o.offeredBy.id === business.id).length
  })

  const formatter = new Intl.NumberFormat("en-NG", {
    style: "decimal",
    minimumFractionDigits: 1,
  })

  const trackClick = (element: string) => {
    analytics.trackEvent("#BusinessCardAction", {
      id: business.id,
      name: business.name,
      element,
      variant,
    })
  }

  return (
    <article
      className={`group relative bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl hover:shadow-neutral-200/50 ${
        included ? "border-primary ring-1 ring-primary" : "border-neutral-100"
      }`}
    >
      {/* Top Image/Logo Section */}
      <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-neutral-50">
        <img
          src={business.logo}
          alt={business.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {RemoteData.fold3Unsafe(offersCount, {
            onNone: () => null,
            onSuccess: (count) =>
              count > 0 ? (
                <Badge color="yellow" size="xs">
                  <Lucide.Tag className="size-3 mr-1" />
                  {count} {count === 1 ? "Offer" : "Offers"}
                </Badge>
              ) : null,
          })}
        </div>

        {/* Compare Toggle Button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            compare.toggle(business)
            trackClick("compare_toggle")
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
            included
              ? "bg-primary text-white shadow-lg scale-110"
              : "bg-white/80 text-neutral-600 hover:bg-white hover:scale-110 shadow-sm"
          }`}
        >
          {included ? (
            <Lucide.Check className="size-4" />
          ) : (
            <Lucide.Plus className="size-4" />
          )}
        </button>

        {/* Bottom Overlaid Info */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="flex items-center bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-md shadow-sm">
                <Lucide.Star className="size-3 fill-yellow-400 stroke-yellow-400 mr-1" />
                <span className="text-xs font-bold text-neutral-700">
                  {formatter.format(business.rating)}
                </span>
              </div>
              <Chip color="neutral" fill="dark" size="xxs">
                {business.category}
              </Chip>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col gap-3">
        <header>
          <LinkWouter
            href={`/business/${business.id}/profile/home`}
            onClick={() => trackClick("name_link")}
            className="group/link block"
          >
            <h3 className="text-lg font-bold text-neutral-800 line-clamp-1 group-hover/link:text-primary transition-colors">
              {business.name}
            </h3>
          </LinkWouter>
          <div className="flex items-center text-neutral-400 mt-1">
            <Lucide.MapPin className="size-3.5 mr-1 shrink-0" />
            <span className="text-xs truncate">
              {business.town}, {business.city}
            </span>
          </div>
        </header>

        <p className="text-sm text-neutral-500 line-clamp-2 min-h-[2.5rem]">
          {business.description}
        </p>

        {/* Amenities Row */}
        {business.amenities.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 py-1">
            {business.amenities.slice(0, 3).map((amenity) => (
              <li key={amenity}>
                <div className="text-xs font-medium px-2 py-0.5 bg-neutral-50 border border-neutral-100 rounded-full text-neutral-500 flex items-center">
                  {amenity}
                </div>
              </li>
            ))}
            {business.amenities.length > 3 && (
              <span className="text-xs font-bold text-neutral-300">
                +{business.amenities.length - 3}
              </span>
            )}
          </ul>
        )}

        <div className="pt-2 mt-auto flex items-center justify-between gap-3">
          <LinkWouter
            href={`/business/${business.id}/profile/home`}
            onClick={() => trackClick("cta_button")}
            className="flex items-center justify-center px-4 py-2 rounded-xl bg-primary/5 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-all group/cta"
          >
            View Profile
          </LinkWouter>
        </div>
      </div>
    </article>
  )
}
