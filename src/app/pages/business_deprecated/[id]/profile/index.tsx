import type { ReactNode } from "react"
import * as Lucide from "lucide-react"
import WhatsAppIcon from "@/assets/icons/whatsapp.svg?react"
import GoogleMapsIcon from "@/assets/icons/google-maps.svg?react"
import UberIcon from "@/assets/icons/uber.svg?react"

import { useLocation, useParams, Link as LinkWouter } from "wouter"
import { Tabs } from "@base-ui/react/tabs"

import type { Business as B } from "@/features/business/types"

import * as RemoteData from "@/lib/remote-data"
import { PathParameterError } from "@/lib/errors/ui"

import { useBusinesses } from "@/features/business/stores"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

import { ICONS } from "@/config"

import React from "react"
import {
  ButtonCopy,
  ButtonFailure,
  ButtonLike,
  ButtonLoading,
  ButtonShare,
  ButtonSuccess,
} from "@/components/button"
import { useToken } from "@/stores/token"
import { useOffers } from "@/stores/special-offers"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { isOfferExpired } from "@/utils/offer"
import { useCompare } from "@/stores/compare"

import { Chip } from "@/components/chip"
import * as Offer from "@/components/offer"
import * as Menu from "@/components/menu"
import { Compare } from "@/assets/icons"

export function Business() {
  const { id, tab } = useParams()

  const [token] = useToken()

  if (id === undefined) {
    const tag = "missing"
    const details = { tag } as const
    const parameter = "id"
    const schema = "/business/:id/profile/:tab"
    throw new PathParameterError(parameter, schema, details)
  }

  if (tab === undefined) {
    const tag = "missing"
    const details = { tag } as const
    const parameter = "tab"
    const schema = "/business/:id/profile/:tab"
    throw new PathParameterError(parameter, schema, details)
  }

  if (!isBusinessTab(tab)) {
    const value = tab
    const tag = "invalid"
    const details = { tag, value } as const
    const parameter = "tab"
    const schema = "/business/:id/profile/:tab"
    throw new PathParameterError(parameter, schema, details)
  }

  const remoteSpecialOffers = useOffers()
  const remoteDataBusiness = useBusinesses()

  const business = RemoteData.map(remoteDataBusiness, (businesses) => {
    const business = businesses.find((b) => b.id === id)

    if (business === undefined) {
      const message = `[business]: not found ${id}`
      throw new Error(message)
    }

    return business
  })

  const specialOffers = RemoteData.map(remoteSpecialOffers, (specialOffers) => {
    return specialOffers.filter(
      (p) => p.offeredBy.id === id && !isOfferExpired(p),
    )
  })

  return (
    <section className="min-h-screen flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <div className="flex flex-col gap-4">
        {RemoteData.fold3Unsafe(business, {
          onNone: (): ReactNode => <SkeletonHero />,
          onSuccess: (business): ReactNode => <Hero business={business} />,
        })}
      </div>

      <div className="h-4" />

      <BusinessTabs
        tab={tab}
        id={id}
        offers={
          RemoteData.isSuccess(specialOffers) ? specialOffers.value.length : 0
        }
      >
        <Tabs.Panel value="home" className="contents">
          {RemoteData.fold3Unsafe(business, {
            onNone: (): ReactNode => <SkeletonTabHome />,
            onSuccess: (business): ReactNode => <TabHome business={business} />,
          })}
        </Tabs.Panel>

        <Tabs.Panel value="menu" className="contents">
          <section className="grow relative p-4">
            <Menu.List business={{ id }} />
          </section>
        </Tabs.Panel>

        <Tabs.Panel value="special-offers" className="contents">
          <section className="grow relative p-4">
            {token === null && <Overlay id={id} />}
            <Offer.List business={{ id }} />
          </section>
        </Tabs.Panel>
      </BusinessTabs>
    </section>
  )
}

