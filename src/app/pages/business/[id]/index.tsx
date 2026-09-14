import * as Lucide from "lucide-react"
import { Dialog } from "@base-ui/react/dialog"
import { Form } from "@base-ui/react/form"
import { Field } from "@base-ui/react/field"
import { Input } from "@base-ui/react/input"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { Temporal } from "temporal-polyfill"
import * as DayPicker from "@daypicker/react"
import * as React from "react"
import * as Wouter from "wouter"

import * as RemoteData from "@/lib/remote-data"

import { ICONS } from "@/config"

import { useOffersFromBusiness } from "@/stores/special-offers"
import { useBusinesses } from "@/features/business/stores"
import { useMenu } from "@/stores/menu"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { useCompare } from "@/stores/compare"
import { isOfferNotExpired } from "@/utils/offer"

import { Page } from "@/components/page"
import { Loading } from "@/components/_pages/business/loading"
import { NotFound } from "@/components/_pages/business/not-found"
import { Full } from "@/components/compare/full"

import * as Icons from "@/assets/icons"
import { formatRating, isOpen } from "@/utils/business"
import type { BusinessT } from "@/types/business"
import type { SpecialOffer as OfferT } from "@/types/special-offer"
import { ScrollArea } from "@base-ui/react/scroll-area"
import type { Menu as MenuT } from "@/types/menu"
import { analytics } from "@/api/analytics"
import { NumberField } from "@base-ui/react/number-field"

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
            offers: offers.filter(isOfferNotExpired),
            menu,
          })
        })
      })
    })
  }, [id, businesses, offers, menu])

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

function formatGroupSize(
  min: number | null,
  max: number | null,
): string | null {
  if (min !== null && max !== null) {
    if (min === max) {
      return `${min} ${min === 1 ? "Guest" : "Guests"}`
    }
    return `${min}–${max} Guests`
  }
  if (min !== null) {
    return `Min ${min} ${min === 1 ? "Guest" : "Guests"}`
  }
  if (max !== null) {
    return `Up to ${max} Guests`
  }
  return null
}

