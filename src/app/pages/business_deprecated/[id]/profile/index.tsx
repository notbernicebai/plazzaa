// @ts-nocheck

import {
  ArrowLeftRightIcon,
  BadgeCheckIcon,
  BanknoteIcon,
  CalendarIcon,
  CheckCheckIcon,
  CreditCardIcon,
  ExternalLinkIcon,
  LandmarkIcon,
  LoaderCircle,
  MapPinIcon,
  PhoneIcon,
  RabbitIcon,
  StarIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import WhatsAppIcon from "@/assets/icons/whatsapp.svg?react"
import GoogleMapsIcon from "@/assets/icons/google-maps.svg?react"
import UberIcon from "@/assets/icons/uber.svg?react"

import { useLocation, useParams, Link as LinkWouter } from "wouter"
import { Tabs } from "@base-ui/react"

import type { Business as B } from "@/features/business/types"

import * as RemoteData from "@/lib/remote-data"
import { PathParameterError } from "@/lib/errors/ui"

import { useBusinesses } from "@/features/business/stores"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

import {
  Menu as TabMenu,
  Skeleton as SkeletonTabMenu,
} from "@/features/menu/components"

import { ICONS } from "@/config"
import { useMenu } from "@/features/menu/hooks"
import type { ReactNode } from "react"
import { Pill } from "@/components/pill"
import React from "react"
import {
  ButtonCompare,
  ButtonCompareFull,
  ButtonCopy,
  ButtonFailure,
  ButtonLike,
  ButtonLoading,
  ButtonShare,
  ButtonSuccess,
} from "@/components/button"
import type { SpecialOffer } from "@/types/special-offer"
import { useToken } from "@/stores/token"
import { useOffers } from "@/stores/special-offers"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { Chip } from "@/components/chip"
import { isOfferExpired } from "@/utils/offer"
import { useCompare } from "@/stores/compare"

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

  const remoteDataMenu = useMenu(id)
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
          onSuccess: (business): ReactNode => (
            <Hero
              business={business}
              offers={RemoteData.fold3Unsafe(specialOffers, {
                onNone: () => 0,
                onSuccess: (offers) => offers.length,
              })}
            />
          ),
        })}
      </div>

      <div className="h-4" />

      <BusinessTabs tab={tab} id={id}>
        <Tabs.Panel value="home" className="contents">
          {RemoteData.fold3Unsafe(business, {
            onNone: (): ReactNode => <SkeletonTabHome />,
            onSuccess: (business): ReactNode => <TabHome business={business} />,
          })}
        </Tabs.Panel>

        <Tabs.Panel value="menu" className="contents">
          {RemoteData.fold3Unsafe(remoteDataMenu, {
            onNone: (): ReactNode => <SkeletonTabMenu />,
            onSuccess: (menu): ReactNode => <TabMenu menu={menu} />,
          })}
        </Tabs.Panel>

        <Tabs.Panel value="find-us" className="contents">
          {RemoteData.fold3Unsafe(business, {
            onNone: (): ReactNode => <SkeletonFindUs />,
            onSuccess: (business): ReactNode => (
              <TabFindUs business={business} />
            ),
          })}
        </Tabs.Panel>

        <Tabs.Panel value="special-offers" className="contents">
          {RemoteData.fold3Unsafe(specialOffers, {
            onNone: (): ReactNode => <SkeletonSpecialOffers />,
            onSuccess: (specialOffers): ReactNode => (
              <TabSpecialOffers
                businessId={id}
                specialOffers={specialOffers}
                hidden={token === null}
              />
            ),
          })}
        </Tabs.Panel>
      </BusinessTabs>
    </section>
  )
}

