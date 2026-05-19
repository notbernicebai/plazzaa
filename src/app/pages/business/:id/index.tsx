import * as Lucide from "lucide-react"
import * as React from "react"
import * as Wouter from "wouter"

import * as RemoteData from "@/lib/remote-data"

import { ICONS, PERFECT_FOR } from "@/config"

import { useOffersFromBusiness } from "@/stores/special-offers"
import { useBusinesses } from "@/features/business/stores"
import { useMenu } from "@/stores/menu"
import { isOfferExpired } from "@/utils/offer"

import { Page } from "@/components/page"
import { Loading } from "@/components/_pages/business/loading"
import { NotFound } from "@/components/_pages/business/not-found"

import * as Icons from "@/assets/icons"
import { formatHours, formatRating, getHours, isOpen } from "@/utils/business"
import type { BusinessT } from "@/types/business"
import type { SpecialOffer as OfferT } from "@/types/special-offer"
import { ScrollArea } from "@base-ui/react/scroll-area"
import type { Menu as MenuT } from "@/types/menu"
import { Temporal } from "temporal-polyfill"

export function Index() {
  const { id = "empty-id-paramter" } = Wouter.useParams()

  const businesses = useBusinesses()
  const offers = useOffersFromBusiness(id)
  const menu = useMenu(id)

  const profile = React.useMemo(() => {
    return RemoteData.bind(businesses, (businesses) => {
      return RemoteData.bind(offers, (offers) => {
        return RemoteData.bind(menu, (menu) => {
          const business = businesses.find((item) => item.id === id)

          if (business === undefined) {
            throw new Error(`[business not found]: ${id}`)
          }

          const nearby = businesses.filter((item) => {
            const notSelf = item.id !== business.id
            const inTown = item.town === business.town
            const inCategory =
              item.subcategories[0] === business.subcategories[0]

            return inTown && inCategory && notSelf
          })

          return RemoteData.of({
            business,
            nearby,
            offers: offers, //offers.filter(isOfferExpired),
            menu,
          })
        })
      })
    })
  }, [id, businesses.tag, offers.tag, menu.tag])

  React.useEffect(() => {
    scrollTo({ behavior: "smooth", top: 0 })
  }, [id])

  return (
    <Page>
      {RemoteData.fold3(profile, {
        onNone: () => <Loading />,
        onFailure: () => <NotFound />,
        onSuccess: ({ business, offers, menu, nearby }) => {
          console.log(business)
          const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

          return (
            <section>
              <div className="h-4" />

              <header className="px-6">
                <h1 className="tracking-tight leading-tight text-neutral-800 font-black text-2xl">
                  {business.name}
                </h1>

                <div className="h-2" />

                <div className="flex gap-1 items-center">
                  <div className="flex flex-row items-center justify-start gap-1">
                    <CategoryIcon className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        {business.category}
                      </span>
                    </div>
                  </div>

                  <Lucide.CircleSmall className="size-1.5 stroke-neutral-400 fill-neutral-700" />

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Star className="shrink-0 size-4 stroke-neutral-800 fill-secondary" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        4.9
                      </span>
                    </div>
                  </div>

                  <Lucide.CircleSmall className="size-1.5 stroke-neutral-700 fill-neutral-700" />

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-green-700 font-normal text-sm">
                        Open until 06:00 PM
                      </span>
                    </div>
                  </div>
                </div>

                <div className="h-2" />

                <div className="flex flex-row items-center justify-start gap-1">
                  <Lucide.MapPinned className="shrink-0 size-4 stroke-neutral-800" />

                  <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                    <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                      {business.street.replace(/(,|.)$/, "")}, {business.town},{" "}
                      {business.city}
                    </span>
                  </div>
                </div>
                <div className="h-4" />
              </header>

              <div className="px-6">
                <div className="flex flex-row flex-wrap gap-x-1 gap-y-2">
                  <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                    <Lucide.Heart className="stroke-neutral-800 size-4" />
                    <span className="text-xs text-neutral-800 font-normal">
                      Save
                    </span>
                  </div>

                  <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                    <Lucide.GitCompareArrows className="stroke-neutral-800 size-4" />
                    <span className="text-xs text-neutral-800 font-normal">
                      Compare
                    </span>
                  </div>

                  <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                    <Lucide.Share2 className="stroke-neutral-800 size-4" />
                    <span className="text-xs text-neutral-800 font-normal">
                      Share
                    </span>
                  </div>

                  <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                    <Lucide.SquarePen className="stroke-neutral-800 size-4" />
                    <span className="text-xs text-neutral-800 font-normal">
                      Review
                    </span>
                  </div>
                </div>
              </div>

              <div className="h-4" />

              <div className="relative h-56 bg-neutral-200">
                <img
                  src={business.logo}
                  className="absolute top-0 left-0 size-full object-center object-cover"
                />
              </div>

              <div className="h-4" />

              <div className="p-4 mx-4 rounded-lg border border-neutral-400 shadow-md">
                <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-base">
                  Reserve a table
                </h3>

                <div className="h-4" />

                <div className="flex flex-row gap-1">
                  <div className="grow flex items-center gap-1 border border-neutral-400 px-4 py-3 rounded-s-full rounded-e-full">
                    <Lucide.Calendar className="size-4 text-neutral-800" />
                    <p className="text-xs text-neutral-800 font-semibold">
                      Fri, May 15
                    </p>
                  </div>

                  <div className="flex items-center gap-1 border border-neutral-400 px-4 py-3 rounded-s-full rounded-e-full">
                    <Lucide.Clock className="size-4 text-neutral-800" />
                    <p className="text-xs text-neutral-800 font-semibold">
                      7:30 PM
                    </p>
                  </div>

                  <div className="flex items-center gap-1 border border-neutral-400 px-4 py-3 rounded-s-full rounded-e-full">
                    <Lucide.UsersRound className="size-4 text-neutral-800" />
                    <p className="text-xs text-neutral-800 font-semibold">2</p>
                  </div>
                </div>

                <div className="h-2" />

                <button className="bg-secondary border border-neutral-500 py-2 px-2 rounded-s-full rounded-e-full w-full">
                  <span className="text-sm font-semibold text-neutral-800 tracking-tight leading-tight">
                    Confirm booking
                  </span>
                </button>
              </div>

              <div className="h-4" />

              <div className="px-4">
                <div className="gap-6 bg-secondary/40 rounded-md overflow-hidden grid grid-cols-[4fr_6fr] p-4">
                  <div className="relative">
                    <img
                      className="absolute size-full top-0 left-0 object-center object-cover rounded-md -rotate-8"
                      src={business.logo}
                    />
                  </div>
                  <div className="py-2">
                    <p className="font-black tracking-tight leading-none text-neutral-900 text-xl">
                      Share your experience
                    </p>

                    <div className="h-2" />

                    <p className="text-sm text-neutral-700 font-medium">
                      Write a review about your trip to{" "}
                      <span className="font-semibold underline">
                        {business.name}
                      </span>{" "}
                      and stand a chance to win
                    </p>

                    <div className="h-4" />

                    <div className="w-min px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center outline outline-secondary border border-neutral-600">
                      <Lucide.PenLine className="stroke-neutral-800 size-3.5" />
                      <span className="whitespace-nowrap text-xs text-neutral-900 font-medium">
                        Review
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-12" />

              <div className="px-6">
                <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
                  About
                </h3>

                <div className="h-4" />

                <p className="text-sm text-neutral-700 leading-relaxed line-clamp-8">
                  {business.description}
                </p>

                <div className="h-4" />

                <div className="flex flex-row items-center justify-start gap-1">
                  <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" />

                  <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                    <span className="whitespace-nowrap text-green-700 font-normal text-sm">
                      Open until 06:00 PM
                    </span>
                  </div>
                </div>

                <div className="h-4" />

                {/* <h4 className="tracking-tight leading-tight font-semibold text-neutral-800 text-sm"> */}
                {/*   Contact */}
                {/* </h4> */}
                {/**/}
                {/* <div className="h-4" /> */}
                {/**/}
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Globe className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        Website
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.PhoneCall className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        Phone
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Icons.WhatsApp className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        WhatsApp
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Icons.Facebook className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        Facebook
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Icons.Twitter className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        Twitter
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Icons.Instagram className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        Instagram
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-6" />

                <div className="flex flex-row items-center justify-center gap-1 border border-neutral-800 rounded-s-full rounded-e-full py-2">
                  <Lucide.Heart className="shrink-0 size-4 stroke-neutral-800" />

                  <div className="flex gap-1 items-center">
                    <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                      Save
                    </span>
                  </div>
                </div>

                <div className="h-6" />

                <h4 className="tracking-tight leading-tight font-semibold text-neutral-800 text-sm">
                  Perfect for
                </h4>

                <div className="h-4" />

                <ul className="flex flex-col gap-4">
                  {business.tags.map((tag) => {
                    const _ = PERFECT_FOR[tag]
                    if (_ === undefined) return

                    return (
                      <li key={tag}>
                        <div className="bg-white flex flex-row gap-2 items-center justify-start ">
                          <Lucide.Check className="stroke-neutral-800 size-4" />
                          <span className="text-sm text-neutral-800 font-normal">
                            {_}
                          </span>
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <div className="h-6" />

                <h4 className="tracking-tight leading-tight font-semibold text-neutral-800 text-sm">
                  Features
                </h4>

                <div className="h-4" />

                <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
                  {business.amenities.map((amenity) => {
                    const Icon = ICONS[amenity] ?? ICONS["default"]
                    return (
                      <li key={amenity}>
                        <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                          <Icon className="stroke-neutral-800 size-4" />
                          <span className="text-xs text-neutral-800 font-normal">
                            {amenity}
                          </span>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="h-12" />

              <Menu business={business} menu={menu} />

              <div className="h-8" />

              <Offers offers={offers} />

              <div className="h-8" />

              <Location business={business} />

              <div className="h-8" />

              <Nearby business={business} nearby={nearby} />

              <div className="h-12" />
            </section>
          )
        },
      })}
    </Page>
  )
}

function Offers({ offers }: { offers: readonly OfferT[] }) {
  if (offers.length === 0) return

  return (
    <section className="px-6">
      <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
        Offers
      </h3>

      <div className="h-4" />

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
          <ScrollArea.Content className="flex flex-row gap-2">
            {offers.map((offer) => (
              <Wouter.Link
                key={offer.id}
                href={`/offers-marketplace/offer/${offer.id}`}
              >
                <OfferCard2 offer={offer} />
              </Wouter.Link>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  )
}

function OfferCard2({ offer }: { offer: OfferT }) {
  const formatter = {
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

  const Icon = ICONS[offer.offeredBy.category] ?? ICONS["default"]

  return (
    <article
      key={offer.id}
      className="snap-start h-104 w-72 flex flex-col rounded-lg"
    >
      <div className="relative h-48 rounded-t-md overflow-hidden">
        <img
          alt={`${offer.name}`}
          src={offer.offeredBy.logo}
          className="size-full object-center object-cover absolute top-0 left-0"
        />
      </div>

      <div className="grow flex flex-col p-2 border border-t-0 border-neutral-200 rounded-b-lg">
        <div className="h-1" />
        <div className="flex justify-between px-2 mb-2 ">
          <div className="flex gap-0.5 items-center">
            <Icon className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700">
              {offer.offeredBy.category}
            </p>
          </div>

          <div className="flex gap-0.5 items-center">
            <Lucide.Calendar className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700">
              {offer.startDate && formatter.date.format(offer.startDate)}
              {offer.endDate && <span> &mdash; </span>}
              {offer.endDate && formatter.date.format(offer.endDate)}
            </p>
          </div>
        </div>

        <header className="flex flex-col px-2 mt-1 mb-2">
          <h3 className="text-base text-neutral-800 font-bold line-clamp-1 leading-none">
            {offer.name}
          </h3>

          <div className="h-2" />

          <p className="text-sm font-normal text-neutral-700 line-clamp-4">
            {offer.description}
          </p>
        </header>

        {/* <p className="px-2 mb-4 line-clamp-3 text-xs font-normal text-neutral-600"> */}
        {/*   {offer.description} */}
        {/* </p> */}

        <div className="grow h-2" />
        <div className="h-px bg-neutral-200" />
        <div className="h-2" />

        <div className="p-2 items-center grid grid-cols-2">
          <p className="">
            <span className="text-neutral-800 text-sm font-medium">
              {formatter.price.format(
                offer.discountPrice?.price ?? offer.originalPrice.price,
              )}
            </span>
          </p>

          <div className="w-full bg-white py-2 rounded-s-full rounded-e-full flex flex-row items-center justify-center border border-neutral-800">
            <span className="text-xs text-neutral-800 font-semibold">
              View Offer
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

function Menu({ menu, business }: { menu: MenuT; business: BusinessT }) {
  const Icon = ICONS[business.category] ?? ICONS["default"]

  if (menu.length === 0) return

  return (
    <section className="px-6">
      <header className="flex flex-row gap-4 items-center justify-start">
        <h2 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
          Menu
        </h2>
        {/* <div className="grow h-px bg-neutral-200" /> */}
        {/* <Icon className="size-5 stroke-neutral-500 " /> */}
      </header>

      <div className="h-4" />
      <div className="h-px bg-neutral-200" />
      <div className="h-4" />

      <ul className="grid grid-cols-1 ">
        {menu.map((item) => {
          const formatter = new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: item.priceSpecification.priceCurrency,
            currencyDisplay: "narrowSymbol",
            roundingMode: "ceil",
            roundingIncrement: 1000,
            maximumFractionDigits: 0,
          })

          return (
            <li
              key={item.id}
              className="rounded-lg flex flex-row gap-2 px-2 py-4 justify-between odd:bg-neutral-50 "
            >
              <p className="grow text-sm text-neutral-800 font-medium">
                {item.name.replace(/(\[Discount\]|\(Discount\))/, "")}
              </p>

              <p className="text-neutral-800 text-sm font-semibold">
                {formatter.format(item.priceSpecification.price)}
              </p>
            </li>
          )
        })}
      </ul>

      <div className="h-4" />
      <div className="h-px bg-neutral-200" />

      {/* <div className="px-2 flex flex-row gap-4 items-center justify-start"> */}
      {/*   <div className="grow h-px bg-neutral-200" /> */}
      {/*   <a href="#contact" className="flex flex-row gap-1 items-center"> */}
      {/*     <Lucide.Phone className="size-4 stroke-neutral-600 fill-white" /> */}
      {/*     <span className="text-neutral-600 text-sm font-semibold"> */}
      {/*       Get in touch */}
      {/*     </span> */}
      {/*   </a> */}
      {/*   <div className="grow h-px bg-neutral-200" /> */}
      {/* </div> */}
    </section>
  )
}

function Location({ business }: { business: BusinessT }) {
  const apiKey: string = "AIzaSyBrz6B9dpe6eDvFL1u60FTogOeqOknozYU"
  const encodedName: string = encodeURIComponent(business.name)
  const address = `${encodedName}, ${business.street}, ${business.town} ${business.city}`
  const encodedAddress: string = encodeURIComponent(address)
  const mapsUrl: string = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}`

  return (
    <section className="px-6">
      <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
        Location
      </h3>

      <div className="h-4" />

      <div className="">
        <iframe
          src={`${mapsUrl}`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="border border-neutral-200 mx-auto h-64 w-full rounded-md mb-4"
        />
        <div className="flex flex-row items-center justify-start gap-2">
          <Lucide.MapPinned className="shrink-0 size-5 stroke-neutral-800" />

          <span className="underline underline-offset-6 whitespace-nowrap text-neutral-700 font-normal text-sm">
            {business.town}, {business.city}
          </span>
        </div>

        <div className="h-4" />

        <div className="flex flex-row items-start justify-start gap-2">
          <Lucide.Building2 className="shrink-0 size-5 stroke-neutral-800" />

          <span className="underline underline-offset-6 text-neutral-700 font-normal text-sm">
            {business.street.replace(/,$/, "")}
          </span>
        </div>

        <div className="h-6" />

        <div className="w-full px-8 py-0 flex items-center justify-center bg-black text-lg font-medium text-white rounded-s-full rounded-e-full border border-black mb-4">
          <Icons.Uber className="size-10 fill-white" />
        </div>
      </div>
    </section>
  )
}

function Hours({ business }: { business: BusinessT }) {
  const format = (time: Temporal.PlainTime): string => {
    const formattedHours = `${(time.hour % 12).toString().padStart(2, "0")}`
    const formattedMinutes = `${time.minute.toString().padStart(2, "0")}`
    return `${formattedHours}:${formattedMinutes} ${time.hour < 12 ? "AM" : "PM"}`
  }

  const now = Temporal.Now.plainDateTimeISO()

  const weekday = now.toLocaleString("en-NG", {
    weekday: "long",
  })

  const { opens, closes } = getHours(business, "today")

  return (
    <section className="px-4" id="hours">
      <div className="border border-neutral-200 rounded-xl p-6">
        <div className="mb-4 flex flex-row gap-4 items-center justify-start">
          <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
            Hours
          </h3>
          <div className="grow h-px bg-neutral-200" />
          <Lucide.Clock className="size-5 stroke-neutral-500 " />
        </div>

        {isOpen(business) && (
          <div className="flex gap-1 items-center">
            <span className="text-sm text-green-600 font-semibold">Open</span>
            <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
            <span className="text-neutral-700 font-semibold">
              until {format(closes)}
            </span>
          </div>
        )}

        {!isOpen(business) && (
          <div className="flex gap-1 items-center">
            <span className="text-sm text-red-600 font-semibold">Closed</span>
            <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
            <span className="text-sm text-neutral-800 font-semibold">
              Opens at {format(opens)}
            </span>
          </div>
        )}

        <div className="h-4" />

        <ul className="flex flex-col gap-6">
          {business.hours.map((item) => {
            return (
              <li
                key={item.day}
                className={`flex flex-row justify-between items-center`}
              >
                <span
                  className={`capitalize text-sm font-semibold ${weekday.toUpperCase() === item.day ? "text-neutral-800 underline" : "text-neutral-500"}`}
                >
                  {item.day.toLowerCase()}
                </span>
                <span
                  className={`text-sm font-normal ${weekday.toUpperCase() === item.day ? "text-neutral-800" : "text-neutral-500"}`}
                >
                  {format(item.opens)} &mdash; {format(item.closes)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Nearby({
  business,
  nearby,
}: {
  business: BusinessT
  nearby: readonly BusinessT[]
}) {
  if (nearby.length === 0) return

  return (
    <section className="p-4 " id="nearby">
      <div className="px-2 mb-4 flex flex-row gap-2 items-center justify-start">
        <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
          Other {business.subcategories[0].toLowerCase()} nearby
        </h3>
      </div>

      <ScrollArea.Root className="px-2">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory rounded-xl overflow-hidden">
          <ScrollArea.Content className="flex flex-row gap-2">
            {nearby.map((business) => {
              return (
                <Wouter.Link
                  key={business.id}
                  href={`/business/${business.id}`}
                >
                  <article className="snap-start w-64 rounded-xl">
                    <div className="relative h-40 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden mb-2">
                      <img
                        alt={`${business.name}`}
                        src={business.logo}
                        className="size-full object-center object-cover absolute top-0 left-0"
                      />
                    </div>

                    <header className="px-1">
                      <h3 className="text-base text-neutral-800 font-bold mb-1 tracking-tight">
                        {business.name}
                      </h3>

                      <p className="line-clamp-2 text-neutral-500 text-sm font-normal">
                        {business.street}
                      </p>
                    </header>
                  </article>
                </Wouter.Link>
              )
            })}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  )
}
