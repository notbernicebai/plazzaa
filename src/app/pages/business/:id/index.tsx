import * as Lucide from "lucide-react"
import * as React from "react"
import * as Wouter from "wouter"
import { ScrollArea } from "@base-ui/react/scroll-area"

import * as Rd from "@/lib/remote-data"

import type { Business as BusinessT } from "@/types/business"
import type { SpecialOffer as OfferT } from "@/types/special-offer"
import type { Menu as MenuT } from "@/types/menu"

import { useBusinesses } from "@/features/business/stores"

import * as Icons from "@/assets/icons"

import { Loading } from "@/components/_pages/business/loading"
import { NotFound } from "@/components/_pages/business/not-found"
import { Page } from "@/components/_pages/business/page"
import { Pill } from "@/components/_pages/business/pill"

import { ICONS, PERFECT_FOR, WEEKDAYS } from "@/config"

import { useOffersFromBusiness } from "@/stores/special-offers"
import { useMenu } from "@/stores/menu"
import { useCompare } from "@/stores/compare"
import { Book } from "@/components/_pages/business/book"
import { Full } from "@/components/compare/full"
import { Temporal } from "temporal-polyfill"
import {
  isOfferComingSoon,
  isOfferExpired,
  isOfferRecentlyCreated,
  isOfferToday,
} from "@/utils/offer"

