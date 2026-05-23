import * as Lucide from "lucide-react"
import { Dialog } from "@base-ui/react/dialog"
import * as DayPicker from "@daypicker/react"
import * as React from "react"
import * as Wouter from "wouter"

import * as RemoteData from "@/lib/remote-data"

import { ICONS, PERFECT_FOR } from "@/config"

import { useOffersFromBusiness } from "@/stores/special-offers"
import { useBusinesses } from "@/features/business/stores"
import { useMenu } from "@/stores/menu"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { useCompare } from "@/stores/compare"
// import { isOfferExpired } from "@/utils/offer"

import { Page } from "@/components/page"
import { Loading } from "@/components/_pages/business/loading"
import { NotFound } from "@/components/_pages/business/not-found"
import { Full } from "@/components/compare/full"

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
          return (
            <Profile
              business={business}
              offers={offers}
              menu={menu}
              nearby={nearby}
            />
          )
        },
      })}
    </Page>
  )
}

function Profile({
  business,
  offers,
  menu,
  nearby,
}: {
  business: BusinessT
  offers: readonly OfferT[]
  menu: MenuT
  nearby: readonly BusinessT[]
}) {
  const [saveStatus, setSaveStatus] = useSavedBusiness(business.id)
  const compare = useCompare()

  const [shareStatus, setShareStatus] = React.useState<
    RemoteData.RemoteData<string, null>
  >(RemoteData.initial)

  function share() {
    const url = `${window.location.origin}/business/${business.id}`
    const title = `Check out ${business.name} on Plazzaa!`
    const text =
      `Found this awesome spot on Plazzaa! ` +
      `It's called ${business.name} in ${business.town}, ${business.city}.\n`

    const shareData = { url, title, text }

    // @ts-ignore
    if (
      navigator.canShare &&
      navigator.share &&
      navigator.canShare(shareData)
    ) {
      navigator.share(shareData).catch((error) => {
        if (error.name !== "AbortError") {
          console.error(`[navigator.share]: ${error}`)
        }
      })
      return
    }

    const message = `${title}\n${text}\nCheck it out here: ${url}`
    const unsupported = "Clipboard not supported"
    const fallbackDelay = 2000

    if (!navigator?.clipboard) {
      setShareStatus(RemoteData.failure(unsupported))
      setTimeout(() => setShareStatus(RemoteData.initial), fallbackDelay)
      return
    }

    setShareStatus(RemoteData.pending)

    navigator.clipboard
      .writeText(message)
      .then(() => setShareStatus(RemoteData.success(null)))
      .catch((error) => setShareStatus(RemoteData.failure(String(error))))
      .finally(() => {
        setTimeout(() => setShareStatus(RemoteData.initial), fallbackDelay)
      })
  }

  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]
  const hours = getHours(business, "today")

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
                {formatRating(business)}
              </span>
            </div>
          </div>

          <Lucide.CircleSmall className="size-1.5 stroke-neutral-700 fill-neutral-700" />

          <div className="flex flex-row items-center justify-start gap-1">
            <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" />

            {isOpen(business) && (
              <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                <span className="whitespace-nowrap text-green-700 font-normal text-sm">
                  Open until {formatHours(hours.closes)}
                </span>
              </div>
            )}

            {!isOpen(business) && (
              <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                <span className="whitespace-nowrap text-red-700 font-normal text-sm">
                  Closed now
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="h-2" />

        <div className="flex flex-row items-center justify-start gap-1">
          <Lucide.MapPinned className="shrink-0 size-4 stroke-neutral-800" />

          <div className="flex gap-1 items-center border-b border-neutral-600">
            <span className="text-neutral-700 font-normal text-sm line-clamp-1">
              {business.street.replace(/(,|.)$/, "")}, {business.town},{" "}
              {business.city}
            </span>
          </div>
        </div>
        <div className="h-4" />
      </header>

      <div className="px-6">
        <div className="flex flex-row flex-wrap gap-x-1 gap-y-2">
          <button
            type="button"
            onClick={() => {
              RemoteData.map(saveStatus, (status) => setSaveStatus(!status))
            }}
            className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600"
          >
            {RemoteData.fold(saveStatus, {
              onInitial: () => (
                <Lucide.Heart className="stroke-neutral-800 size-4" />
              ),
              onPending: () => (
                <Lucide.Loader2 className="stroke-neutral-800 size-4 animate-spin" />
              ),
              onFailure: () => (
                <Lucide.Heart className="stroke-neutral-800 size-4" />
              ),
              onSuccess: (isSaved) => (
                <Lucide.Heart
                  className={`size-4 ${isSaved ? "stroke-neutral-800 fill-red-500" : "stroke-neutral-800"}`}
                />
              ),
            })}
            <span className="text-xs text-neutral-800 font-normal">
              {RemoteData.fold(saveStatus, {
                onInitial: () => "Save",
                onPending: () => "Saving",
                onFailure: () => "Error",
                onSuccess: (isSaved) => (isSaved ? "Saved" : "Save"),
              })}
            </span>
          </button>

          {compare.full && !compare.includes(business.id) ? (
            <Full>
              <div className="opacity-25 px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                <Lucide.GitCompareArrows className="stroke-neutral-800 size-4" />
                <span className="text-xs text-neutral-800 font-normal">
                  Compare
                </span>
              </div>
            </Full>
          ) : compare.includes(business.id) ? (
            <button
              type="button"
              onClick={() => compare.toggle(business)}
              className="px-3 py-2 bg-primary rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600"
            >
              <Lucide.Check className="stroke-white size-4" />
              <span className="text-xs text-white font-normal">Compare</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => compare.toggle(business)}
              className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600"
            >
              <Lucide.GitCompareArrows className="stroke-neutral-800 size-4" />
              <span className="text-xs text-neutral-800 font-normal">
                Compare
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={share}
            className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600"
          >
            {RemoteData.fold(shareStatus, {
              onInitial: () => (
                <Lucide.Share2 className="stroke-neutral-800 size-4" />
              ),
              onPending: () => (
                <Lucide.Loader2 className="stroke-neutral-800 size-4 animate-spin" />
              ),
              onFailure: () => (
                <Lucide.X className="stroke-neutral-800 size-4" />
              ),
              onSuccess: () => (
                <Lucide.Check className="stroke-neutral-800 size-4" />
              ),
            })}
            <span className="text-xs text-neutral-800 font-normal">
              {RemoteData.fold(shareStatus, {
                onInitial: () => "Share",
                onPending: () => "Sharing",
                onFailure: () => "Error",
                onSuccess: () => "Copied",
              })}
            </span>
          </button>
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

      <div className="px-4">
        <ReserveCard business={business} />
      </div>

      <div className="h-4" />

      <div className="px-4">
        <Wouter.Link
          href={`/write-review?b=${business.id}`}
          className="gap-6 bg-secondary/40 rounded-md overflow-hidden grid grid-cols-[4fr_6fr] p-4"
        >
          <div className="relative">
            <img
              className="absolute size-full top-0 left-0 object-center object-cover rounded-md -rotate-8 shadow-lg"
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
              <span className="font-semibold underline text-neutral-900">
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
        </Wouter.Link>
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

          {isOpen(business) && (
            <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
              <span className="whitespace-nowrap text-green-700 font-normal text-sm">
                Open until {formatHours(hours.closes)}
              </span>
            </div>
          )}

          {!isOpen(business) && (
            <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
              <span className="whitespace-nowrap text-red-700 font-normal text-sm">
                Closed now
              </span>
            </div>
          )}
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

        <button
          type="button"
          onClick={() => {
            RemoteData.map(saveStatus, (status) => setSaveStatus(!status))
          }}
          className="w-full flex flex-row items-center justify-center gap-1 border border-neutral-800 rounded-s-full rounded-e-full py-2"
        >
          {RemoteData.fold(saveStatus, {
            onInitial: () => (
              <Lucide.Heart className="shrink-0 size-4 stroke-neutral-800" />
            ),
            onPending: () => (
              <Lucide.Loader2 className="shrink-0 size-4 stroke-neutral-800 animate-spin" />
            ),
            onFailure: () => (
              <Lucide.Heart className="shrink-0 size-4 stroke-neutral-800" />
            ),
            onSuccess: (isSaved) => (
              <Lucide.Heart
                className={`shrink-0 size-4 ${isSaved ? "stroke-neutral-800 fill-red-500" : "stroke-neutral-800"}`}
              />
            ),
          })}

          <div className="flex gap-1 items-center">
            <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
              {RemoteData.fold(saveStatus, {
                onInitial: () => "Save",
                onPending: () => "Saving",
                onFailure: () => "Error",
                onSuccess: (isSaved) => (isSaved ? "Saved" : "Save"),
              })}
            </span>
          </div>
        </button>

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
        <div className="grow h-px bg-neutral-200" />
        <Icon className="size-5 stroke-neutral-500 " />
      </header>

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

const selectDateDialogHandle = Dialog.createHandle()
const selectTimeDialogHandle = Dialog.createHandle()

function ReserveCard({ business }: { business: BusinessT }) {
  const [guests, setGuests] = React.useState(2)

  const [date, setDate] = React.useState<Temporal.PlainDate>(() => {
    const now = Temporal.Now.plainDateTimeISO()
    const { closes } = business.hours[now.dayOfWeek - 1]

    const is30MinutesBeforeClosing = Temporal.PlainTime.compare(
      now,
      closes.subtract({ minutes: 30 }),
    )

    if (is30MinutesBeforeClosing === -1) {
      return Temporal.Now.plainDateISO()
    }

    return Temporal.Now.plainDateISO().add(Temporal.Duration.from("P24H"))
  })
  const [time, setTime] = React.useState<Temporal.PlainTime>(() => {
    const now = Temporal.Now.plainDateTimeISO()

    const { opens, closes } = business.hours[now.dayOfWeek - 1]

    const is30MinutesBeforeClosing = Temporal.PlainTime.compare(
      now,
      closes.subtract({ minutes: 30 }),
    )

    if (0 <= is30MinutesBeforeClosing) {
      const tomorrow = now.add(Temporal.Duration.from("P24H"))
      return business.hours[tomorrow.dayOfWeek - 1].opens
    }

    if (isOpen(business)) {
      return Temporal.Now.plainTimeISO().round({
        smallestUnit: "minutes",
        roundingIncrement: 30,
        roundingMode: "ceil",
      })
    }

    return opens
  })

  return (
    <>
      <div className="p-4 rounded-lg border border-neutral-400 shadow-md">
        <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-base">
          Reserve a table
        </h3>

        <div className="h-4" />

        <div className="flex flex-row gap-1">
          <Dialog.Trigger handle={selectDateDialogHandle} className="contents">
            <div className="grow flex items-center gap-1 border border-neutral-400 px-4 py-3 rounded-s-full rounded-e-full">
              <Lucide.Calendar className="size-4 text-neutral-800" />
              <p className="text-xs text-neutral-800 font-semibold">
                {date.toLocaleString(undefined, {
                  day: "numeric",
                  month: "short",
                  weekday: "short",
                })}
              </p>
            </div>
          </Dialog.Trigger>

          <Dialog.Trigger handle={selectTimeDialogHandle} className="contents">
            <div className="flex items-center gap-1 border border-neutral-400 px-4 py-3 rounded-s-full rounded-e-full">
              <Lucide.Clock className="size-4 text-neutral-800" />
              <p className="text-xs text-neutral-800 font-semibold">
                {time
                  .toLocaleString(undefined, {
                    timeStyle: "short",
                    hour12: true,
                  })
                  .toUpperCase()}
              </p>
            </div>
          </Dialog.Trigger>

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

      <SelectDateDialog
        defaultDate={date}
        handleDate={(date) => {
          setDate(date)
          selectDateDialogHandle.close()
        }}
      />

      <SelectTimeDialog
        start={Temporal.PlainTime.from("09:00:00")}
        end={Temporal.PlainTime.from("18:00:00")}
        handleTime={(time) => {
          setTime(time)
          selectTimeDialogHandle.close()
        }}
      />
    </>
  )
}

function SelectDateDialog({
  defaultDate,
  handleDate,
}: {
  defaultDate: Temporal.PlainDate
  handleDate: (date: Temporal.PlainDate) => void
}) {
  const defaultStyles = DayPicker.getDefaultClassNames()

  return (
    <Dialog.Root handle={selectDateDialogHandle}>
      <Dialog.Portal>
        <Dialog.Viewport className="z-50 fixed inset-0 h-dvh">
          <Dialog.Popup className="fixed inset-0 h-dvh bg-white flex flex-col">
            <Dialog.Close className="contents">
              <div className="ml-auto p-6">
                <Lucide.X className="size-5 stroke-neutral-800" />
              </div>
            </Dialog.Close>

            <Dialog.Title className="px-6 text-2xl text-neutral-900 font-black tracking-tight leading-none">
              Pick a date
            </Dialog.Title>

            <div className="h-12" />

            <div className="px-6">
              <DayPicker.DayPicker
                mode="single"
                disabled={{ before: new Date() }}
                onDayClick={(legacyDate) => {
                  if (legacyDate === undefined) return

                  const ms = legacyDate.getTime()
                  const date = Temporal.Instant.fromEpochMilliseconds(ms)
                    .toZonedDateTimeISO(Temporal.Now.timeZoneId())
                    .toPlainDate()

                  handleDate(date)
                }}
                selected={
                  new Date(
                    defaultDate.toZonedDateTime(
                      Temporal.Now.timeZoneId(),
                    ).epochMilliseconds,
                  )
                }
                fixedWeeks={false}
                startMonth={
                  new Date(
                    defaultDate.toZonedDateTime(
                      Temporal.Now.timeZoneId(),
                    ).epochMilliseconds,
                  )
                }
                navLayout={"around"}
                classNames={{
                  caption_label: `${defaultStyles.caption_label} font-semibold tracking-tight text-neutral-800 px-2 text-sm`,
                  months: `${defaultStyles.months} w-full max-w-none!`,
                  month: `${defaultStyles.month} w-full max-w-none!`,
                  month_grid: `${defaultStyles.month_grid} w-full max-w-none! mt-4`,
                  weeks: `${defaultStyles.weeks} w-full max-w-none! flex flex-col`,
                  week: `${defaultStyles.week} w-full max-w-none! grid grid-cols-7`,
                  weekdays: `${defaultStyles.weekdays} w-full max-w-none! grid grid-cols-7`,
                }}
                components={{
                  PreviousMonthButton: (props) => {
                    return (
                      <button {...props}>
                        <Lucide.ChevronLeft className="size-6 stroke-neutral-600 fill-none" />
                      </button>
                    )
                  },
                  NextMonthButton: (props) => {
                    return (
                      <button {...props}>
                        <Lucide.ChevronRight className="size-6 stroke-neutral-600 fill-none" />
                      </button>
                    )
                  },
                  Day: (props) => {
                    return (
                      <td {...props} className="aspect-square text-center"></td>
                    )
                  },
                  DayButton: (props) => {
                    if (props.modifiers.disabled) {
                      return (
                        <button
                          {...props}
                          className="size-4/5 font-normal text-neutral-400  rounded-full text-xs aspect-square ml-auto outline-2 outline-transparent"
                        />
                      )
                    }

                    if (props.modifiers.selected) {
                      return (
                        <button
                          {...props}
                          className="size-4/5 font-medium text-white rounded-full text-xs  ml-auto aspect-square bg-primary outline-2 outline-primary/25"
                        />
                      )
                    }

                    if (props.modifiers.today) {
                      return (
                        <button
                          {...props}
                          className="size-4/5 aspect-square underline font-medium text-neutral-800 rounded-full text-xs  ml-auto  outline-2 outline-transparent"
                        />
                      )
                    }

                    return (
                      <button
                        {...props}
                        className="size-4/5 aspect-square font-medium text-neutral-800 text-xs  ml-auto  outline-2 outline-transparent"
                      />
                    )
                  },
                }}
              />
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function SelectTimeDialog({
  start,
  end,
  handleTime,
}: {
  start: Temporal.PlainTime
  end: Temporal.PlainTime
  handleTime: (time: Temporal.PlainTime) => void
}) {
  const startRounded = start.round({
    smallestUnit: "minutes",
    roundingIncrement: 30,
    roundingMode: "ceil",
  })

  const endRounded = end.round({
    smallestUnit: "minutes",
    roundingIncrement: 30,
    roundingMode: "ceil",
  })

  const duration = startRounded.until(endRounded).total("minutes")

  const times = Array.from({ length: duration / 30 + 1 }).map((_, index) => {
    const increment = Temporal.Duration.from({ minutes: index * 30 })
    return startRounded.add(increment)
  })

  return (
    <Dialog.Root handle={selectTimeDialogHandle}>
      <Dialog.Portal>
        <Dialog.Viewport className="z-50 fixed inset-0 h-dvh">
          <Dialog.Popup className="fixed inset-0 h-dvh bg-white flex flex-col">
            <Dialog.Close className="contents">
              <div className="ml-auto p-6">
                <Lucide.X className="size-5 stroke-neutral-800" />
              </div>
            </Dialog.Close>

            <Dialog.Title className="px-6 text-2xl text-neutral-900 font-black tracking-tight leading-none">
              Pick a time
            </Dialog.Title>

            <div className="h-6" />

            <ScrollArea.Root className="contents">
              <ScrollArea.Viewport className="px-6 grow">
                <ScrollArea.Content className="min-h-full overscroll-contain">
                  <ul className="flex flex-col gap-1">
                    {times.map((time) => {
                      return (
                        <li key={time.toString()}>
                          <button
                            type="button"
                            className="text-left py-2 text-sm text-neutral-800 font-normal"
                            onClick={() => {
                              handleTime(time)
                            }}
                          >
                            {time
                              .toLocaleString("en-NG", {
                                timeStyle: "short",
                                hour12: true,
                              })
                              .toUpperCase()}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </ScrollArea.Content>
              </ScrollArea.Viewport>
            </ScrollArea.Root>

            <div className="h-6" />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
