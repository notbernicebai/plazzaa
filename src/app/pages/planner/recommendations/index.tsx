import * as React from "react"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RemoteData from "@/lib/remote-data"
import { ICONS } from "@/config"
import { formatRating, sortByUserPlan, type UserPlan } from "@/utils/business"
import type { BusinessT } from "@/types/business"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { useCompare } from "@/stores/compare"
import { Full } from "@/components/compare/full"
import { useBusinesses } from "@/features/business/stores"
import { Loading } from "@/components/loading"
import { GenericError } from "@/components/generic-error"
import { usePlan } from "@/stores/planner"
import { Page } from "@/components/page"

export type RecommendationsProps = {
  readonly plan: UserPlan
  readonly handleRetake: () => void
  readonly businesses: readonly BusinessT[]
}

export function Recommendations() {
  const [, navigate] = Wouter.useLocation()
  const [plan] = usePlan()
  const businesses = useBusinesses()

  return (
    <Page>
      {RemoteData.fold3(businesses, {
        onNone: () => <Loading />,
        onFailure: () => <GenericError />,
        onSuccess: (businesses) => {
          return (
            <Inner
              businesses={businesses}
              plan={plan}
              handleRetake={() => {
                navigate("/planner")
              }}
            />
          )
        },
      })}
    </Page>
  )
}

export function Inner({
  businesses,
  plan,
  handleRetake,
}: RecommendationsProps) {
  const [params, setParams] = Wouter.useSearchParams()
  const inCity = businesses.filter((item) => item.city === plan.city)
  const ranked = sortByUserPlan(inCity, plan).slice(0, 50)

  const FILTERS = [
    { slug: "top-rated", text: "Top Rated", icon: Lucide.Star } as const,
    {
      slug: "reservations",
      text: "Reservations",
      icon: Lucide.Calendar,
    } as const,
    {
      slug: "plazzaa-picks",
      text: "Plazzaa Picks",
      icon: Lucide.BadgeCheck,
    } as const,
  ]

  type FilterOption = (typeof FILTERS)[number]["slug"]

  function handleFilterToggle(option: FilterOption) {
    setParams((prev) => {
      const clone = new URLSearchParams(prev)

      if (clone.has(option)) {
        clone.delete(option)
      } else {
        clone.append(option, "")
      }

      return clone
    })
  }

  const filtered = ranked.filter((item) => {
    const isTopRated = 4 < item.rating
    const hasReservations = item.amenities.includes("Reservations")
    const hasPlazzaaPickTag = item.tags.includes("Plazzaa Picks")

    let keep = true

    keep &&= params.has("top-rated") ? isTopRated : true
    keep &&= params.has("reservations") ? hasReservations : true
    keep &&= params.has("plazzaa-picks") ? hasPlazzaaPickTag : true

    return keep
  })

  return (
    <>
      <div className="h-8" />

      <button
        type="button"
        onClick={handleRetake}
        className="px-6 data-disabled:opacity-40 flex items-center gap-1 cursor-pointer"
      >
        <Lucide.ArrowLeft className="stroke-neutral-800 size-3" />
        <span className="tracking-tight text-xs text-neutral-700 font-normal ">
          Retake quiz
        </span>
      </button>

      <div className="h-4" />

      <div className="px-6">
        <header>
          <h1 className="tracking-tight leading-tight font-medium text-2xl text-neutral-900">
            We've picked the best spots that fit your plan
          </h1>
        </header>
      </div>

      <div className="h-6" />

      <div className="flex px-6 flex-wrap gap-x-2 gap-y-2">
        {FILTERS.map((item) => (
          <FilterButton
            text={item.text}
            icon={item.icon}
            isActive={params.has(item.slug)}
            handleClick={() => handleFilterToggle(item.slug)}
          />
        ))}
      </div>

      <div className="h-8" />

      <div className="flex gap-2 px-6 justify-between items-center">
        <p className="text-sm text-neutral-900 font-semibold tracking-tight">
          {filtered.length} results
        </p>

        <div className="bg-neutral-300 h-px grow" />
      </div>

      <div className="h-4" />

      <ul className="px-6 grid grid-cols-1 gap-6">
        {filtered.map((business) => {
          return (
            <li key={business.id}>
              <BusinessCard business={business} />
            </li>
          )
        })}
      </ul>

      <div className="h-8" />
    </>
  )
}