function getPaymentIcon(payment: string): Lucide.LucideIcon {
  const normalized = payment.toUpperCase().replace(/\s+/g, "_")
  if (normalized.includes("CARD")) return Lucide.CreditCardCheck
  if (normalized.includes("CASH")) return Lucide.BanknoteCheck
  if (normalized.includes("TRANSFER")) return Lucide.ArrowLeftRight
  return Lucide.CreditCardCheck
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
  console.log(business)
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
  const groupSize = formatGroupSize(
    business.minGroupSize,
    business.maxGroupSize,
  )
  // const hours = getHours(business, "today")

  console.log(business)

  return (
    <section>
      <div className="h-6" />

      <header className="px-6">
        <h1 className="tracking-tight leading-tight text-neutral-800 font-black text-2xl">
          {business.name}
        </h1>

        <div className="h-2" />

        <div className="flex gap-2 items-center">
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
            <Lucide.MapPinned className="shrink-0 size-4 stroke-neutral-800" />

            <div className="flex gap-1 items-center border-b border-neutral-600">
              <span className="text-neutral-700 font-normal text-sm line-clamp-1">
                {business.town}, {business.city}
              </span>
            </div>
          </div>

          {/* <div className="flex flex-row items-center justify-start gap-1"> */}
          {/*   <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" /> */}
          {/**/}
          {/*   {isOpen(business) && ( */}
          {/*     <div className="flex gap-1 items-center border-b border-neutral-600 w-min"> */}
          {/*       <span className="whitespace-nowrap text-green-700 font-normal text-sm"> */}
          {/*         Open until {formatHours(hours.closes)} */}
          {/*       </span> */}
          {/*     </div> */}
          {/*   )} */}
          {/**/}
          {/*   {!isOpen(business) && ( */}
          {/*     <div className="flex gap-1 items-center border-b border-neutral-600 w-min"> */}
          {/*       <span className="whitespace-nowrap text-red-700 font-normal text-sm"> */}
          {/*         Closed now */}
          {/*       </span> */}
          {/*     </div> */}
          {/*   )} */}
          {/* </div> */}
        </div>

        <div className="h-2" />

        <div className="flex flex-row items-center justify-start gap-1">
          <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" />

          <div className="flex gap-1 items-center border-b border-neutral-600">
            <span className="text-neutral-700 font-normal text-sm line-clamp-1">
              {business.street.replace(/(,|.)$/, "")}{" "}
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

      <div className="h-6" />

      <div className="relative h-60 bg-neutral-200">
        <img
          src={business.logo}
          className="absolute top-0 left-0 size-full object-center object-cover"
        />

        <div className="top-0 lef-0 size-full absolute bg-linear-to-b from-black/0 from-60% to-black" />

        <div className="absolute bottom-0 left-0 w-full flex justify-center items-center gap-8 h-12 px-6">
          {business.vibes.length !== 0 && (
            <>
              {business.vibes.map((vibe) => (
                <>
                  <p
                    key={vibe}
                    className="text-xs font-semibold text-white uppercase tracking-widest"
                  >
                    {vibe.toLowerCase()}
                  </p>

                  <Lucide.X className="last:hidden size-3 stroke-white/80 stroke-3" />
                </>
              ))}
            </>
          )}
        </div>
      </div>

      <div className="h-4" />

      <div className="px-4">
        <ReserveCard business={business} />
      </div>

      <div className="h-4" />

      <div className="px-4">
        <Wouter.Link
          href={`/write-review/edit/${business.id}`}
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

        {/* <div className="h-4" /> */}
        {/**/}
        {/* <div className="flex flex-row items-center justify-start gap-1"> */}
        {/*   <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" /> */}
        {/**/}
        {/*   {isOpen(business) && ( */}
        {/*     <div className="flex gap-1 items-center border-b border-neutral-600 w-min"> */}
        {/*       <span className="whitespace-nowrap text-green-700 font-normal text-sm"> */}
        {/*         Open until {formatHours(hours.closes)} */}
        {/*       </span> */}
        {/*     </div> */}
        {/*   )} */}
        {/**/}
        {/*   {!isOpen(business) && ( */}
        {/*     <div className="flex gap-1 items-center border-b border-neutral-600 w-min"> */}
        {/*       <span className="whitespace-nowrap text-red-700 font-normal text-sm"> */}
        {/*         Closed now */}
        {/*       </span> */}
        {/*     </div> */}
        {/*   )} */}
        {/* </div> */}
        {/**/}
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

        <div className="h-8" />

        {business.occasions.length !== 0 && (
          <>
            <h4 className="tracking-tight leading-tight font-semibold text-neutral-800 text-sm">
              Perfect for
            </h4>

            <div className="h-4" />

            <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
              {business.occasions.map((occasion) => {
                const Icon = ICONS[occasion] ?? ICONS["default"]

                return (
                  <li key={occasion}>
                    <div className="bg-neutral-100 px-3 py-2 border border-neutral-200 flex flex-row gap-1 items-center justify-start rounded-s-full rounded-e-full">
                      <Icon className="stroke-neutral-800 size-4" />
                      <span className="text-xs text-neutral-800 font-normal">
                        {occasion}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="h-8" />
          </>
        )}

        <h4 className="tracking-tight leading-tight font-semibold text-neutral-800 text-sm">
          Features
        </h4>

        <div className="h-4" />

        <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
          {groupSize !== null && (
            <li>
              <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                <Lucide.UsersRound className="stroke-neutral-800 size-4" />
                <span className="text-xs text-neutral-800 font-normal">
                  {groupSize}
                </span>
              </div>
            </li>
          )}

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

      <Gallery business={business} />

      <Menu business={business} menu={menu} />

      <PricingAndPayments business={business} />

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

function Gallery({ business }: { business: BusinessT }) {
  if (business.images.length === 0) return null

  return (
    <section className="px-6 pt-12">
      <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
        Gallery
      </h3>

      <div className="h-4" />

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
          <ScrollArea.Content className="flex flex-row gap-2">
            {business.images.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="snap-start shrink-0 size-72 rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200"
              >
                <img
                  src={image}
                  alt={`${business.name} gallery image ${index + 1}`}
                  className="size-full object-center object-cover"
                />
              </div>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  )
}

function PricingAndPayments({ business }: { business: BusinessT }) {
  if (business.averageSpent === null && business.payments.length === 0) {
    return null
  }

  return (
    <section className="px-6 pt-12">
      <h3 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
        Pricing & Payments
      </h3>

      <div className="h-4" />

      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 grid grid-cols-2 gap-4">
        {business.averageSpent !== null && (
          <div className={business.payments.length === 0 ? "col-span-2" : ""}>
            <div className="flex items-center gap-1.5 text-neutral-500 text-xs font-medium">
              <Lucide.Wallet className="size-3.5 stroke-neutral-700" />
              <span>Avg. Spend</span>
            </div>
            <p className="mt-1 text-base font-bold text-neutral-900 tracking-tight">
              {new Intl.NumberFormat("en-NG", {
                style: "currency",
                currency: business.averageSpent.priceCurrency,
                maximumFractionDigits: 0,
              }).format(business.averageSpent.price)}
              <span className="text-xs font-normal text-neutral-500">
                {" "}
                / person
              </span>
            </p>
          </div>
        )}

        {business.payments.length !== 0 && (
          <div className={business.averageSpent === null ? "col-span-2" : ""}>
            <div
              className={`flex ${business.averageSpent === null ? "justify-start" : "justify-end"} items-center gap-1.5 text-neutral-500 text-xs font-medium`}
            >
              <Lucide.CreditCard className="size-3.5 stroke-neutral-700" />
              <span>Payments</span>
            </div>
            <div
              className={`mt-2 flex flex-wrap ${business.averageSpent === null ? "justify-start" : "justify-end"} gap-1.5`}
            >
              {business.payments.map((payment) => {
                const Icon = getPaymentIcon(payment)

                return (
                  <div
                    key={payment}
                    className="bg-white px-2 py-1 border border-neutral-200 rounded-md flex items-center gap-1"
                  >
                    <Icon className="size-3.5 stroke-neutral-700 shrink-0" />
                    <span className="text-xs font-medium text-neutral-800 capitalize">
                      {payment.replace(/_/g, " ").toLowerCase()}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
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

  const mapping: Record<string, string> = {
    MONDAY: "mon",
    TUESDAY: "tue",
    WEDNESDAY: "wed",
    THURSDAY: "thu",
    FRIDAY: "fri",
    SATURDAY: "sat",
    SUNDAY: "sun",
  }

  const Icon = ICONS[offer.offeredBy.category] ?? ICONS["default"]

  return (
    <article
      key={offer.id}
      className="snap-start h-114 w-72 flex flex-col rounded-lg"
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

          {offer.endDate !== undefined && (
            <div className="flex gap-0.5 items-center">
              <Lucide.Calendar className="shrink-0 size-3 stroke-neutral-700" />
              <p className="leading-none text-xs font-medium text-neutral-700">
                {offer.startDate && formatter.date.format(offer.startDate)}
                {offer.endDate && <span> &mdash; </span>}
                {offer.endDate && formatter.date.format(offer.endDate)}
              </p>
            </div>
          )}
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

        <div className="grow" />

        <div className="px-2 flex flex-row gap-1 items-center">
          {offer.recurrentDaysOfWeek.length === 7 ? (
            <p className="bg-neutral-100 rounded-xs p-1 leading-none text-xs font-medium text-neutral-700 capitalize">
              All week
            </p>
          ) : (
            offer.recurrentDaysOfWeek.map((day) => {
              return (
                <>
                  <p className="bg-neutral-100 rounded-xs p-1 leading-none text-xs font-medium text-neutral-700 capitalize">
                    {mapping[day]}
                  </p>
                  {/* <Lucide.CircleSmall className="size-2 last:hidden" /> */}
                </>
              )
            })
          )}
        </div>

        <div className="h-2" />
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
  const [showFullMenu, setShowFullMenu] = React.useState(false)

  if (menu.length === 0) return

  return (
    <section id="menu" className="px-6 pt-16">
      <header className="flex flex-row gap-4 items-center justify-start">
        <h2 className="tracking-tight leading-tight font-bold text-neutral-800 text-xl">
          Menu
        </h2>
      </header>

      <div className="h-8" />

      <ul className="grid grid-cols-1 gap-4">
        {menu.slice(0, showFullMenu ? undefined : 3).map((item) => {
          const formatter = new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: item.priceSpecification.priceCurrency,
            currencyDisplay: "narrowSymbol",
            roundingMode: "ceil",
            roundingIncrement: 1000,
            maximumFractionDigits: 0,
          })

          return (
            <li key={item.id} id={`menu-${item.id}`}>
              <div className="flex flex-row justify-between">
                <p className="grow text-sm text-neutral-900 font-semibold tracking-tight">
                  {item.name.replace(/(\[Discount\]|\(Discount\))/, "")}
                </p>

                <p className="w-min whitespace-nowrap text-neutral-700 text-xs font-normal h-5 flex items-center">
                  {formatter.format(item.priceSpecification.price)}
                </p>
              </div>

              <div className="h-2" />

              <p className="text-sm text-neutral-700 font-normal">
                {item.description}
              </p>

              <div className="h-4" />

              <div className="flex flex-row justify-between">
                <div className="flex flex-row gap-2 items-center">
                  <a
                    href={`tel:${business.telephone}`}
                    className="flex flex-row items-center justify-start gap-1"
                  >
                    <Lucide.PhoneOutgoing className="shrink-0 size-3.5 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-xs">
                        Call
                      </span>
                    </div>
                  </a>

                  <Lucide.CircleSmall className="shrink-0 size-1.5 stroke-neutral-800 fill-neutral-800" />

                  <a
                    href={`https://wa.me/${business.telephone.replace(/\D/g, "")}?text=${encodeURIComponent(
                      `Hi ${business.name}, I saw your business on Plazzaa!\n\nI would like to order:\n*${item.name.replace(/(\[Discount\]|\(Discount\))/, "")}* at ${formatter.format(item.priceSpecification.price)}\n\nCheck out your page here: ${window.location.origin}/business/${business.id}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row items-center justify-start gap-1"
                  >
                    <Icons.WhatsApp className="shrink-0 size-3.5 stroke-neutral-800" />

                    <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                      <span className="whitespace-nowrap text-neutral-700 font-normal text-xs">
                        Order
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="h-4" />

              <div className="h-px bg-neutral-200" />
            </li>
          )
        })}
      </ul>

      <div className="h-8" />

      <button
        type="button"
        onClick={() => setShowFullMenu((state) => !state)}
        className="w-full flex flex-row items-center justify-center gap-1 border border-neutral-800 rounded-s-full rounded-e-full px-4 py-3"
      >
        <span className="whitespace-nowrap text-neutral-900 font-semibold text-sm tracking-tight">
          Show full menu
        </span>
      </button>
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
const selectGuestsDialogHandle = Dialog.createHandle()
const confirmBookingDialogHandle = Dialog.createHandle()

function ReserveCard({ business }: { business: BusinessT }) {
  const now = Temporal.Now.plainDateTimeISO()

  const initialGuests = business.minGroupSize ?? 2
  const [guests, setGuests] = React.useState(initialGuests)

  React.useEffect(() => {
    setGuests(initialGuests)
  }, [initialGuests])

  const [date, setDate] = React.useState<Temporal.PlainDate>(() => {
    const { closes } = business.hours[now.dayOfWeek - 1]

    const is30MinutesBeforeClosing = Temporal.PlainTime.compare(
      now,
      closes.subtract({ minutes: 30 }),
    )

    if (is30MinutesBeforeClosing === -1) {
      return Temporal.Now.plainDateISO()
    }

    return Temporal.Now.plainDateISO().add(
      Temporal.Duration.from({ hours: 24 }),
    )
  })
  const [time, setTime] = React.useState<Temporal.PlainTime>(() => {
    const { opens, closes } = business.hours[now.dayOfWeek - 1]

    const is30MinutesBeforeClosing = Temporal.PlainTime.compare(
      now,
      closes.subtract({ minutes: 30 }),
    )

    if (0 <= is30MinutesBeforeClosing) {
      const tomorrow = now.add(Temporal.Duration.from({ hours: 24 }))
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
          {/**/}
          {/* <Dialog.Trigger */}
          {/*   handle={selectGuestsDialogHandle} */}
          {/*   className="contents" */}
          {/* > */}
          {/*   <div className="flex items-center gap-1 border border-neutral-400 px-4 py-3 rounded-s-full rounded-e-full"> */}
          {/*     <Lucide.UsersRound className="size-4 text-neutral-800" /> */}
          {/*     <p className="text-xs text-neutral-800 font-semibold">{guests}</p> */}
          {/*   </div> */}
          {/* </Dialog.Trigger> */}
        </div>

        <div className="h-2" />

        <Dialog.Trigger
          handle={confirmBookingDialogHandle}
          className="bg-secondary border border-neutral-500 py-2 px-2 rounded-s-full rounded-e-full w-full"
        >
          <span className="text-sm font-semibold text-neutral-800 tracking-tight leading-tight">
            Confirm booking
          </span>
        </Dialog.Trigger>
      </div>

      <SelectDateDialog
        defaultDate={date}
        handleDate={(date) => {
          setDate(date)
          selectDateDialogHandle.close()
        }}
      />

      <SelectTimeDialog
        defaultTime={time}
        start={business.hours[now.dayOfWeek - 1].opens}
        end={business.hours[now.dayOfWeek - 1].closes}
        handleTime={(time) => {
          setTime(time)
          selectTimeDialogHandle.close()
        }}
      />

      <SelectGuestsDialog
        defaultGuests={guests}
        minGuests={business.minGroupSize ?? 2}
        maxGuests={business.maxGroupSize ?? 20}
        handleGuests={(count) => {
          setGuests(count)
          selectGuestsDialogHandle.close()
        }}
      />

      <ConfirmBookingDialog
        business={business}
        details={{ time, date, guests }}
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
                startMonth={new Date(Temporal.Now.instant().epochMilliseconds)}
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
                          className="size-4/5 font-medium text-neutral-900 rounded-sm text-xs  ml-auto aspect-square bg-neutral-200"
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
  defaultTime,
  handleTime,
}: {
  defaultTime: Temporal.PlainTime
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
              <ScrollArea.Viewport className="px-4 grow">
                <ScrollArea.Content className="min-h-full overscroll-contain">
                  <ul className="flex flex-col gap-1">
                    {times.map((time) => {
                      const isSelected =
                        0 === Temporal.PlainTime.compare(defaultTime, time)

                      return (
                        <li key={time.toString()}>
                          <button
                            type="button"
                            className={`w-full px-2 py-2.5 rounded-sm text-left text-sm font-normal ${isSelected ? "text-neutral-800 bg-neutral-200 font-semibold" : "text-neutral-800"}`}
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

function SelectGuestsDialog({
  defaultGuests,
  minGuests,
  maxGuests,
  handleGuests,
}: {
  defaultGuests: number
  minGuests: number
  maxGuests: number
  handleGuests: (count: number) => void
}) {
  const boundedMin = Math.min(minGuests, maxGuests)
  const boundedMax = Math.max(minGuests, maxGuests)
  const length = boundedMax - boundedMin + 1
  const guestsOptions = Array.from({ length }, (_, i) => i + boundedMin)

  return (
    <Dialog.Root handle={selectGuestsDialogHandle}>
      <Dialog.Portal>
        <Dialog.Viewport className="z-50 fixed inset-0 h-dvh">
          <Dialog.Popup className="fixed inset-0 h-dvh bg-white flex flex-col">
            <Dialog.Close className="contents">
              <div className="ml-auto p-6">
                <Lucide.X className="size-5 stroke-neutral-800" />
              </div>
            </Dialog.Close>

            <Dialog.Title className="pb-6 px-6 text-2xl text-neutral-900 font-black tracking-tight leading-none">
              How many guests?
            </Dialog.Title>

            <ScrollArea.Root className="contents">
              <ScrollArea.Viewport className="px-4 grow">
                <ScrollArea.Content className="min-h-full overscroll-contain">
                  <ul className="flex flex-col gap-1">
                    {guestsOptions.map((count) => {
                      const isSelected = count === defaultGuests

                      return (
                        <li key={count}>
                          <button
                            type="button"
                            className={`w-full px-2 py-2.5 rounded-sm text-left text-sm font-normal ${isSelected ? "text-neutral-800 bg-neutral-200 font-semibold" : "text-neutral-800"}`}
                            onClick={() => {
                              handleGuests(count)
                            }}
                          >
                            {count} {count === 1 ? "Guest" : "Guests"}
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

function ConfirmBookingDialog({
  business,
  details,
}: {
  business: BusinessT
  details: {
    time: Temporal.PlainTime
    date: Temporal.PlainDate
    guests: number
  }
}) {
  const [status, setStatus] = React.useState<
    RemoteData.RemoteData<unknown, unknown>
  >(RemoteData.initial)

  async function submit(payload: Record<string, unknown>): Promise<void> {
    const eventName = "#BookingCompleted"

    setStatus(RemoteData.pending)

    try {
      analytics.track(eventName, payload, (_) => {
        console.log("[booking success]", _)
        setStatus(RemoteData.success(payload))
      })
    } catch (error) {
      console.error("[booking failure]", error)
      setStatus(RemoteData.failure(error))
    }
  }

  return (
    <Dialog.Root handle={confirmBookingDialogHandle}>
      <Dialog.Portal>
        <Dialog.Viewport className="z-2 fixed inset-0 h-dvh">
          <Dialog.Popup className="z-2 fixed inset-0 h-dvh bg-white flex flex-col">
            <Dialog.Close className="contents">
              <div className="ml-auto p-6">
                <Lucide.X className="size-5 stroke-neutral-800" />
              </div>
            </Dialog.Close>

            {RemoteData.fold3Unsafe(status, {
              onNone: () => {
                return (
                  <>
                    <Dialog.Title className="px-6 text-xl text-neutral-900 font-black tracking-tight leading-none">
                      Confirm your booking
                    </Dialog.Title>

                    <div className="h-6" />

                    <div className="px-6">
                      <BusinessPreviewCard
                        business={business}
                        bookingDetails={details}
                      />
                    </div>

                    <div className="h-8" />

                    <div className="mx-6 h-px bg-neutral-200" />

                    <div className="h-8" />

                    <ScrollArea.Root className="contents">
                      <ScrollArea.Viewport className="grow">
                        <ScrollArea.Content className="min-h-full overscroll-contain">
                          <Form
                            className="px-6 flex flex-col"
                            onFormSubmit={(formData) => {
                              console.log("[booking form submit]", formData)
                              submit(formData)
                            }}
                          >
                            <Field.Root
                              name="occasion"
                              className="flex flex-col"
                            >
                              <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                                What is the occasion?
                              </Field.Label>

                              <div className="h-4" />
                              <Autocomplete.Root
                                name="occasion"
                                required
                                items={business.occasions.toSorted()}
                                openOnInputClick={true}
                                mode="both"
                              >
                                <Autocomplete.Input
                                  type="text"
                                  className="
                        p-3 rounded-md text-sm
                        text-neutral-800 placeholder:text-neutral-600
                        bg-neutral-50 outline-none border-2 border-neutral-400
                        data-invalid:border-red-700 data-focused:border-neutral-800
                      "
                                />
                                <Autocomplete.Portal>
                                  <Autocomplete.Positioner
                                    align="start"
                                    sideOffset={4}
                                    className="z-3"
                                  >
                                    <Autocomplete.Popup className="data-empty:hidden w-(--anchor-width) bg-white border border-neutral-400 rounded-md shadow-md px-1 py-2">
                                      <Autocomplete.List>
                                        {(item: string) => {
                                          return (
                                            <Autocomplete.Item
                                              key={item}
                                              className="text-sm text-neutral-600 px-2 py-2 data-highlighted:bg-neutral-200  data-highlighted:text-neutral-800  rounded-md"
                                              value={item}
                                            >
                                              {item}
                                            </Autocomplete.Item>
                                          )
                                        }}
                                      </Autocomplete.List>
                                    </Autocomplete.Popup>
                                  </Autocomplete.Positioner>
                                </Autocomplete.Portal>
                              </Autocomplete.Root>

                              <div className="h-2" />

                              <Field.Error className="text-xs text-red-700">
                                Occasion - This field is required
                              </Field.Error>
                            </Field.Root>

                            <div className="h-6" />

                            <Field.Root name="guests" className="flex flex-col">
                              <NumberField.Root
                                name="guests"
                                className="flex flex-col"
                                step={1}
                                min={business.minGroupSize ?? undefined}
                                max={business.maxGroupSize ?? undefined}
                              >
                                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                                  How many guests?
                                </Field.Label>

                                <div className="h-4" />

                                <NumberField.Group className="grid grid-cols-[min-content_auto_min-content]">
                                  <NumberField.Decrement className="px-3 bg-neutal-100 border-2 border-e-0 border-neutral-400 flex items-center justify-center rounded-s-md">
                                    <Lucide.Minus className="stroke-neutral-700 size-5" />
                                  </NumberField.Decrement>

                                  <NumberField.Input className="text-center p-3 text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800 grow" />

                                  <NumberField.Increment className="px-3 bg-neutal-100 border-2 border-s-0 border-neutral-400 flex items-center justify-center rounded-e-md">
                                    <Lucide.Plus className="stroke-neutral-700 size-5" />
                                  </NumberField.Increment>
                                </NumberField.Group>
                              </NumberField.Root>
                            </Field.Root>

                            <div className="h-6" />

                            <Field.Root
                              name="user_name"
                              className="flex flex-col"
                            >
                              <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                                Name
                              </Field.Label>
                              <div className="h-4" />
                              <Input
                                required
                                type="text"
                                name="user_name"
                                autoComplete="name"
                                className="p-3 rounded-md text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800"
                              />
                              <div className="h-2" />
                              <Field.Error className="text-xs text-red-700">
                                Name - This field is required
                              </Field.Error>
                            </Field.Root>

                            <div className="h-6" />

                            <Field.Root
                              name="user_telephone"
                              className="flex flex-col"
                            >
                              <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                                Phone number
                              </Field.Label>
                              <div className="h-4" />
                              <Input
                                required
                                type="tel"
                                name="user_telephone"
                                autoComplete="tel"
                                className="p-3 rounded-md text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800"
                              />
                              <div className="h-2" />
                              <Field.Error className="text-xs text-red-700">
                                Phone number - This field is required
                              </Field.Error>
                            </Field.Root>

                            <div className="h-6" />

                            <Field.Root
                              name="specialRequests"
                              className="flex flex-col"
                            >
                              <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                                Special requests
                              </Field.Label>
                              <div className="h-4" />

                              <Field.Control
                                name="specialRequests"
                                render={<textarea />}
                                className="
                      p-3 h-48 
                      rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400
                      data-invalid:border-red-700 data-focused:border-neutral-800
                    "
                              />
                            </Field.Root>

                            <div className="h-12" />

                            <button
                              type="submit"
                              className="w-min text-sm whitespace-nowrap bg-secondary py-3 px-4 font-semibold text-neutral-900 rounded-s-full rounded-e-full border border-neutral-600"
                            >
                              Complete booking
                            </button>

                            <div className="h-16" />
                          </Form>
                        </ScrollArea.Content>
                      </ScrollArea.Viewport>
                    </ScrollArea.Root>
                  </>
                )
              },
              onSuccess: () => {
                return (
                  <>
                    <Dialog.Title className="px-6 text-xl text-neutral-900 font-black tracking-tight leading-none">
                      Booking confirmed
                    </Dialog.Title>

                    <div className="h-6" />

                    <div className="px-6">
                      <BusinessPreviewCard
                        business={business}
                        bookingDetails={details}
                      />
                    </div>
                  </>
                )
              },
            })}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function BusinessPreviewCard({
  business,
  bookingDetails,
}: {
  business: Record<"name" | "logo" | "town" | "city" | "street", string>
  bookingDetails: {
    time: Temporal.PlainTime
    date: Temporal.PlainDate
  }
}) {
  return (
    <article className="bg-white border-2 border-neutral-500 rounded-md min-h-32 grid grid-cols-[3fr_7fr] gap-4 p-4">
      <div className="bg-neutral-50 border border-neutral-200 h-full rounded-md overflow-hidden relative">
        <img
          src={business.logo}
          className="size-full absolute top-0 left-0 object-cover object-center"
        />
      </div>

      <div className="flex flex-col py-2 justify-start">
        <h3 className="mtext-neutral-800 tracking-tight leading-tight font-semibold">
          {business.name}
        </h3>

        <div className="h-2" />

        <div className="flex flex-row items-center justify-start gap-1">
          <Lucide.Clock className="shrink-0 size-3.5 stroke-neutral-800" />

          <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
            <span className="whitespace-nowrap text-neutral-700 font-normal text-xs">
              {bookingDetails.time
                .toLocaleString(undefined, {
                  timeStyle: "short",
                  hour12: true,
                })
                .toUpperCase()}
            </span>
          </div>
        </div>

        <div className="h-2" />

        <div className="flex flex-row items-center justify-start gap-1">
          <Lucide.Calendar className="shrink-0 size-3.5 stroke-neutral-800" />

          <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
            <span className="whitespace-nowrap text-neutral-700 font-normal text-xs">
              {bookingDetails.date.toLocaleString(undefined, {
                weekday: "long",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* <div className="h-1" /> */}
        {/**/}
        {/* <div className="flex flex-row items-center justify-start gap-1"> */}
        {/*   <Lucide.UsersRound className="shrink-0 size-3.5 stroke-neutral-800" /> */}
        {/**/}
        {/*   <div className="flex gap-1 items-center border-b border-neutral-600 w-min"> */}
        {/*     <span className="whitespace-nowrap text-neutral-700 font-normal text-xs"> */}
        {/*       Booking for {bookingDetails.guests} */}
        {/*     </span> */}
        {/*   </div> */}
        {/* </div> */}
      </div>
    </article>
  )
}
