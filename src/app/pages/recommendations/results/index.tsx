import { Page } from "@/components/page"
import * as React from "react"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import { useBusinesses } from "@/features/business/stores"

import * as RemoteData from "@/lib/remote-data"
import { Loading } from "@/components/loading"
import { GenericError } from "@/components/generic-error"
import { ICONS } from "@/config"
import { formatRating } from "@/utils/business"
import type { BusinessT } from "@/types/business"
import { useCity } from "@/stores/city"
import { useSavedBusiness } from "@/stores/user/saved/business"
import { useCompare } from "@/stores/compare"
import { Full } from "@/components/compare/full"
import { useRecommendationCriteria } from "@/stores/recommendations/criteria"
import { calculate } from "@/utils/recommendations/engine"
import { useOffers } from "@/stores/special-offers"
import { isOfferNotExpired } from "@/utils/offer"
// import { analytics } from "@/api/analytics"
// import { useProfile } from "@/stores/user/profile"

export function Results() {
  const [city] = useCity()
  const businesses = useBusinesses()
  const [criteria] = useRecommendationCriteria()
  const [params, setParams] = Wouter.useSearchParams()
  const offers = useOffers()

  // const OPEN_NOW = "open_now"
  const TOP_RATED = "top_rated"
  const RESERVATIONS = "reservations"
  const OFFERS_AVAILABLE = "offers_available"
  const PLAZZAA_PICKS = "plazzaa_picks"

  // const isOpenNow = params.get(OPEN_NOW) === "true"
  const hasSelectedTopRated = params.get(TOP_RATED) === "true"
  const hasSelectedReservations = params.get(RESERVATIONS) === "true"
  const hasSelectedOffersAvailable = params.get(OFFERS_AVAILABLE) === "true"
  const hasSelectedPlazzaaPicks = params.get(PLAZZAA_PICKS) === "true"

  const toggleFilter = (key: string) => {
    const next = new URLSearchParams(params)
    if (next.get(key) === "true") {
      next.delete(key)
    } else {
      next.set(key, "true")
    }
    setParams(next)
  }

  const ranked = RemoteData.map(businesses, (businesses) => {
    return calculate(businesses, city, criteria)
  })

  const filtered = RemoteData.bind(ranked, (scoredBusinesses) => {
    return RemoteData.map(offers, (allOffers) => {
      return scoredBusinesses.filter(({ business }) => {
        // if (isOpenNow && !isOpen(business)) return false
        if (hasSelectedTopRated && business.rating < 4.5) return false
        if (
          hasSelectedReservations &&
          !business.amenities.some(
            (a) => a.toLowerCase() === "reservations".toLowerCase(),
          )
        )
          return false
        if (hasSelectedPlazzaaPicks && !business.tags.includes("Plazzaa Picks"))
          return false

        if (
          hasSelectedOffersAvailable &&
          !allOffers
            .filter(isOfferNotExpired)
            .some((o) => o.offeredBy.id === business.id)
        )
          return false

        return true
      })
    })
  })

  return (
    <Page>
      {RemoteData.fold3(filtered, {
        onNone: () => <Loading />,
        onFailure: () => <GenericError />,
        onSuccess: (businesses) => {
          return (
            <>
              <div className="h-8" />

              <div className="h-2" />

              <div className="px-6">
                <header>
                  <h1 className="tracking-tight leading-tight font-medium text-2xl text-neutral-900">
                    We've picked the best spots across Lagos that fit your needs
                  </h1>

                  {/* <div className="h-4" /> */}
                  {/**/}
                  {/* <p className="text-sm text-neutral-700 leading-relaxed line-clamp-8"> */}
                  {/*   Turning and turning in the widening gyre the falcon cannot */}
                  {/*   hear the falconer */}
                  {/* </p> */}
                </header>
              </div>

              <div className="h-4" />

              <div className="flex px-6 flex-wrap gap-x-2 gap-y-2">
                {/* <button */}
                {/*   onClick={() => toggleFilter(OPEN_NOW)} */}
                {/*   className={`outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors ${isOpenNow ? "outline-neutral-800 border-neutral-800" : "outline-white border-neutral-400"}`} */}
                {/* > */}
                {/*   <Lucide.Clock className="size-4 text-neutral-900" /> */}
                {/*   <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900"> */}
                {/*     Open Now */}
                {/*   </p> */}
                {/* </button> */}

                <button
                  onClick={() => toggleFilter(TOP_RATED)}
                  className={`outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors ${hasSelectedTopRated ? "outline-neutral-800 border-neutral-800" : "outline-white border-neutral-400"}`}
                >
                  <Lucide.Star className="size-4 text-neutral-900" />
                  <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900">
                    Top Rated
                  </p>
                </button>

                <button
                  onClick={() => toggleFilter(RESERVATIONS)}
                  className={`outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors ${hasSelectedReservations ? "outline-neutral-800 border-neutral-800" : "outline-white border-neutral-400"}`}
                >
                  <Lucide.Calendar className="size-4 text-neutral-900" />
                  <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900">
                    Reservations
                  </p>
                </button>

                <button
                  onClick={() => toggleFilter(OFFERS_AVAILABLE)}
                  className={`outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors ${hasSelectedOffersAvailable ? "outline-neutral-800 border-neutral-800" : "outline-white border-neutral-400"}`}
                >
                  <Lucide.Tag className="size-4 text-neutral-900" />
                  <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900">
                    Offers Available
                  </p>
                </button>

                <button
                  onClick={() => toggleFilter(PLAZZAA_PICKS)}
                  className={`outline border rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1 transition-colors ${hasSelectedPlazzaaPicks ? "outline-neutral-800 border-neutral-800" : "outline-white border-neutral-400"}`}
                >
                  <Lucide.BadgeCheck className="size-4 text-neutral-900" />
                  <p className="text-xs font-normal tracking-tight leading-none whitespace-nowrap text-neutral-900">
                    Plazzaa Picks
                  </p>
                </button>
              </div>

              <div className="h-12" />

              <div className="flex gap-2 px-6 justify-between items-center">
                <p className="text-sm text-neutral-900 font-semibold tracking-tight">
                  {businesses.length} results
                </p>

                <div className="bg-neutral-300 h-px grow" />

                {/* <button className="flex gap-0 items-center"> */}
                {/*   <div className="text-sm text-neutral-700 mr-2">Sort:</div> */}
                {/*   <div className="underline text-sm text-neutral-900 font-semibold mr-1"> */}
                {/*     Ranking */}
                {/*   </div> */}
                {/*   <Lucide.ChevronDown className="size-5 stroke-neutral-900" /> */}
                {/* </button> */}
              </div>

              <div className="h-4" />

              <ul className="px-6 grid grid-cols-1 gap-6">
                {businesses.map(({ business }, index) => {
                  return (
                    <li key={business.id}>
                      <BusinessCard
                        business={business}
                        featured={index === 0}
                      />
                    </li>
                  )
                })}
              </ul>
            </>
          )
        },
      })}
      <div className="h-12" />
    </Page>
  )
}