function BusinessCard({ business }: { business: BusinessT }) {
  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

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

  return (
    <article>
      <div className="bg-white p-2 rounded-lg border border-neutral-300">
        <div className="relative h-64 rounded-md bg-neutral-100 overflow-hidden">
          <img
            src={business.logo}
            className="absolute top-0 left-0 size-full object-center object-cover"
          />

          {business.vibes.length !== 0 && (
            <>
              <div className="top-0 left-0 size-full absolute bg-linear-to-tl from-black/0 from-70% via-80% to-black" />

              <div className="absolute top-0 left-0 w-full flex flex-col justify-end items-start gap-1 p-2">
                {business.vibes
                  .slice(0, 3)
                  .toSorted((a, b) => b.length - a.length)
                  .map((vibe) => (
                    <p
                      key={vibe}
                      className="text-xxs font-bold text-white uppercase tracking-widest"
                    >
                      {vibe.toLowerCase()}
                    </p>
                  ))}
              </div>
            </>
          )}

          <div className="absolute top-0 left-0 w-full flex flex-row gap-1 p-2 justify-end">
            <button
              type="button"
              onClick={share}
              className="bg-white border border-neutral-400 rounded-full size-9 flex items-center justify-center transition-all active:scale-90 cursor-pointer"
            >
              {RemoteData.fold(shareStatus, {
                onInitial: () => (
                  <Lucide.Share2 className="size-5 stroke-neutral-900" />
                ),
                onPending: () => (
                  <Lucide.Loader2 className="size-5 stroke-neutral-900 animate-spin" />
                ),
                onFailure: () => <Lucide.X className="size-5 stroke-red-500" />,
                onSuccess: () => (
                  <Lucide.Check className="size-5 stroke-green-600" />
                ),
              })}
            </button>

            <button
              type="button"
              onClick={() => {
                RemoteData.map(saveStatus, (status) => setSaveStatus(!status))
              }}
              className="bg-white border border-neutral-400 rounded-full size-9 flex items-center justify-center transition-all active:scale-90 cursor-pointer"
            >
              {RemoteData.fold(saveStatus, {
                onInitial: () => (
                  <Lucide.Heart className="stroke-neutral-800 size-5" />
                ),
                onPending: () => (
                  <Lucide.Loader2 className="stroke-neutral-800 size-5 animate-spin" />
                ),
                onFailure: () => (
                  <Lucide.Heart className="stroke-neutral-800 size-5" />
                ),
                onSuccess: (isSaved) => (
                  <Lucide.Heart
                    className={`size-5 ${isSaved ? "stroke-neutral-800 fill-red-500" : "stroke-neutral-800"}`}
                  />
                ),
              })}
            </button>
          </div>
        </div>

        <div className="h-4" />

        <header className="px-2">
          <h3 className="tracking-tight leading-tight text-neutral-800 font-black text-xl">
            {business.name}
          </h3>

          <div className="h-2" />

          <div className="flex flex-wrap gap-2 items-center">
            <div className="flex flex-row items-center justify-start gap-1">
              <CategoryIcon className="shrink-0 size-4 stroke-neutral-800" />

              <div className="flex gap-1 items-center border-b border-neutral-600 w-min">
                <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                  {business.category}
                </span>
              </div>
            </div>

            <Lucide.CircleSmall className="shrink-0 size-2 stroke-neutral-400 fill-neutral-700" />

            <div className="snap-start rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center">
              <Lucide.Star className="stroke-neutral-900 fill-secondary size-4" />
              <p className="text-sm text-neutral-700 font-normal tracking-tight border-b border-neutral-700">
                {formatRating(business)}
              </p>
            </div>

            <Lucide.CircleSmall className="shrink-0 size-2 stroke-neutral-400 fill-neutral-700" />

            <div className="flex flex-row items-center justify-start gap-1">
              <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" />

              <div className="flex gap-1 items-center border-b border-neutral-600">
                <span className="line-clamp-1 text-neutral-700 font-normal text-sm">
                  {business.town}
                </span>
              </div>
            </div>
          </div>
        </header>

        {business.averageSpent !== null && (
          <div className="px-2">
            <div className="h-4" />

            <div className="border border-neutral-200 bg-neutral-100 w-min flex items-center gap-1 p-1 rounded-sm">
              <Lucide.Wallet className="size-3.5 stroke-neutral-600" />
              <p className="text-xs text-neutral-600 font-medium whitespace-nowrap">
                {new Intl.NumberFormat("en-NG", {
                  style: "currency",
                  currency: "NGN",
                  notation: "compact",
                  maximumFractionDigits: 0,
                  roundingMode: "ceil",
                  compactDisplay: "short",
                }).format(business.averageSpent.price)}{" "}
              </p>
              <p className="text-xs whitespace-nowrap text-neutral-600 font-medium">
                / person
              </p>
            </div>
          </div>
        )}

        <div className="h-4" />

        <p className="px-2 text-sm text-neutral-700 line-clamp-4">
          {business.description}
        </p>

        {business.occasions.length !== 0 && (
          <>
            <div className="h-4" />

            <ul className="px-2 flex flex-row flex-wrap gap-x-1 gap-y-2">
              {business.occasions.slice(0, 4).map((occasion) => {
                const Icon = ICONS[occasion] ?? ICONS["default"]

                return (
                  <li key={occasion}>
                    <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-0.5 items-center justify-center border border-neutral-600">
                      <Icon className="stroke-neutral-800 size-4" />
                      <span className="text-xs text-neutral-800 font-normal">
                        {occasion}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}

        <div className="h-6" />
        <div className="h-px bg-neutral-300" />
        <div className="h-4" />

        <div className="grid grid-cols-2 px-2 flex-wrap gap-2">
          <Wouter.Link
            href={`/business/${business.id}`}
            className="bg-neutral-900 border border-neutral-900 rounded-s-full rounded-e-full py-3.5 px-4 flex items-center gap-1 justify-center"
          >
            <p className="text-xs text-white font-medium tracking-tight leading-none whitespace-nowrap">
              View details
            </p>
          </Wouter.Link>

          {compare.full && !compare.includes(business.id) ? (
            <Full>
              <div className="opacity-25 border border-neutral-400 rounded-s-full rounded-e-full py-2 px-3 flex items-center justify-center gap-1">
                <p className="text-xs text-neutral-900 font-medium tracking-tight leading-none whitespace-nowrap">
                  Compare
                </p>
              </div>
            </Full>
          ) : compare.includes(business.id) ? (
            <button
              type="button"
              onClick={() => compare.toggle(business)}
              className="bg-primary border border-primary rounded-s-full rounded-e-full py-2 px-3 flex items-center justify-center gap-1 cursor-pointer"
            >
              {/* <Lucide.Check className="stroke-white size-4" /> */}
              <p className="text-xs text-white font-bold tracking-tight leading-none whitespace-nowrap">
                Comparing
              </p>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => compare.toggle(business)}
              className="border border-neutral-400 rounded-s-full rounded-e-full py-2 px-3 flex items-center justify-center gap-1 cursor-pointer"
            >
              {/* <Lucide.GitCompareArrows className="size-4 stroke-neutral-900" /> */}
              <p className="text-xs text-neutral-900 font-medium tracking-tight leading-none whitespace-nowrap">
                Compare
              </p>
            </button>
          )}
        </div>

        <div className="h-2" />
      </div>
    </article>
  )
}

function FilterButton({
  text,
  icon: Icon,
  isActive,
  handleClick,
}: {
  text: string
  icon: Lucide.LucideIcon
  isActive?: boolean
  handleClick: () => void
}) {
  if (isActive) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors outline-neutral-900 border-neutral-900 cursor-pointer"
      >
        <Icon className="size-4 text-neutral-900" />
        <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900">
          {text}
        </p>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors outline-white border-neutral-400 cursor-pointer"
    >
      <Icon className="size-4 text-neutral-900" />
      <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900">
        {text}
      </p>
    </button>
  )
}
