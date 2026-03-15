import * as Lucide from "lucide-react"
import * as RemoteData from "@/lib/remote-data"

import { Dialog, ScrollArea } from "@base-ui/react"

import type { Business } from "@/features/business/types"
import { useMenu } from "@/features/menu/stores"
import { Chip } from "@/components/chip"

import GoogleMapsIcon from "@/assets/icons/google-maps.svg?react"
import { useOffersFromBusiness } from "@/stores/special-offers"
import { useCompare } from "@/stores/compare"
import { LimitReached } from "../limit-reached"

export const handle = Dialog.createHandle<Business>()

export function Preview() {
  const compare = useCompare()

  return (
    <Dialog.Root modal={true} handle={handle}>
      {({ payload: business }) => {
        if (business === undefined) {
          return null
        }

        return (
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 bg-black/50 backdrop-blur-xs" />
            <Dialog.Viewport className="fixed inset-0 z-1">
              <ScrollArea.Root className="fixed inset-0">
                <ScrollArea.Viewport data-find className="h-svh w-full">
                  <ScrollArea.Content className="flex flex-col items-center justify-center">
                    <Dialog.Popup className="relative bg-white w-full rounded-t-4xl min-h-[calc(100svh-200px)] mt-50">
                      <div className="fixed bottom-6 right-6">
                        {compare.includes(business.id) ? (
                          <Dialog.Close
                            onClick={() => compare.toggle(business)}
                          >
                            <Chip size="sm" color="red" fill="light">
                              Remove
                            </Chip>
                          </Dialog.Close>
                        ) : compare.full ? (
                          <div className="rounded-lg bg-white">
                            <LimitReached
                              handleReset={() => {
                                compare.clear()
                                compare.toggle(business)
                                handle.close()
                              }}
                            >
                              <Chip
                                size="sm"
                                color="neutral"
                                fill="light"
                                disabled
                              >
                                Compare
                              </Chip>
                            </LimitReached>
                          </div>
                        ) : (
                          <Dialog.Close
                            onClick={() => compare.toggle(business)}
                          >
                            <Chip size="sm" color="primary" fill="dark">
                              Compare
                            </Chip>
                          </Dialog.Close>
                        )}
                      </div>

                      <div className="p-6 max-w-screen">
                        <div className="h-64 bg-neutral-50 relative border border-neutral-200 overflow-hidden rounded-3xl">
                          <img
                            src={business.logo}
                            alt={business.name}
                            className="absolute object-center object-cover size-full"
                          />

                          <div className="absolute inset-0 top-0 left-0 h-full w-full rounded-xl bg-linear-to-b from-black/0 from-50% to-black" />

                          <div className="absolute bottom-0 left-0 w-full p-4">
                            <h3 className="text-white text-2xl font-semibold leading-none w-3/4">
                              {business.name}
                            </h3>
                          </div>
                        </div>

                        <div className="h-4" />

                        <div className="flex justify-between items-center">
                          <Chip color="blue" fill="light" size="xs">
                            {business.category}
                          </Chip>

                          <div className="flex gap-0.5">
                            {Array(Math.round(business.rating))
                              .fill(0)
                              .map((_, i) => {
                                return (
                                  <Lucide.Star
                                    key={`star-${i}`}
                                    className="size-4 stroke-secondary fill-secondary"
                                  />
                                )
                              })}

                            {Array(5 - Math.round(business.rating))
                              .fill(0)
                              .map((_, i) => {
                                return (
                                  <Lucide.Star
                                    key={`star-${i}`}
                                    className="size-4 stroke-neutral-300 fill-white"
                                  />
                                )
                              })}
                          </div>
                        </div>

                        <div className="h-8" />

                        <OpenGoogleMaps business={business} />

                        <div className="h-8" />

                        <p className="text-sm text-neutral-500 line-clamp-8">
                          {business.description}
                        </p>

                        <div className="h-8" />

                        <Menu business={business} />

                        <div className="h-8" />

                        <Offers business={business} />

                        <div className="h-12" />
                      </div>
                    </Dialog.Popup>
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
              </ScrollArea.Root>
            </Dialog.Viewport>
          </Dialog.Portal>
        )
      }}
    </Dialog.Root>
  )
}

function OpenGoogleMaps({ business }: { business: Business }) {
  /**
   * @link https://developers.google.com/maps/documentation/urls/get-started#directions-action
   * */
  const name: string = encodeURIComponent(business.name)
  const address: string = encodeURIComponent(business.street)
  const mapsUrl: string = `https://www.google.com/maps/dir/?api=1&destination=${name},${address}`

  return (
    <a
      href={`${mapsUrl}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open google maps and show directions to ${name}`}
    >
      <div className="flex flex-row gap-2 items-center">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3">
          <GoogleMapsIcon className="fill-primary/75 size-6" />
        </div>
        <div className="flex flex-col gap-0 grow truncate">
          <span className="font-sora text-base font-medium text-neutral-600">
            Address
          </span>
          <span className="font-sora text-neutral-400 text-sm truncate">
            {business.street}, {business.town}
          </span>
        </div>
      </div>
    </a>
  )
}