export function Index() {
  const { id = "empty-id-paramter" } = Wouter.useParams()

  const businesses = useBusinesses()
  const offers = useOffersFromBusiness(id)
  const menu = useMenu(id)

  const profile = React.useMemo(() => {
    return Rd.bind(businesses, (businesses) => {
      return Rd.bind(offers, (offers) => {
        return Rd.bind(menu, (menu) => {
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

          return Rd.of({
            business,
            nearby,
            offers: offers.filter(isOfferExpired),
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
      {Rd.fold3(profile, {
        onNone: () => <Loading />,
        onFailure: () => <NotFound />,
        onSuccess: ({ business, offers, menu, nearby }) => (
          <Profile
            business={business}
            nearby={nearby}
            offers={offers}
            menu={menu}
          />
        ),
      })}
    </Page>
  )
}

function Profile({
  business,
  nearby,
  offers,
  menu,
}: {
  business: BusinessT
  nearby: readonly BusinessT[]
  offers: readonly OfferT[]
  menu: MenuT
}) {
  const Icon = ICONS[business.category] ?? ICONS["default"]
  const compare = useCompare()

  const [shareStatus, setShareStatus] = React.useState<
    Rd.RemoteData<string, null>
  >(Rd.initial)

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
      setShareStatus(Rd.failure(unsupported))
      setTimeout(() => setShareStatus(Rd.initial), fallbackDelay)
      return
    }

    setShareStatus(Rd.pending)

    navigator.clipboard
      .writeText(message)
      .then(() => setShareStatus(Rd.success(null)))
      .catch((error) => setShareStatus(Rd.failure(String(error))))
      .finally(() => {
        setTimeout(() => setShareStatus(Rd.initial), fallbackDelay)
      })
  }

  const formatter = new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })

  const isComparing = compare.includes(business.id)

  return (
    <section className="flex flex-col gap-0">
      <div className="h-[calc(100svh-72px)] flex flex-col">
        <div className="px-4 grow ">
          <div className="h-full bg-neutral-50 relative overflow-hidden rounded-2xl border-neutral-200 border">
            <img
              src={business.logo}
              className="absolute top-0 left-0 object-center object-cover size-full"
            />

            <div className="absolute top-2 right-2 flex flex-row gap-1.5 items-center justify-center">
              <button
                type="button"
                onClick={share}
                className="size-9 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700"
              >
                {Rd.fold(shareStatus, {
                  onInitial: () => (
                    <Lucide.Share2 className="stroke-neutral-700 size-5 fill-white" />
                  ),
                  onPending: () => (
                    <Lucide.Loader2 className="stroke-neutral-700 size-5 animate-spin" />
                  ),
                  onFailure: () => (
                    <Lucide.X className="stroke-red-500 size-5" />
                  ),
                  onSuccess: () => (
                    <Lucide.Check className="stroke-green-600 size-5" />
                  ),
                })}
              </button>

              <button className="size-9 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                <Lucide.Heart className="stroke-neutral-700 size-5 fill-red-500" />
              </button>
            </div>

            <div className="absolute top-2 left-2 flex flex-row gap-1.5 items-center justify-center">
              <a
                href="#gallery"
                className="bg-white py-2 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700"
              >
                <Lucide.Image className="stroke-neutral-700 size-4.5 fill-white stroke-2" />
                <span className="text-sm text-neutral-700 font-bold">2</span>
              </a>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 flex flex-row justify-between items-center">
          <ul className="flex flex-row gap-x-2 flex-wrap gap-y-1">
            <Pill>
              <Icon className="size-3 stroke-neutral-700" />
              {business.category}
            </Pill>
            <a href="#location">
              <Pill>
                <Lucide.MapPinned className="size-3 stroke-neutral-700" />
                {business.town}
              </Pill>
            </a>
          </ul>

          <ul className="flex flex-row gap-2 items-center">
            {compare.full && !isComparing ? (
              <Full>
                <button
                  type="button"
                  onClick={() => {}}
                  className="opacity-25 flex flex-row gap-1 items-center bg-white py-1 px-2 rounded-s-full rounded-e-full border border-neutral-200"
                >
                  <Icons.Compare className="stroke-2 size-4.5 stroke-neutral-500 fill-white" />
                  <span className="text-neutral-500 text-sm font-medium leading-none ">
                    Compare
                  </span>
                </button>
              </Full>
            ) : (
              <>
                {isComparing ? (
                  <button
                    type="button"
                    onClick={() => compare.toggle(business)}
                    className="flex flex-row gap-1 items-center bg-primary py-1 px-2 rounded-s-full rounded-e-full border border-primary"
                  >
                    <Lucide.Check className="stroke-2 size-4.5 stroke-white" />
                    <span className="text-white text-sm font-medium leading-none ">
                      Compare
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => compare.toggle(business)}
                    className="flex flex-row gap-1 items-center bg-white py-1 px-2 rounded-s-full rounded-e-full border border-neutral-200"
                  >
                    <Icons.Compare className="stroke-2 size-4.5 stroke-neutral-500 fill-white" />
                    <span className="text-neutral-500 text-sm font-medium leading-none ">
                      Compare
                    </span>
                  </button>
                )}
              </>
            )}
          </ul>
        </div>

        <div className="mb-2 px-6 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <header className="flex flex-col gap-2">
              <h2 className="text-2xl text-neutral-800 font-bold leading-none">
                {business.name}
              </h2>

              <div className="flex flex-row justify-between items-center">
                <Hours business={business} minimized />

                <ul className="flex flex-row gap-0.5">
                  <li>
                    <Lucide.Star className="size-4 stroke-neutral-800 fill-neutral-800" />
                  </li>
                  <li>
                    <Lucide.Star className="size-4 stroke-neutral-800 fill-neutral-800" />
                  </li>
                  <li>
                    <Lucide.Star className="size-4 stroke-neutral-800 fill-neutral-800" />
                  </li>
                  <li>
                    <Lucide.Star className="size-4 stroke-neutral-800 fill-white" />
                  </li>
                  <li>
                    <Lucide.Star className="size-4 stroke-neutral-800 fill-white" />
                  </li>
                </ul>
              </div>

              <p className="line-clamp-4 text-neutral-500 text-sm font-normal leading-[1.75]">
                {business.description}
              </p>
            </header>
          </div>

          {0 < offers.length && 0 < menu.length && (
            <div className="flex flex-row gap-1">
              {0 < offers.length && (
                <a
                  href="#offers"
                  className="border border-neutral-400 bg-secondary w-min  rounded-s-full rounded-e-full  px-4 py-2 flex flex-row gap-1 items-center justify-center"
                >
                  <Lucide.Tag className="stroke-neutral-700 size-4" />
                  <span className="whitespace-nowrap text-neutral-700 text-sm font-semibold  text-center">
                    Offers
                  </span>
                  <span className="relative animate-bounce">
                    <Lucide.Badge className="fill-primary stroke-primary size-4" />
                    <span className="text-xxs font-medium text-secondary absolute top-1/2 left-1/2 -translate-1/2">
                      {offers.length}
                    </span>
                  </span>
                </a>
              )}

              {0 < menu.length && (
                <a
                  href="#menu"
                  className="border border-neutral-200 bg-neutral-50 w-min  rounded-s-full rounded-e-full  px-4 py-2 flex flex-row gap-1 items-center justify-center"
                >
                  <Icon className="stroke-neutral-700 size-4" />
                  <span className="whitespace-nowrap text-neutral-700 text-sm font-semibold  text-center">
                    Menu
                  </span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="p-4">
          <article className="gap-4 p-6 rounded-xl bg-neutral-50 flex flex-col shadow-lg justify-between border border-neutral-400">
            <header className="flex flex-col gap-1">
              <h3 className="text-xl text-neutral-800 font-extrabold">
                Make a reservation
              </h3>

              <p className="text-neutral-600 font-normal text-sm line-clamp-4">
                Our simple booking process helps the business set the perfect
                stage for your visit.
              </p>
            </header>

            <div className="flex flex-row gap-4">
              <a href={`#book`}>
                <div className="border border-neutral-400 bg-black w-min rounded-s-full rounded-e-full px-6 py-2 flex flex-row gap-1 items-center justify-center">
                  <Lucide.Calendar className="stroke-white size-4" />
                  <span className="whitespace-nowrap text-white text-sm font-medium  text-center">
                    Book Now
                  </span>
                </div>
              </a>

              <a
                href={`tel:+2349073135013`} // call Felicity
                className="text-neutral-800 flex flex-row gap-1 justify-center items-center"
              >
                <div className="tracking-tighter">&mdash;&mdash;</div>
                <div />
                <Lucide.Phone className="fill-neutral-800 stroke-neutral-800 size-3.5" />
                <span className="capitalize text-neutral-800 text-sm font-semibold">
                  call us
                </span>
              </a>
            </div>
          </article>
        </div>
      </div>

      <Hours business={business} />

      <PerfectFor business={business} />

      <Features business={business} />

      <Save business={business} />

      <Gallery business={business} />

      <Menu business={business} menu={menu} />

      <Offers offers={offers} />

      <Book business={business} />

      <Location business={business} />

      {/* <section className="my-6"> */}
      {/*   <div className="snap-start relative overflow-hidden"> */}
      {/*     <img */}
      {/*       alt="share your experience" */}
      {/*       src="/public/images/share-your-experience-mobile-screen.png" */}
      {/*       className="w-full object-center object-contain" */}
      {/*     /> */}
      {/*   </div> */}
      {/* </section> */}

      <Nearby business={business} nearby={nearby} />

      <Contact />
    </section>
  )
}

function Hours({
  business,
  minimized,
}: {
  business: BusinessT
  minimized?: boolean
}) {
  const format = (time: Temporal.PlainTime): string => {
    const formattedHours = `${(time.hour % 12).toString().padStart(2, "0")}`
    const formattedMinutes = `${time.minute.toString().padStart(2, "0")}`
    return `${formattedHours}:${formattedMinutes} ${time.hour < 12 ? "AM" : "PM"}`
  }

  const now = Temporal.Now.plainDateTimeISO()

  const { day, opens, closes } = business.hours.find((item) => {
    return item.day === WEEKDAYS[now.dayOfWeek]
  })!

  const compareOpen = Temporal.PlainTime.compare(opens, now.toPlainTime())
  const compareClosed = Temporal.PlainTime.compare(now.toPlainTime(), closes)

  const isOpen = compareOpen < 1 && compareClosed < 0

  if (minimized) {
    return (
      <a
        href="#hours"
        className="text-base font-semibold flex gap-1 items-center"
      >
        {isOpen && (
          <div className="flex gap-1 items-center">
            <span className="text-green-600 font-semibold">Open</span>
            <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
            <span className="text-neutral-700 font-semibold">
              until {format(closes)}
            </span>
          </div>
        )}

        {!isOpen && (
          <div className="flex gap-1 items-center">
            <span className="text-red-600 font-semibold">Closed</span>
            <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
            <span className="text-neutral-700 font-semibold">
              opens at {format(opens)}
            </span>
          </div>
        )}
      </a>
    )
  }

  return (
    <section className="p-4 my-6" id="hours">
      <div className="border border-neutral-200 rounded-2xl p-6">
        <div className="mb-4 flex flex-row gap-4 items-center justify-start">
          <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
            Hours
          </span>
          <div className="grow h-px bg-neutral-200" />
          <Lucide.Clock className="size-5 stroke-neutral-500 " />
        </div>

        {isOpen && (
          <div className="flex gap-1 items-center">
            <span className="text-green-600 font-semibold">Open</span>
            <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
            <span className="text-neutral-700 font-semibold">
              until {format(closes)}
            </span>
          </div>
        )}

        {!isOpen && (
          <div className="flex gap-1 items-center">
            <span className="text-red-600 font-semibold">Closed</span>
            <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
            <span className="text-neutral-700 font-semibold">
              opens at {format(opens)}
            </span>
          </div>
        )}

        <div className="h-6" />

        <ul className="flex flex-col">
          {business.hours.map((item) => {
            return (
              <li
                key={item.day}
                className={`flex flex-row justify-between items-center px-2 py-3 rounded-lg `}
              >
                <span
                  className={`text-sm text-neutral-600 font-bold ${day === item.day && "underline"}`}
                >
                  {item.day}
                </span>
                <span className="text-sm text-neutral-500 font-normal">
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

function Gallery({ business }: { business: BusinessT }) {
  return (
    <section className="p-4 my-6" id="gallery">
      <div className="px-2 mb-4 flex flex-row gap-2 items-center justify-start">
        <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
          Gallery
        </span>
      </div>

      <ScrollArea.Root className="px-2">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden ">
          <ScrollArea.Content className="flex flex-row gap-2">
            {[0, 1, 2].map((item) => {
              return (
                <div
                  key={item}
                  className="snap-start relative size-48 rounded-xl border border-neutral-100 bg-neutral-50 overflow-hidden"
                >
                  <img
                    alt={`${business.name} image number ${item}`}
                    src={business.logo}
                    className="size-full object-center object-cover absolute top-0 left-0"
                  />
                </div>
              )
            })}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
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
    <section className="p-4 my-6" id="location">
      <div className="px-2 mb-4 flex flex-row gap-4 items-center justify-start">
        <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
          Location
        </span>
      </div>

      <div className="px-2">
        <iframe
          src={`${mapsUrl}`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="border border-neutral-200 mx-auto h-64 w-full rounded-xl mb-4"
        />

        <div className="mb-3 flex flex-row items-center justify-start gap-2">
          <Lucide.Clock className="size-5 stroke-green-600" />

          <span className="leading-none text-green-600 text-base font-semibold">
            Open now
          </span>
        </div>

        <div className="mb-3 flex flex-row items-center justify-start gap-2">
          <Lucide.Building2 className="shrink-0 size-5 stroke-neutral-600" />

          <span className="leading-none text-neutral-600 text-base font-semibold">
            {business.town}, {business.city}
          </span>
        </div>

        <div className="mb-6 flex flex-row items-center justify-start gap-2">
          <Lucide.MapPinned className="shrink-0 size-5 stroke-neutral-600" />

          <span className="leading-none text-neutral-600 text-base font-semibold">
            {business.street.replace(/,$/, "")}
          </span>
        </div>

        <div className="flex items-center justify-center bg-black text-lg font-medium text-white rounded-s-full rounded-e-full border border-black h-12 mb-4">
          <Icons.Uber className="size-10 fill-white" />
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="p-4 my-6" id="contact">
      <div className="px-2 mb-4 flex flex-row gap-4 items-center justify-start">
        <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
          Contact
        </span>
      </div>

      <ul className="mb-8 flex flex-row flex-wrap gap-x-4 gap-y-2 items-center justify-start px-2">
        <li>
          <div className="bg-white flex flex-row gap-1 items-center justify-center">
            <Lucide.Globe className="stroke-neutral-700 size-4.5" />
            <span className="text-base text-neutral-700 font-bold underline">
              Website
            </span>
          </div>
        </li>

        <li>
          <div className="bg-white flex flex-row gap-1 items-center justify-center">
            <Icons.WhatsApp className="fill-neutral-700 stroke-neutral-700 size-4.5" />
            <span className="text-base text-neutral-700 font-bold underline">
              WhatsApp
            </span>
          </div>
        </li>

        <li>
          <div className="bg-white flex flex-row gap-1 items-center justify-center">
            <Icons.Instagram className="stroke-neutral-700 size-4.5" />
            <span className="text-base text-neutral-700 font-bold underline">
              Instagram
            </span>
          </div>
        </li>

        <li>
          <div className="bg-white flex flex-row gap-1 items-center justify-center">
            <Icons.Facebook className="stroke-neutral-700 size-4.5" />
            <span className="text-base text-neutral-700 font-bold underline">
              Facebook
            </span>
          </div>
        </li>

        <li>
          <div className="bg-white flex flex-row gap-1 items-center justify-center">
            <Icons.Twitter className="stroke-neutral-700 size-4.5" />
            <span className="text-base text-neutral-700 font-bold underline">
              Twitter
            </span>
          </div>
        </li>
      </ul>

      <div className="bg-white py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center">
        <Lucide.PhoneCall className="stroke-neutral-700 size-5 fill-white stroke-2" />
        <span className="text-base text-neutral-700 font-bold">Call</span>
      </div>
    </section>
  )
}

function Features({ business }: { business: BusinessT }) {
  if (business.amenities.length === 0) return
  return (
    <section className="p-4 my-2" id="features">
      <div className="px-2 mb-4 flex flex-row gap-2 items-center justify-start">
        <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
          Features
        </span>
      </div>

      <ul className="px-2 flex flex-row flex-wrap gap-x-1 gap-y-2">
        {business.amenities.map((amenity) => {
          const Icon = ICONS[amenity] ?? ICONS["default"]
          return (
            <li key={amenity}>
              <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                <Icon className="stroke-neutral-600 size-5" />
                <span className="text-sm text-neutral-600 font-bold">
                  {amenity}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function PerfectFor({ business }: { business: BusinessT }) {
  if (business.tags.length === 0) return
  return (
    <section className="p-4 my-2" id="perfect-for">
      <div className="px-2 mb-4 flex flex-row gap-2 items-center justify-start">
        <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
          Perfect For
        </span>
      </div>

      <ul className="flex flex-col gap-4 px-4">
        {business.tags.map((tag) => {
          const _ = PERFECT_FOR[tag]
          if (_ === undefined) return

          return (
            <li key={tag}>
              <div className="bg-white flex flex-row gap-2 items-center justify-start ">
                <Lucide.Check className="stroke-neutral-600 size-5.5" />
                <span className="text-base text-neutral-600 font-medium">
                  {_}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Save({ business }: { business: BusinessT }) {
  return (
    <section className="p-4 my-4" id="save">
      <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6">
        <div className="text-neutral-700 group-data-active:text-primary text-xl font-bold mb-4">
          Save this {business.subcategories[0]}
        </div>

        <div className="bg-white py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center">
          <Lucide.Heart className="stroke-neutral-700 size-5 fill-white stroke-2" />
          <span className="text-base text-neutral-700 font-bold">Save</span>
        </div>
      </div>
    </section>
  )
}

function Menu({ menu, business }: { menu: MenuT; business: BusinessT }) {
  const Icon = ICONS[business.category] ?? ICONS["default"]

  if (menu.length === 0) return

  return (
    <section className="p-4 my-6" id="menu">
      <div className="border-0 border-neutral-200 rounded-2xl p-2">
        <header className="mb-4 flex flex-row gap-4 items-center justify-start">
          <h2 className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
            Menu
          </h2>
          <div className="grow h-px bg-neutral-200" />
          <Icon className="size-5 stroke-neutral-500 " />
        </header>

        <div className="h-2" />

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
                <p className="grow text-sm text-neutral-600 font-medium">
                  {item.name.replace(/(\[Discount\]|\(Discount\))/, "")}
                </p>

                <p className="text-neutral-600 text-sm font-bold">
                  {formatter.format(item.priceSpecification.price)}
                </p>
              </li>
            )
          })}
        </ul>

        <div className="h-6" />

        <div className="px-2 flex flex-row gap-4 items-center justify-start">
          <div className="grow h-px bg-neutral-200" />
          <div className="flex flex-row gap-1 items-center">
            <Lucide.Phone className="size-4 stroke-neutral-600 fill-white" />
            <span className="text-neutral-600 group-data-active:text-primary text-sm font-semibold">
              Call to order
            </span>
          </div>
          <div className="grow h-px bg-neutral-200" />
        </div>
      </div>
    </section>
  )
}

function Offers({ offers }: { offers: readonly OfferT[] }) {
  if (offers.length === 0) return

  return (
    <section className="my-6 p-4" id="offers">
      <div className="px-2 mb-4 flex flex-row gap-2 items-center justify-start">
        <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
          Special Offers
        </span>
      </div>

      <ScrollArea.Root className="px-2">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory rounded-xl overflow-hidden">
          <ScrollArea.Content className="flex flex-row gap-4">
            {offers.map((offer) => {
              const mapping: Record<string, string> = {
                SUNDAY: "sun",
                MONDAY: "mon",
                TUESDAY: "tue",
                WEDNESDAY: "wed",
                THURSDAY: "thu",
                FRIDAY: "fri",
                SATURDAY: "sat",
              }

              const formatter = React.useMemo(() => {
                return {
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
              }, [offer.id])

              return (
                <article
                  key={offer.id}
                  className="snap-start w-72 border border-neutral-200 rounded-xl h-100 flex flex-col"
                >
                  <div className="relative h-48 rounded-xl rounded-bl-none rounded-br-none border border-neutral-100 bg-neutral-50 overflow-hidden mb-2">
                    <img
                      alt={`${offer.name}`}
                      src={offer.offeredBy.logo}
                      className="size-full object-center object-cover absolute top-0 left-0"
                    />
                  </div>

                  <div className="flex justify-between px-3 mb-2">
                    {isOfferToday(offer) && (
                      <div className="text-green-600 text-sm font-medium">
                        Available Today
                      </div>
                    )}

                    {isOfferComingSoon(offer) && (
                      <div className="text-secondary text-sm font-medium">
                        Coming Soon
                      </div>
                    )}

                    {isOfferRecentlyCreated(offer) && (
                      <div className="text-primary text-sm font-medium">
                        New Offer
                      </div>
                    )}

                    <div className="flex flex-row gap-1 justify-start items-center">
                      <Lucide.CalendarIcon className="text-neutral-500 size-3.5" />

                      <span className="whitespace-nowrap font-sora font-medium text-sm text-neutral-500">
                        {offer.startDate &&
                          formatter.date.format(offer.startDate)}
                        {offer.endDate && <span> &mdash; </span>}
                        {offer.endDate && formatter.date.format(offer.endDate)}
                      </span>
                    </div>
                  </div>

                  <header className="flex flex-col gap-1 px-3">
                    <h3 className="text-lg text-neutral-700 font-semibold">
                      {offer.name}
                    </h3>
                  </header>

                  <div className="mb-2 px-3 flex flex-row gap-1 items-center flex-wrap">
                    {offer.recurrentDaysOfWeek.length === 0 && (
                      <div className="capitalize text-neutral-500 text-sm font-medium">
                        All week
                      </div>
                    )}
                    {offer.recurrentDaysOfWeek.map((day) => {
                      return (
                        <React.Fragment key={day}>
                          <div className="capitalize text-neutral-500 text-sm font-medium">
                            {mapping[day]}
                          </div>
                          <span className="last:hidden">
                            <Lucide.Circle className="size-1 fill-neutral-400 stroke-neutral-400" />
                          </span>
                        </React.Fragment>
                      )
                    })}
                  </div>

                  <p className="mb-6 px-3 capitalize text-neutral-700 text-sm font-semibold">
                    {formatter.price.format(
                      offer.discountPrice?.price ?? offer.originalPrice.price,
                    )}
                  </p>

                  <div className="grow" />

                  <div className="mb-3 px-2">
                    <Wouter.Link
                      href={`/offers-marketplace/offer/${offer.id}`}
                      className="border border-neutral-400 bg-secondary w-full rounded-s-full rounded-e-full px-4 py-2 flex flex-row gap-1 items-center justify-center"
                    >
                      <span className="whitespace-nowrap text-neutral-700 text-sm font-semibold  text-center">
                        View details
                      </span>
                    </Wouter.Link>
                  </div>
                </article>
              )
            })}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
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
    <section className="p-4 my-6" id="nearby">
      <div className="px-2 mb-4 flex flex-row gap-2 items-center justify-start">
        <h3 className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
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
                  <article className="snap-start w-72 rounded-xl">
                    <div className="relative h-48 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden mb-2">
                      <img
                        alt={`${business.name}`}
                        src={business.logo}
                        className="size-full object-center object-cover absolute top-0 left-0"
                      />
                      {/**/}
                      {/* <div className="absolute top-2 right-2 flex flex-row gap-1.5 items-center justify-center"> */}
                      {/*   <div className="bg-white py-1.5 px-2 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700"> */}
                      {/*     <Icons.Compare className="stroke-neutral-700 size-4 fill-white stroke-2" /> */}
                      {/*     <span className="text-xs text-neutral-700 font-bold"> */}
                      {/*       Compare */}
                      {/*     </span> */}
                      {/*   </div> */}
                      {/* </div> */}
                    </div>

                    <header className="mb-2 px-1">
                      <h3 className="text-base text-neutral-700 font-bold mb-1">
                        {business.name}
                      </h3>

                      <p className="text-sm text-neutral-600 line-clamp-1">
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