function BusinessCard({
  business,
  featured,
}: {
  business: BusinessT
  featured?: boolean
}) {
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
      {featured && (
        <div className="flex items-center gap-1 bg-neutral-100 p-2 pb-4 rounded-t-md">
          <Lucide.Star className="size-4 stroke-neutral-900 fill-secondary" />
          <p className="text-xs text-neutral-900 tracking-tight font-medium">
            Featured pick
          </p>
        </div>
      )}
      <div
        className={`bg-white -mt-2 p-2 rounded-lg ${featured ? "border-2 border-primary" : "border border-neutral-300"} `}
      >
        <div className="relative h-64 rounded-md bg-neutral-100 overflow-hidden">
          <img
            src={business.logo}
            className="absolute top-0 left-0 size-full object-center object-cover"
          />

          <div className="absolute top-0 left-0 w-full flex flex-row gap-1 p-2 justify-end">
            <button
              type="button"
              onClick={share}
              className="bg-white border border-neutral-400 rounded-full size-9 flex items-center justify-center transition-all active:scale-90"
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
              className="bg-white border border-neutral-400 rounded-full size-9 flex items-center justify-center transition-all active:scale-90"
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

          <div className="flex gap-2 items-center">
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

            {/* <div className="flex flex-row items-center justify-start gap-1"> */}
            {/*   <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" /> */}
            {/**/}
            {/*   {isOpen(business) && ( */}
            {/*     <div className="flex gap-1 items-center border-b border-neutral-600 w-min"> */}
            {/*       <span className="whitespace-nowrap text-green-700 font-normal text-sm"> */}
            {/*         Open till {formatHours(getHours(business, "today").closes)} */}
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

          {/* <div className="flex gap-1 items-center flex-wrap"> */}
          {/*   <div className="flex flex-row items-center justify-start gap-1"> */}
          {/*     <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" /> */}
          {/**/}
          {/*     <div className="flex gap-1 items-center border-b border-neutral-600"> */}
          {/*       <span className="line-clamp-1 text-neutral-700 font-normal text-sm"> */}
          {/*         {business.town}, {business.city}, */}
          {/*         {business.street.replace(/(,|.)$/, "")}. */}
          {/*       </span> */}
          {/*     </div> */}
          {/*   </div> */}
          {/* </div> */}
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

        <div className="flex justify-start px-2 flex-wrap gap-2">
          <Wouter.Link
            href={`/business/${business.id}`}
            className="bg-secondary border border-neutral-400 rounded-s-full rounded-e-full py-3 px-4 flex items-center gap-1"
          >
            {/* <Lucide.SquareArrowOutUpRight className="size-4 stroke-neutral-900" /> */}
            <p className="text-xs text-neutral-900 font-medium tracking-tight leading-none whitespace-nowrap">
              View details
            </p>
          </Wouter.Link>

          {compare.full && !compare.includes(business.id) ? (
            <Full>
              <div className="opacity-25 border border-neutral-400 rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1">
                <Lucide.GitCompareArrows className="size-4 stroke-neutral-900" />
                <p className="text-xs text-neutral-900 font-medium tracking-tight leading-none whitespace-nowrap">
                  Compare
                </p>
              </div>
            </Full>
          ) : compare.includes(business.id) ? (
            <button
              type="button"
              onClick={() => compare.toggle(business)}
              className="bg-primary border border-neutral-400 rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1"
            >
              <Lucide.Check className="stroke-white size-4" />
              <p className="text-xs text-white font-medium tracking-tight leading-none whitespace-nowrap">
                Compare
              </p>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => compare.toggle(business)}
              className="border border-neutral-400 rounded-s-full rounded-e-full py-2 px-3 flex items-center gap-1"
            >
              <Lucide.GitCompareArrows className="size-4 stroke-neutral-900" />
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

// function RecommendationRating({ business }: { business: BusinessT }) {
//   const [criteria] = useRecommendationCriteria()
//   const [rating, setRating] = React.useState<number | null>(null)
//   const [profile] = useProfile()
//
//   const handleRate = (value: number) => {
//     setRating(value)
//
//     let userEmail = "anonymous"
//     let userName = "anonymous"
//
//     RemoteData.map(profile, (p) => {
//       userEmail = p.email || "anonymous"
//       userName = p.name || "anonymous"
//     })
//
//     analytics.track("#RecommendationResultsRating", {
//       rating: value,
//       userEmail,
//       userName,
//       businessId: business.id,
//       businessName: business.name,
//       chioces: Object.fromEntries(criteria.map((item) => item.split(":"))),
//     })
//   }
//
//   return (
//     <div className="flex flex-col gap-1 items-start bg-neutral-50 p-3 rounded-md border border-neutral-200 mx-2">
//       <p className="text-xs font-medium text-neutral-700">
//         Rate is this recommendation?
//       </p>
//       <div className="flex gap-1 items-center mt-1">
//         {[1, 2, 3, 4, 5].map((star) => (
//           <button
//             key={star}
//             type="button"
//             onClick={() => handleRate(star)}
//             className="focus:outline-none"
//           >
//             <Lucide.Star
//               className={`size-5 ${
//                 (rating ?? 0) >= star
//                   ? "fill-secondary stroke-neutral-600"
//                   : "fill-transparent stroke-neutral-600"
//               }`}
//             />
//           </button>
//         ))}
//         {rating !== null && (
//           <span className="text-xs text-green-600 font-medium ml-2 flex items-center gap-1">
//             <Lucide.Check className="size-3" /> Thanks!
//           </span>
//         )}
//       </div>
//     </div>
//   )
// }