function Menu({ business }: { business: Business }) {
  const menu = useMenu(business.id)

  return (
    <div className="flex flex-col gap-2">
      <p className="text-base font-medium text-neutral-600">Menu</p>
      <ul className="grid grid-cols-1 gap-2">
        {RemoteData.fold3Unsafe(menu, {
          onNone: () => {
            return (
              <>
                {Array(3)
                  .fill(0)
                  .map((_, i) => {
                    return (
                      <div
                        key={`empty-${i}`}
                        className="h-28 animate-pulse border border-neutral-200 bg-neutral-50/50 rounded-xl"
                      ></div>
                    )
                  })}
              </>
            )
          },
          onSuccess: (menu) => {
            if (menu.length === 0) {
              return (
                <div className="flex justify-center items-center flex-col gap-2 pt-4">
                  <div className="flex justify-center items-center">
                    <img
                      src="/graphics/hnefyagp.png"
                      alt="nothing on the menu"
                      className="h-44 object-cover rounded-2xl"
                    />
                  </div>
                </div>
              )
            }

            return (
              <>
                {menu.slice(0, 6).map((item) => {
                  const formatter = new Intl.NumberFormat("en-NG", {
                    style: "currency",
                    currency: item.priceSpecification.priceCurrency,
                    currencyDisplay: "narrowSymbol",
                    roundingMode: "ceil",
                    roundingIncrement: 1000,
                    maximumFractionDigits: 0,
                  })
                  return (
                    <li key={item.id} className="">
                      <div className="flex flex-col gap-2 border border-neutral-200 p-4 rounded-xl">
                        <p className="grow text-sm text-neutral-600 font-medium">
                          {item.name}
                        </p>
                        {40 < (item.description?.length ?? 0) && (
                          <p className="grow text-sm text-neutral-400">
                            {item.description}
                          </p>
                        )}
                        <Chip size="xs" color="blue" fill="light">
                          {formatter.format(item.priceSpecification.price)}
                        </Chip>
                      </div>
                    </li>
                  )
                })}
              </>
            )
          },
        })}
      </ul>
    </div>
  )
}

function Offers({ business }: { business: Business }) {
  const offers = useOffersFromBusiness(business.id)

  const dateFormatter = new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "2-digit",
  })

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
    <div className="flex flex-col gap-2">
      <p className="text-base font-medium text-neutral-600">Offers</p>
      <ul className="grid grid-cols-1 gap-2">
        {RemoteData.fold3Unsafe(offers, {
          onNone: () => {
            return (
              <>
                {Array(3)
                  .fill(0)
                  .map((_, i) => {
                    return (
                      <div
                        key={`empty-${i}`}
                        className="h-28 animate-pulse border border-neutral-200 bg-neutral-50 rounded-xl"
                      ></div>
                    )
                  })}
              </>
            )
          },
          onSuccess: (offers) => {
            if (offers.length === 0) {
              return (
                <div className="flex justify-center items-center flex-col gap-2 pt-4">
                  <div className="flex justify-center items-center">
                    <img
                      src="/graphics/rsbckttu.png"
                      alt="no items on offer"
                      className="h-44 object-cover rounded-2xl"
                    />
                  </div>
                </div>
              )
            }
            return (
              <>
                {offers.slice(0, 6).map((offer) => {
                  const displayPrice = Math.min(
                    offer.discountPrice?.price ?? offer.originalPrice.price,
                  )

                  const formatter = new Intl.NumberFormat("en-NG", {
                    style: "currency",
                    currency: offer.originalPrice.priceCurrency,
                    currencyDisplay: "narrowSymbol",
                    roundingMode: "ceil",
                    roundingIncrement: 1000,
                    maximumFractionDigits: 0,
                  })

                  return (
                    <li key={offer.id} className="">
                      <div className="border border-neutral-200 rounded-xl">
                        <div className="flex justify-between bg-neutral-50 border-b border-neutral-200 rounded-t-xl py-1 px-4">
                          <div className="flex flex-row gap-1">
                            {offer.recurrentDaysOfWeek.map((day) => {
                              return (
                                <Chip
                                  key={day}
                                  size="xxs"
                                  fill="light"
                                  color="neutral"
                                >
                                  {mapping[day]}
                                </Chip>
                              )
                            })}
                          </div>

                          <div className="flex flex-row gap-1 justify-start items-center">
                            <Lucide.CalendarIcon className="text-neutral-400 size-3.5" />
                            <span className="font-sora font-medium text-xs text-neutral-400">
                              {offer.startDate &&
                                dateFormatter.format(offer.startDate)}
                              {offer.endDate && <span> &mdash; </span>}
                              {offer.endDate &&
                                dateFormatter.format(offer.endDate)}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 flex flex-col gap-2">
                          <p className="grow text-sm text-neutral-600 font-medium">
                            {offer.name}
                          </p>
                          <p className="grow text-sm text-neutral-400">
                            {offer.description}
                          </p>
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
                    </li>
                  )
                })}
              </>
            )
          },
        })}
      </ul>
    </div>
  )
}