function SkeletonHero() {
  return (
    <section className="flex flex-col gap-2 px-6">
      <div className="h-62 rounded-xl grow bg-neutral-100 border border-neutral-200 animate-pulse" />

      <div />
      <div />

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start gap-2">
          <div className="h-7 w-50 bg-neutral-100 border border-neutral-200 animate-pulse rounded-md" />
          <div className="flex gap-2 items-center justify-start pt-1.5">
            <ul className="flex gap-1">
              {[0, 1, 2, 3, 4].map((_, index) => (
                <li key={index}>
                  <Lucide.Star
                    key={index}
                    className="stroke-neutral-200 fill-neutral-100 size-4 animate-pulse"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grow flex flex-row">
          <li className="w-full flex flex-row gap-2 items-start">
            <Lucide.MapPin className="shrink-0 text-neutral-400 size-5 pt-1" />
            <div className="grow flex flex-col gap-1">
              <div className="w-full h-5 bg-neutral-100 border-neutral-200 border rounded-sm animate-pulse" />
            </div>
          </li>
        </div>

        <ul className="flex flex-row item-center gap-2">
          {["CARD", "CASH", "TRANSFER"].map((_) => {
            return (
              <div
                key={_}
                className="bg-neutral-100 border border-neutral-200 rounded-md flex flex-row gap-2 items-center p-1 px-2 animate-pulse"
              >
                <Lucide.Landmark className="text-transparent size-4" />
                <span className="font-sora text-xs font-semibold text-transparent">
                  {_}
                </span>
              </div>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

type HeroProps = { business: B }
function Hero({ business }: HeroProps) {
  const [, setLocation] = useLocation()
  const Icon = ICONS[business.category] ?? ICONS.default

  type ShareStatus = RemoteData.RemoteData<string, null>
  const [shareStatus, setShareStatus] = React.useState<ShareStatus>(
    RemoteData.initial,
  )

  const [saveStatus, setSaveStatus] = useSavedBusiness(business.id)
  const compare = useCompare()

  return (
    <section className="flex flex-col gap-2 px-6">
      <div className="h-62 rounded-xl grow bg-neutral-50 relative">
        <img
          src={business.logo}
          alt={`cover photo of ${business.name}`}
          className="object-cover w-full h-full rounded-xl border border-neutral-300 -z-10"
        />

        <div className="w-full absolute top-0 left-0 p-3 flex flex-row justify-between items-center">
          <LinkWouter
            href={`/discover/${business.city}/categories/${business.category}`}
            className="contents"
          >
            <div className="w-min flex gap-2 items-center p-2 bg-white/10 backdrop-blur-sm rounded-lg">
              <Icon className="text-white size-4" />
              <div className="whitespace-nowrap capitalize font-sora text-xs text-white font-semibold">
                {business.category}
              </div>
            </div>
          </LinkWouter>

          <div className="flex flex-row gap-1 items-center justify-center">
            <button
              className="rounded-full bg-[#FF6B6B] p-2"
              onClick={(event) => {
                event.stopPropagation()
                event.preventDefault()
                compare.toggle(business)
                setLocation("/compare/marketplace")
              }}
            >
              <Compare className="size-4 stroke-white" />
            </button>

            {/* @ts-ignore */}
            {navigator.canShare && navigator.share ? (
              <ButtonShare
                onClick={() => {
                  const url = `${location.origin}/business/${business.id}/profile/home`
                  const title = `Check out ${business.name} on Plazzaa!`
                  const text =
                    `Found this awesome spot on Plazzaa!` +
                    `Its called ${business.name} in ${business.town}, ${business.city}.\n`

                  const shareData = { url, title, text }

                  if (navigator.canShare(shareData)) {
                    navigator.share(shareData)
                    return
                  }

                  console.error(`[navigator]: unable to share ${shareData}`)
                }}
              />
            ) : (
              <>
                {RemoteData.fold(shareStatus, {
                  onInitial: () => (
                    <ButtonCopy
                      onClick={() => {
                        const url = `${location.origin}/business/${business.id}/profile/home`
                        const title = `Check out ${business.name} on Plazzaa!\n`
                        const text =
                          `Found this awesome spot on Plazzaa!` +
                          `Its called ${business.name} in ${business.town}, ${business.city}.\n`
                        const link = `check it out here ${url}`

                        const message = `${title}\n${text}\n\n${link}`
                        const notallowed = "[clipboard]: not allowed"
                        const unsupported = "[clipboard]: not supported"

                        if (!navigator?.clipboard) {
                          setShareStatus(RemoteData.failure(unsupported))
                          setTimeout(
                            () => setShareStatus(RemoteData.initial),
                            2000,
                          )
                          return
                        }

                        setShareStatus(RemoteData.pending)

                        navigator.clipboard
                          .writeText(message)
                          .then(() => setShareStatus(RemoteData.success(null)))
                          .catch(() =>
                            setShareStatus(RemoteData.failure(notallowed)),
                          )
                          .finally(() =>
                            setTimeout(
                              () => setShareStatus(RemoteData.initial),
                              2000,
                            ),
                          )
                      }}
                    />
                  ),
                  onPending: () => <ButtonLoading />,
                  onFailure: () => <ButtonFailure />,
                  onSuccess: () => <ButtonSuccess />,
                })}
              </>
            )}

            {RemoteData.fold(saveStatus, {
              onInitial: () => <></>,
              onPending: () => <ButtonLoading />,
              onFailure: () => <ButtonFailure />,
              onSuccess: (status) => {
                return (
                  <ButtonLike
                    active={status}
                    onClick={() => setSaveStatus(!status)}
                  />
                )
              },
            })}
          </div>
        </div>
      </div>

      <div />

      <div className="flex flex-col gap-2">
        <header className="flex justify-between items-start gap-2">
          <h1 className="font-sora text-xl text-neutral-700 font-bold">
            {business.name}
          </h1>
        </header>

        <ul className="flex flex-col gap-2">
          <li>
            <LinkWouter href={`#`}>
              <div className="flex flex-row gap-3 items-center">
                <Lucide.MapPin className="shrink-0 text-neutral-400 size-4" />
                <span className="font-sora text-sm text-neutral-400 line-clamp-1">
                  {business.street} {business.town}
                </span>
                <Lucide.ExternalLink className="shrink-0 text-neutral-400 size-4" />
              </div>
            </LinkWouter>
          </li>
          <li>
            <ul className="flex gap-1">
              {[0, 1, 2, 3, 4].map((index) => (
                <li key={index}>
                  <Lucide.Star
                    className={
                      index + 1 <= Math.round(business.rating)
                        ? "text-secondary fill-secondary size-4"
                        : "text-neutral-200 fill-neutral-200 size-4"
                    }
                  />
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  )
}

type BusinessTab = "home" | "menu" | "special-offers"

function isBusinessTab(tab: unknown): tab is BusinessTab {
  const isHome = tab === "home"
  const isMenu = tab === "menu"
  const isSpecialOffers = tab === "special-offers"
  return isHome || isMenu || isSpecialOffers
}

type BusinessTabsProp = { id: string; tab: BusinessTab; offers: number }
function BusinessTabs({
  id,
  children,
  tab,
  offers = 0,
}: React.PropsWithChildren<BusinessTabsProp>) {
  const [_, setLocation] = useLocation()
  return (
    <section className="grow flex flex-col">
      <Tabs.Root
        value={tab}
        onValueChange={(tab) => {
          const replace = true
          const path = `/business/${id}/profile/${tab}`
          setLocation(path, { replace })
        }}
        className="contents"
      >
        <Tabs.List className="px-6 py-4 border-b border-neutral-100 flex justify-start gap-12 overflow-x-scroll no-scrollbar">
          <Tabs.Tab
            value="home"
            className={`whitespace-nowrap font-sora text-neutral-400 text-sm ${tab === "home" && "font-semibold text-neutral-700"}`}
          >
            Home
          </Tabs.Tab>

          <Tabs.Tab
            value="menu"
            className={`whitespace-nowrap font-sora text-neutral-400 text-sm ${tab === "menu" && "font-semibold text-neutral-700"}`}
          >
            Menu
          </Tabs.Tab>

          <Tabs.Tab value="special-offers">
            <div className="relative">
              {0 < offers && (
                <div className="absolute -top-1/4 -right-1/4 rounded-full flex justify-center items-center animate-bounce size-4.5 bg-secondary">
                  {offers < 10 ? (
                    <>
                      <Lucide.Badge className="absolute size-5 stroke-secondary fill-primary" />
                      <span className="absolute text-secondary text-xs font-semibold">
                        {offers}
                      </span>
                    </>
                  ) : (
                    <Lucide.BadgeCheck className="size-4.5 stroke-secondary fill-primary" />
                  )}
                </div>
              )}
              <span
                className={`whitespace-nowrap text-neutral-400 text-sm ${tab === "special-offers" && "font-semibold text-neutral-700"}`}
              >
                Offers
              </span>
            </div>
          </Tabs.Tab>
        </Tabs.List>

        <div className="flex flex-col grow">{children}</div>
      </Tabs.Root>
    </section>
  )
}

function SkeletonTabHome() {
  return (
    <section className="px-8 py-6 flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium">
            Contact Information
          </h2>
          <p className="font-sora text-neutral-400 text-xs">
            Get in touch or connect with us online
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-row gap-4 items-center">
            <IconCardSkeleton />
            <IconCardSkeleton />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium">About Us</h2>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="w-full h-4 bg-neutral-100 border-neutral-200 border rounded-sm animate-pulse" />
          <div className="w-full h-4 bg-neutral-100 border-neutral-200 border rounded-sm animate-pulse" />
          <div className="w-1/2 h-4 bg-neutral-100 border-neutral-200 border rounded-sm animate-pulse" />
        </div>
      </div>
    </section>
  )
}

function IconCardSkeleton() {
  const titleLength = 8 // 6 + Math.random() * 4
  const subtitleLength = 15 //10 + Math.random() * 5
  return (
    <div>
      <div className="flex flex-row gap-4 items-center">
        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-3 animate-pulse">
          <Lucide.Rabbit className="text-transparent size-6" />
        </div>
        <div className="flex flex-col gap-1 grow">
          <span className="font-sora text-sm font-medium text-transparent bg-neutral-50 border border-neutral-100 animate-pulse rounded-md w-min">
            {"x".repeat(titleLength)}
          </span>
          <span className="font-sora text-transparent text-xs bg-neutral-50 border border-neutral-100 animate-pulse w-min whitespace-nowrap rounded-sm">
            {"x".repeat(subtitleLength)}
          </span>
        </div>
      </div>
    </div>
  )
}

type TabHomeProps = { business: B }
function TabHome({ business }: TabHomeProps) {
  /**
   * @link https://faq.whatsapp.com/5913398998672934/?locale=en_US
   */
  const prefilledMessage: string = `Hi ${business.name}!, I found your business profile on Plazzaa and I would like to make some inquiries.`
  const encodedMessage: string = encodeURIComponent(prefilledMessage)
  const formattedTelephone = business.telephone.replace(/\D/g, "")
  const whatsappUrl: string = `https://wa.me/${formattedTelephone}?text=${encodedMessage}`

  const name: string = encodeURIComponent(business.name)
  const address: string = encodeURIComponent(
    `${name}, ${business.street}, ${business.town} ${business.city}`,
  )
  const apiKey: string = "AIzaSyBrz6B9dpe6eDvFL1u60FTogOeqOknozYU"

  const mapsUrl: string = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${address}`

  return (
    <section className="px-8 pt-6 pb-12 flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium ">About Us</h2>
        </div>

        <p className="font-sora text-neutral-400 text-sm">
          {business.description}
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium">
            Contact Information
          </h2>
          <p className="font-sora text-neutral-400 text-sm">
            Get in touch or connect with us online
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${business.telephone}`}
            aria-label={`Call ${business.name}`}
          >
            <div className="flex flex-row gap-4 items-center">
              <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-3">
                <Lucide.Phone className="text-primary/75 size-6" />
              </div>
              <div className="flex flex-col gap-1 grow">
                <span className="font-sora text-sm font-medium text-neutral-700">
                  Phone
                </span>
                <span className="font-sora text-neutral-400 text-xs">
                  Call us
                </span>
              </div>
            </div>
          </a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <div className="flex flex-row gap-4 items-center">
              <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-3">
                <WhatsAppIcon className="fill-primary/75 size-6" />
              </div>
              <div className="flex flex-col gap-1 grow">
                <span className="font-sora text-sm font-medium text-neutral-700">
                  WhatsApp
                </span>
                <span className="font-sora text-neutral-400 text-xs">
                  Send a message
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-6" id="location-information">
        <div className="flex flex-col rounded-4xl bg-neutral-50 aspect-[1.25] border-2 border-primary/10">
          <iframe
            src={`${mapsUrl}`}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="border-none w-full h-full rounded-4xl"
          ></iframe>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <OpenGoogleMaps address={business.street} name={business.name} />
          <CallUber address={business.street} name={business.name} />
        </div>
        <CopyAddress address={business.street} />
      </div>
    </section>
  )
}

function CopyAddress({ address }: { address: string }) {
  type Status = RemoteData.RemoteData<string, null>
  const [status, setStatus] = React.useState<Status>(RemoteData.initial)

  return (
    <button
      onClick={() => {
        const message = address
        const notallowed = "[clipboard]: not allowed"
        const unsupported = "[clipboard]: not supported"

        if (!RemoteData.isInitial(status)) {
          return
        }

        if (!navigator?.clipboard) {
          setStatus(RemoteData.failure(unsupported))
          setTimeout(() => setStatus(RemoteData.initial), 2000)
          return
        }

        setStatus(RemoteData.pending)

        navigator.clipboard
          .writeText(message)
          .then(() => setStatus(RemoteData.success(null)))
          .catch(() => setStatus(RemoteData.failure(notallowed)))
          .finally(() => setTimeout(() => setStatus(RemoteData.initial), 2000))
      }}
      className="
            flex justify-center items-center gap-2 bg-neutral-50 py-3 pl-2 pr-4
            border border-neutral-200 rounded-full 
          "
    >
      <div className="flex grow truncate items-center px-2">
        <span className="text-neutral-400 text-sm font-sora truncate">
          {address}
        </span>
      </div>

      {RemoteData.fold(status, {
        onInitial: () => (
          <Chip size="xs" color="secondary" fill="dark">
            Copy
          </Chip>
        ),
        onPending: () => (
          <Chip size="xs" color="secondary" fill="dark">
            <div className="px-1.5">
              <Lucide.LoaderCircle className="animate-spin size-4" />
            </div>
          </Chip>
        ),
        onFailure: () => (
          <Chip size="xs" color="red" fill="light">
            <div className="px-1.5">
              <Lucide.X className="size-4" />
            </div>
          </Chip>
        ),
        onSuccess: () => (
          <Chip size="xs" color="green" fill="light">
            <div className="px-1.5">
              <Lucide.CheckCheck className="size-4" />
            </div>
          </Chip>
        ),
      })}
    </button>
  )
}

//
// function CopyAddressSkeleton() {
//   return (
//     <div
//       className="
//             flex justify-center items-center gap-2 p-2
//             rounded-full
//             bg-neutral-50 border border-neutral-100 animate-pulse
//           "
//     >
//       <div className="flex grow"></div>
//       <Pill size="sm" color="yellow">
//         Copy
//       </Pill>
//     </div>
//   )
// }
//

function OpenGoogleMaps({
  address: addressRaw,
  name: nameRaw,
}: {
  address: string
  name: string
}) {
  /**
   * @link https://developers.google.com/maps/documentation/urls/get-started#directions-action
   * */
  const name: string = encodeURIComponent(nameRaw)
  const address: string = encodeURIComponent(addressRaw)
  const mapsUrl: string = `https://www.google.com/maps/dir/?api=1&destination=${name},${address}`

  return (
    <a
      href={`${mapsUrl}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open google maps and show directions to ${name}`}
    >
      <div className="flex flex-row gap-4 items-center">
        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-3">
          <GoogleMapsIcon className="fill-primary/75 size-6" />
        </div>
        <div className="flex flex-col gap-1 grow">
          <span className="font-sora text-sm font-medium text-neutral-700">
            Directions
          </span>
          <span className="font-sora text-neutral-400 text-xs">
            Open in maps
          </span>
        </div>
      </div>
    </a>
  )
}

function CallUber({
  address: addressRaw,
  name: nameRaw,
}: {
  address: string
  name: string
}) {
  /**
   * @link https://developers.google.com/maps/documentation/urls/get-started#directions-action
   *
   * note:
   * use the google geolocation api to get the coordinates of the address and then use the
   * `https://m.uber.com/location/ end points as it is more accurate
   **/

  const name: string = encodeURIComponent(nameRaw)
  const address: string = encodeURIComponent(addressRaw)

  // only works on mobile devices with the uber application installed
  const uberUrl =
    `uber://riderequest` +
    `?pickup=my_location` +
    `&dropoff[nickname]=${name}` +
    `&dropoff[formatted_address]=${name},${address}`

  return (
    <a
      href={`${uberUrl}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open google maps and show directions to ${nameRaw}`}
    >
      <div className="flex flex-row gap-4 items-center">
        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-3">
          <UberIcon className="fill-primary/75 size-6" />
        </div>
        <div className="flex flex-col gap-1 grow">
          <span className="font-sora text-sm font-medium text-neutral-700">
            Uber
          </span>
          <span className="font-sora text-neutral-400 text-xs">
            Request a ride
          </span>
        </div>
      </div>
    </a>
  )
}

function Overlay({ id }: { id: string }) {
  return (
    <div className="h-full w-full bg-black/10 top-0 left-0 backdrop-blur-[2px] z-5 absolute flex justify-center">
      <div className="bg-white rounded-4xl border border-neutral-100 h-min sticky top-[35%] my-16 w-4/5 p-8 flex flex-col justify-center">
        <div className="font-sora font-bold text-xl text-neutral-700 text-center">
          Want to access our <br />
          Special Offers?
        </div>

        <div className="h-2" />

        <div className="font-sora text-neutral-400 text-base text-center">
          Create an account to view amazing discounts and offers
        </div>

        <div className="h-10" />

        <LinkWouter
          href={`/auth/sign-up?redirect=/business/${id}/profile/special-offers`}
          className="bg-primary/90 p-4 rounded-2xl flex justify-center items-center"
        >
          <span className="font-sora font-medium text-white">
            Create an account
          </span>
        </LinkWouter>
      </div>
    </div>
  )
}