function SkeletonHero() {
  return (
    <section className="flex flex-col gap-2 px-6">
      <div className="h-62 rounded-xl grow-1 bg-neutral-100 border-1 border-neutral-200 animate-pulse" />

      <div />
      <div />

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start gap-2">
          <div className="h-7 w-50 bg-neutral-100 border-1 border-neutral-200 animate-pulse rounded-md" />
          <div className="flex gap-2 items-center justify-start pt-1.5">
            <ul className="flex gap-1">
              {[0, 1, 2, 3, 4].map((_, index) => (
                <li key={index}>
                  <StarIcon
                    key={index}
                    className="stroke-neutral-200 fill-neutral-100 size-4 animate-pulse"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grow-1 flex flex-row">
          <li className="w-full flex flex-row gap-2 items-start">
            <MapPinIcon className="shrink-0 text-neutral-400 size-5 pt-1" />
            <div className="grow flex flex-col gap-1">
              <div className="w-full h-5 bg-neutral-100 border-neutral-200 border-1 rounded-sm animate-pulse" />
            </div>
          </li>
        </div>

        <ul className="flex flex-row item-center gap-2">
          {["CARD", "CASH", "TRANSFER"].map((_) => {
            return (
              <div
                key={_}
                className="bg-neutral-100 border-1 border-neutral-200 rounded-md flex flex-row gap-2 items-center p-1 px-2 animate-pulse"
              >
                <LandmarkIcon className="text-transparent size-4" />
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

type HeroProps = { business: B; offers: number }
function Hero({ business, offers }: HeroProps) {
  const Icon = ICONS[business.category] ?? ICONS.default

  type ShareStatus = RemoteData.RemoteData<string, null>
  const [shareStatus, setShareStatus] = React.useState<ShareStatus>(
    RemoteData.initial,
  )

  const [saveStatus, setSaveStatus] = useSavedBusiness(business.id)
  const compare = useCompare()

  return (
    <section className="flex flex-col gap-2 px-6">
      <div className="h-62 rounded-xl grow-1 bg-neutral-50 relative">
        <img
          src={business.logo}
          alt={`cover photo of ${business.name}`}
          className="object-cover w-full h-full rounded-xl border-1 border-neutral-300 -z-10"
        />
        <div className="w-full absolute bottom-0 left-0 p-2 flex flex-row justify-end items-center">
          {0 < offers && (
            <LinkWouter
              href={`/business/${business.id}/profile/special-offers`}
            >
              <div className="py-1 px-1.5 rounded-lg bg-secondary w-min flex flex-row gap-0.5 justify-center items-center">
                <BadgeCheckIcon className="stroke-secondary fill-primary size-4.5" />
                <span className="font-sora font-medium font-neutral-700 text-xs whitespace-nowrap">
                  {offers} {1 < offers ? "Offers" : "Offers"} Available
                </span>
              </div>
            </LinkWouter>
          )}
        </div>

        <div className="w-full absolute top-0 left-0 p-2 flex flex-row justify-between items-center">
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

          <div className="flex flex-row gap-2 items-center justify-center">
            {compare.includes(business.id) ? (
              <ButtonCompare
                selected={true}
                onClick={() => {
                  compare.toggle(business)
                }}
              />
            ) : compare.full ? (
              <ButtonCompareFull />
            ) : (
              <ButtonCompare
                selected={false}
                onClick={() => {
                  compare.toggle(business)
                }}
              />
            )}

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

      <ul className="flex flex-row gap-x-2 gap-y-1 justify-start items-center flex-wrap">
        {business.tags.map((tag) => {
          return (
            <li key={tag} className="flex flex-row gap-1 items-center">
              <LinkWouter href={`/discover/${business.city}/tags/${tag}`}>
                <span className="font-sora leading-none text-xs font-medium text-neutral-400 whitespace-nowrap flex flex-row gap-0 items-center">
                  #{tag}
                </span>
              </LinkWouter>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-4">
        <header className="flex justify-between items-start gap-2">
          <h1 className="font-sora text-xl text-neutral-700 font-bold">
            {business.name}
          </h1>
          <div className="flex gap-2 items-center justify-start pt-1.5">
            <ul className="flex gap-1">
              {[0, 1, 2, 3, 4].map((index) => (
                <li key={index}>
                  <StarIcon
                    className={
                      index + 1 <= Math.round(business.rating)
                        ? "text-secondary fill-secondary size-4"
                        : "text-neutral-200 fill-neutral-200 size-4"
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        </header>

        <ul className="flex flex-col gap-2">
          <li>
            <LinkWouter href={`/business/${business.id}/profile/find-us`}>
              <div className="flex flex-row gap-3 items-center">
                <MapPinIcon className="shrink-0 text-neutral-400 size-4" />
                <span className="font-sora text-sm text-neutral-400 line-clamp-1">
                  {business.street} {business.town}
                </span>
                <ExternalLinkIcon className="shrink-0 text-neutral-400 size-4" />
              </div>
            </LinkWouter>
          </li>
        </ul>

        <ul className="flex flex-row item-center gap-2">
          {business.payments.map((method) => {
            const ICONS: Readonly<Record<string, LucideIcon>> = {
              CARD: CreditCardIcon,
              CASH: BanknoteIcon,
              TRANSFER: ArrowLeftRightIcon,
              default: LandmarkIcon,
            }

            const Icon = ICONS[method] ?? ICONS.default

            return (
              <li key={method}>
                <div className="bg-neutral-50 border-1 border-neutral-100 rounded-md flex flex-row gap-2 items-center p-1 px-2">
                  <Icon className="text-neutral-400 size-4" />
                  <span className="font-sora text-xs font-medium text-neutral-400">
                    {method}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

type BusinessTab = "home" | "menu" | "find-us" | "special-offers"

function isBusinessTab(tab: unknown): tab is BusinessTab {
  const isHome = tab === "home"
  const isMenu = tab === "menu"
  const isFindUs = tab === "find-us"
  const isSpecialOffers = tab === "special-offers"
  return isHome || isMenu || isFindUs || isSpecialOffers
}

type BusinessTabsProp = { id: string; tab: BusinessTab }
function BusinessTabs({
  id,
  children,
  tab,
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
        <Tabs.List className="px-6 py-4 border-b-1 border-neutral-100 flex justify-start gap-12 overflow-x-scroll no-scrollbar">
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

          <Tabs.Tab
            value="special-offers"
            className={`whitespace-nowrap font-sora text-neutral-400 text-sm ${tab === "special-offers" && "font-semibold text-neutral-700"}`}
          >
            Special Offers
          </Tabs.Tab>

          <Tabs.Tab
            value="find-us"
            className={`whitespace-nowrap font-sora text-neutral-400 text-sm ${tab === "find-us" && "font-semibold text-neutral-700"}`}
          >
            Find Us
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
          <div className="w-full h-4 bg-neutral-100 border-neutral-200 border-1 rounded-sm animate-pulse" />
          <div className="w-full h-4 bg-neutral-100 border-neutral-200 border-1 rounded-sm animate-pulse" />
          <div className="w-1/2 h-4 bg-neutral-100 border-neutral-200 border-1 rounded-sm animate-pulse" />
        </div>
      </div>
    </section>
  )
}

function SkeletonFindUs() {
  return (
    <section className="px-8 py-6 flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium">
            Location Information
          </h2>
          <p className="font-sora text-neutral-400 text-xs">
            See where we are and find your way here.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <IconCardSkeleton />
          <IconCardSkeleton />
        </div>

        <div className="flex flex-col rounded-4xl bg-neutral-50 aspect-[1.25] border-2 border-neutral-100"></div>

        <CopyAddressSkeleton />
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
        <div className="bg-neutral-50 border-1 border-neutral-100 rounded-xl p-3 animate-pulse">
          <RabbitIcon className="text-transparent size-6" />
        </div>
        <div className="flex flex-col gap-1 grow-1">
          <span className="font-sora text-sm font-medium text-transparent bg-neutral-50 border-1 border-neutral-100 animate-pulse rounded-md w-min">
            {"x".repeat(titleLength)}
          </span>
          <span className="font-sora text-transparent text-xs bg-neutral-50 border-1 border-neutral-100 animate-pulse w-min whitespace-nowrap rounded-sm">
            {"x".repeat(subtitleLength)}
          </span>
        </div>
      </div>
    </div>
  )
}

type TabFindUsProps = { business: B }
function TabFindUs({ business }: TabFindUsProps) {
  const name: string = encodeURIComponent(business.name)
  const address: string = encodeURIComponent(
    `${name}, ${business.street}, ${business.town} ${business.city}`,
  )
  const apiKey: string = "AIzaSyBrz6B9dpe6eDvFL1u60FTogOeqOknozYU"

  const mapsUrl: string = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${address}`

  return (
    <section className="px-8 py-6 flex flex-col gap-8">
      <div className="flex flex-col gap-6" id="location-information">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium">
            Location Information
          </h2>
          <p className="font-sora text-neutral-400 text-sm">
            See where we are and find your way here
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <OpenGoogleMaps address={business.street} name={business.name} />
          <CallUber address={business.street} name={business.name} />
        </div>

        <div className="flex flex-col rounded-4xl bg-neutral-50 aspect-[1.25] border-2 border-primary/10">
          <iframe
            src={`${mapsUrl}`}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="border-none w-full h-full rounded-4xl"
          ></iframe>
        </div>

        <CopyAddress address={business.street} />

        <div className="h-4" />
      </div>
    </section>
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

  return (
    <section className="px-8 pt-6 pb-12 flex flex-col gap-8">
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
              <div className="bg-neutral-50 border-1 border-neutral-100 rounded-xl p-3">
                <PhoneIcon className="text-primary/75 size-6" />
              </div>
              <div className="flex flex-col gap-1 grow-1">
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
              <div className="bg-neutral-50 border-1 border-neutral-100 rounded-xl p-3">
                <WhatsAppIcon className="fill-primary/75 size-6" />
              </div>
              <div className="flex flex-col gap-1 grow-1">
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

      <div className="flex flex-col gap-1">
        <div>
          <h2 className="font-sora text-neutral-600 font-medium ">About Us</h2>
        </div>

        <p className="font-sora text-neutral-500 text-base">
          {business.description}
        </p>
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
            flex justify-center items-center gap-2 bg-neutral-50/50 p-2 
            border-1 border-neutral-100 rounded-full 
          "
    >
      <div className="flex grow truncate items-center px-2">
        <span className="text-neutral-400 text-sm font-sora truncate">
          {address}
        </span>
      </div>

      {RemoteData.fold(status, {
        onInitial: () => (
          <Pill size="sm" color="yellow">
            Copy
          </Pill>
        ),
        onPending: () => (
          <Pill size="sm" color="yellow">
            <div className="px-1.5">
              <LoaderCircle className="animate-spin size-4" />
            </div>
          </Pill>
        ),
        onFailure: () => (
          <Pill size="sm" color="red">
            <div className="px-1.5">
              <XIcon className="size-4" />
            </div>
          </Pill>
        ),
        onSuccess: () => (
          <Pill size="sm" color="yellow">
            <div className="px-1.5">
              <CheckCheckIcon className="size-4" />
            </div>
          </Pill>
        ),
      })}
    </button>
  )
}

function CopyAddressSkeleton() {
  return (
    <div
      className="
            flex justify-center items-center gap-2 p-2 
            rounded-full
            bg-neutral-50 border-1 border-neutral-100 animate-pulse
          "
    >
      <div className="flex grow"></div>
      <Pill size="sm" color="yellow">
        Copy
      </Pill>
    </div>
  )
}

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
        <div className="bg-neutral-50 border-1 border-neutral-100 rounded-xl p-3">
          <GoogleMapsIcon className="fill-primary/75 size-6" />
        </div>
        <div className="flex flex-col gap-1 grow-1">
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
        <div className="bg-neutral-50 border-1 border-neutral-100 rounded-xl p-3">
          <UberIcon className="fill-primary/75 size-6" />
        </div>
        <div className="flex flex-col gap-1 grow-1">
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

function SkeletonSpecialOffers() {
  return (
    <section className="grow px-8 py-6 flex flex-col items-center justify-center">
      <span className="font-sora text-netural-300 text-sm animate-pulse">
        Getting Special Offers
      </span>
    </section>
  )
}

type SpecialOffersTabProps = {
  businessId: string
  specialOffers: readonly SpecialOffer[]
  hidden: boolean
}
function TabSpecialOffers({
  businessId,
  specialOffers,
  hidden,
}: SpecialOffersTabProps) {
  if (specialOffers.length === 0) {
    return <NoOffers />
  }
  return (
    <section className="mb-16 grow relative">
      {hidden && <Overlay businessId={businessId} />}
      <div className="px-6 py-4 bg-primary/10 border-t-1 border-b-1 border-primary flex flex-col gap-2">
        <span className="font-sora text-base font-medium text-primary">
          Active Special Offers ({specialOffers.length})
        </span>
        <span className="font-sora text-sm text-primary">
          Save more when you order on active days
        </span>
      </div>

      {specialOffers.map((p) => (
        <SpecialOfferCard key={p.id} specialOffer={p} />
      ))}
    </section>
  )
}

function NoOffers() {
  return (
    <section className="grow px-8 py-6 flex flex-col items-center justify-center gap-2">
      <XIcon className="text-neutral-500 size-8" />
      <h3 className="font-sora font-semibold text-lg text-neutral-600">
        No offers at the moment
      </h3>
      <span className="font-sora text-netural-300 text-sm text-center text-neutral-500">
        Unfortunately this business is not running any special offers at the
        moment. Check back later
      </span>
    </section>
  )
}

function Overlay({ businessId }: { businessId: string }) {
  return (
    <div className="h-full w-full bg-black/10 backdrop-blur-[2px] z-5 absolute flex justify-center">
      <div className="bg-white rounded-4xl border-1 border-neutral-100 h-min sticky top-[35%] my-16 w-4/5 p-8 flex flex-col justify-center">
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
          href={`/auth/sign-up?redirect=/business/${businessId}/profile/special-offers`}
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

function SpecialOfferCard({
  specialOffer: offer,
}: {
  specialOffer: SpecialOffer
}) {
  const mapping = [
    ["MONDAY", "M"],
    ["TUESDAY", "T"],
    ["WEDNESDAY", "W"],
    ["THURSDAY", "T"],
    ["FRIDAY", "F"],
    ["SATURDAY", "S"],
    ["SUNDAY", "S"],
  ] as const

  const dateFormatter = new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  })

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: offer.originalPrice.priceCurrency,
    currencyDisplay: "narrowSymbol",
    roundingMode: "ceil",
    roundingIncrement: 1000,
    maximumFractionDigits: 0,
  })

  const displayPrice = Math.min(
    offer.discountPrice?.price ?? offer.originalPrice.price,
  )

  return (
    <article className="px-6 py-4 border-b-1 border-neutral-200">
      <header>
        <h2 className="font-sora text-base text-neutral-700 font-medium capitalize">
          {offer.name}
        </h2>
      </header>

      <div className="h-1" />

      <p className="font-sora text-sm text-neutral-400 font-light">
        {offer.description}
      </p>

      <div className="h-4" />

      <div className="flex flex-row gap-1 justify-start items-center">
        <CalendarIcon className="text-neutral-400 size-3.5" />
        <span className="font-sora font-medium text-xs text-neutral-400">
          {offer.startDate && dateFormatter.format(offer.startDate)}
          {offer.endDate && <span> &mdash; </span>}
          {offer.endDate && dateFormatter.format(offer.endDate)}
        </span>
      </div>

      {offer.recurrentDaysOfWeek.length !== 0 && (
        <>
          <div className="h-2" />

          <div className="flex flex-row gap-2">
            {mapping.map(([long, short]) => {
              const active = offer.recurrentDaysOfWeek.includes(long)
              return (
                <div
                  key={long}
                  className={`flex justify-center items-center rounded-full ${active ? "bg-primary" : "bg-neutral-50 border-1 border-neutral-100"} h-6 w-6`}
                >
                  <span
                    className={`font-sora text-xs ${active ? "text-white" : "text-neutral-300"}`}
                  >
                    {short}
                  </span>
                </div>
              )
            })}
          </div>
        </>
      )}

      <div className="h-4" />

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
    </article>
  )
}
