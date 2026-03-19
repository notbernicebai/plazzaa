import {
  BadgeCheckIcon,
  CheckIcon,
  CirclePlusIcon,
  MapPinIcon,
  StarIcon,
} from "lucide-react"
import { Link as LinkWouter } from "wouter"

import type { Business } from "@/features/business/types"
import { analytics } from "@/api/analytics"
import { useActiveSpecialOffers } from "@/stores/special-offers"

import * as RemoteData from "@/lib/remote-data"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { ButtonFailure, ButtonLike, ButtonLoading } from "@/components/button"
import { useCompare } from "@/stores/compare"
import { Full } from "@/components/compare/full"

type SmallProps = { business: Business }

export function Card({ business }: SmallProps) {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "decimal",
    minimumFractionDigits: 1,
  })

  const trackCardClick = () => {
    analytics.trackEvent("#BusinessCardClicked", {
      id: business.id,
      name: business.name,
      category: business.category,
      town: business.town,
      city: business.city,
    })
  }

  const remoteSpecialOffers = useActiveSpecialOffers()
  const specialOfferCount = RemoteData.map(remoteSpecialOffers, (offers) => {
    return offers.filter((o) => o.offeredBy.id === business.id).length
  })

  const [status, setStatus] = useSavedBusiness(business.id, {
    onSuccess: (status) => {
      const event = status ? "#BusinessCardSaved" : "#BusinessCardUnsaved"
      analytics.trackEvent(event, {
        id: business.id,
        name: business.name,
        city: business.city,
        town: business.town,
      })
    },
  })

  const compare = useCompare()

  return (
    <article
      className="w-full h-full relative rounded-xl border border-neutral-100"
      onClick={trackCardClick}
    >
      <div className="w-full absolute top-0 left-0 p-2 rounded-xl flex flex-row-reverse justify-between items-center">
        {RemoteData.fold(status, {
          onInitial: () => <></>,
          onPending: () => <ButtonLoading />,
          onFailure: () => <ButtonFailure />,
          onSuccess: (status) => {
            return (
              <ButtonLike active={status} onClick={() => setStatus(!status)} />
            )
          },
        })}

        {RemoteData.fold3Unsafe(specialOfferCount, {
          onNone: () => <></>,
          onSuccess: (count) => {
            if (0 < count)
              return (
                <LinkWouter
                  href={`/business/${business.id}/profile/special-offers`}
                >
                  <div className="py-1 px-1.5 rounded-lg bg-secondary w-min flex flex-row gap-0.5 justify-center items-center">
                    <BadgeCheckIcon className="stroke-secondary fill-primary size-4.5" />
                    <span className="font-sora font-medium font-neutral-700 text-xs whitespace-nowrap">
                      Offers Available
                    </span>
                  </div>
                </LinkWouter>
              )

            return <></>
          },
        })}
      </div>

      <LinkWouter href={`/business/${business.id}/profile/home`}>
        <div className="flex flex-col h-full w-full">
          <div className="rounded-t-xl grow-1 min-h-0 w-full bg-neutral-50">
            <img
              src={business.logo}
              alt={`cover photo of ${business.name}`}
              className="rounded-t-xl h-full w-full object-cover block"
            />
          </div>

          <div className="p-4 pt-2">
            <div className="flex flex-row justify-between items-center">
              <header className="truncate">
                <h2 className="text-sm font-sora font-medium text-neutral-700 truncate max-w-40">
                  {business.name}
                </h2>
              </header>

              {compare.includes(business.id) ? (
                <button
                  className="rounded-full bg-primary h-6 w-6 flex items-center justify-center"
                  onClick={(event) => {
                    event.stopPropagation()
                    event.preventDefault()
                    compare.toggle(business)
                  }}
                >
                  <CheckIcon className="stroke-white size-4" />
                </button>
              ) : compare.full ? (
                <Full>
                  <div className="opacity-40 rounded-full bg-white h-6 w-6 flex items-center justify-center">
                    <CirclePlusIcon className="stroke-primary size-full" />
                  </div>
                </Full>
              ) : (
                <button
                  className="rounded-full bg-white h-6 w-6 flex items-center justify-center"
                  onClick={(event) => {
                    event.stopPropagation()
                    event.preventDefault()
                    compare.toggle(business)
                  }}
                >
                  <CirclePlusIcon className="stroke-primary size-full" />
                </button>
              )}
            </div>

            <div className="h-4" />

            <div className="flex flex-row justify-between items-center gap-1">
              <address className="flex justify-start items-center gap-1 truncate">
                <MapPinIcon className="text-neutral-400 size-4" />
                <span className="text-xs font-sora  text-neutral-400 font-light not-italic truncate">
                  {business.town}, {business.city}
                </span>
              </address>

              <div className="flex gap-1 items-center justify-center">
                <StarIcon className="size-3 stroke-secondary fill-secondary" />
                <span className="text-xs font-semibold font-sora">
                  {formatter.format(business.rating)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </LinkWouter>
    </article>
  )
}
