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
              {/* <div className="py-2 px-4 bg-neutral-100"> */}
              {/*   <div className="flex flex-row gap-1 items-center justify-start"> */}
              {/*     <Lucide.ArrowLeft className="fill-white stroke-neutral-700 size-4" /> */}
              {/*     <span className="whitespace-nowrap text-sm text-neutral-700 font-normal leading-none"> */}
              {/*       See more {business.subcategories[0].toLowerCase()} in Lagos */}
              {/*     </span> */}
              {/*   </div> */}
              {/* </div> */}

              <div className="h-6" />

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

                <div className="flex gap-1 items-center flex-wrap">
                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" />

                    <span className="text-neutral-700 text-sm font-normal border-b">
                      {business.street.replace(/(,|.)$/, "")}, {business.town},{" "}
                      {business.city}
                    </span>
                  </div>
                </div>

                <div className="h-4" />

                <div className="flex justify-between items-center flex-wrap">
                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.SquarePen className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-800 font-semibold text-sm">
                        Review
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Share2 className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-800 font-semibold text-sm">
                        Share
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Icons.Compare className="shrink-0 size-4 fill-primary stroke-neutral-800" />
                    {/* <Lucide.Check className="shrink-0 size-4 stroke-neutral-800" /> */}

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-semibold text-sm">
                        Compare
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Heart className="shrink-0 size-5 stroke-neutral-800 fill-red-400" />

                    <div className="flex gap-1 items-center border-b border-neutral-800 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-semibold text-sm">
                        Save
                      </span>
                    </div>
                  </div>
                </div>
              </header>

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

              <div className="h-12" />

              <div className="px-6">
                <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
                  About
                </h3>

                <div className="h-4" />

                <p className="text-sm text-neutral-700 leading-relaxed line-clamp-4">
                  {business.description}
                </p>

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
                      <>
                        {/* <li key={amenity}> */}
                        {/*   <div className="bg-white flex flex-row gap-2 items-center justify-start "> */}
                        {/*     <Icon className="stroke-neutral-700 size-4" /> */}
                        {/*     <span className="text-sm text-neutral-700 font-normal"> */}
                        {/*       {amenity} */}
                        {/*     </span> */}
                        {/*   </div> */}
                        {/* </li> */}

                        <li key={amenity}>
                          <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                            <Icon className="stroke-neutral-800 size-4" />
                            <span className="text-xs text-neutral-800 font-normal">
                              {amenity}
                            </span>
                          </div>
                        </li>
                      </>
                    )
                  })}
                </ul>

                <div className="h-6" />

                <h4 className="tracking-tight leading-tight font-semibold text-neutral-800 text-sm">
                  Get in touch
                </h4>

                <div className="h-4" />

                <div className="flex gap-4 items-center flex-wrap">
                  <div className="flex flex-row items-center justify-start gap-1">
                    <Lucide.Globe className="shrink-0 size-4 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                        Website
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
              </div>

              <div className="h-8" />

              <Menu business={business} menu={menu} />

              <div className="h-8" />

              <Offers offers={offers} />

              <div className="h-8" />

              <Location business={business} />

              <div className="h-12" />
            </section>
          )
        },
      })}
    </Page>
  )
}

function Hours({ business }: { business: BusinessT }) {
  return (
    <a
      href="#hours"
      className="text-base font-semibold flex gap-1 items-center"
    >
      {isOpen(business) && (
        <div className="flex gap-1 items-center">
          <div className="flex gap-0.5 items-center">
            <Lucide.Clock className="shrink-0 size-4 stroke-neutral-700" />
            <p className="text-sm text-green-600 font-semibold">Open</p>
          </div>
        </div>
      )}

      {!isOpen(business) && (
        <div className="flex gap-1 items-center">
          <Lucide.Clock className="shrink-0 size-4 stroke-neutral-700" />
          <p className="text-sm text-red-600 font-semibold">Closed</p>
        </div>
      )}
    </a>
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
                href={`offers-marketplace/offer/${offer.id}`}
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
      className="snap-start w-72 flex flex-col border border-neutral-200 rounded-lg p-2"
    >
      <div className="relative h-64 rounded-md overflow-hidden mb-2">
        <img
          alt={`${offer.name}`}
          src={offer.offeredBy.logo}
          className="size-full object-center object-cover absolute top-0 left-0"
        />
      </div>

      <div className="flex justify-between px-2 mb-2">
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

        <p className="text-sm font-medium text-neutral-600">
          {offer.offeredBy.name}
        </p>
      </header>

      {/* <p className="px-2 mb-4 line-clamp-3 text-xs font-normal text-neutral-600"> */}
      {/*   {offer.description} */}
      {/* </p> */}

      <p className="mb-2 px-2 capitalize text-neutral-700 text-sm font-semibold">
        {formatter.price.format(
          offer.discountPrice?.price ?? offer.originalPrice.price,
        )}
      </p>

      <div className="grow h-4" />

      <div className="w-full bg-secondary py-2 rounded-s-full rounded-e-full flex flex-row items-center justify-center border border-neutral-400 mb-2">
        <span className="text-sm text-neutral-800 font-bold">View Offer</span>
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
        {/**/}
        {/* <div className="mb-3 flex flex-row items-center justify-start gap-2"> */}
        {/*   <Lucide.Clock className="size-5 stroke-green-600" /> */}
        {/**/}
        {/*   <span className="leading-none text-green-600 text-sm font-semibold"> */}
        {/*     Open now */}
        {/*   </span> */}
        {/* </div> */}

        <div className="flex flex-row items-center justify-start gap-2">
          <Lucide.MapPinned className="shrink-0 size-5 stroke-neutral-800" />

          <span className="tracking-tight leading-none text-neutral-800 text-sm font-semibold">
            {business.town}, {business.city}
          </span>
        </div>

        <div className="h-4" />

        <div className="flex flex-row items-center justify-start gap-2">
          <Lucide.Building2 className="shrink-0 size-5 stroke-neutral-800" />

          <span className="tracking-tight leading-none text-neutral-800 text-sm font-semibold">
            {business.street.replace(/,$/, "")}
          </span>
        </div>

        {/* <div className="w-full px-8 py-1 flex items-center justify-center bg-black text-lg font-medium text-white rounded-s-full rounded-e-full border border-black mb-4"> */}
        {/*   <Icons.Uber className="size-10 fill-white" /> */}
        {/* </div> */}
      </div>
    </section>
  )
}
