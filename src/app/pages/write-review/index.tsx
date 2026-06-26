import * as React from "react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"

import { useBusinesses } from "@/features/business/stores"
import { useAddedPlaces, type AddedPlace } from "@/stores/added-places"
import type { BusinessT as BusinessT } from "@/types/business"
import { ICONS } from "@/config"
import { Temporal } from "temporal-polyfill"
import { useReviews } from "@/stores/reviews"
import { Dialog } from "@base-ui/react/dialog"
import { searchDialogHandle } from "@/components/_pages/write-review/search-dialog"

export { Edit } from "./edit/:id"
export { Success } from "./edit/success"

export function Index() {
  const businesses = useBusinesses()
  const [addedPlaces] = useAddedPlaces()

  React.useEffect(() => {
    scrollTo({ behavior: "smooth", top: 0 })
  }, [])

  const data = RemoteData.map(businesses, (businesses) => {
    const recents = businesses.slice(0, 3)
    const added = addedPlaces
    const all = [...businesses, ...added]

    return { recents, added, all }
  })

  return (
    <Page>
      {RemoteData.fold3(data, {
        onFailure: () => {
          return (
            <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              error
            </div>
          )
        },
        onNone: () => {
          return (
            <div className="animate-pulse h-dvh flex items-center justify-center text-sm font-medium text-neutral-800">
              loading
            </div>
          )
        },
        onSuccess: ({ recents, added, all }) => {
          return (
            <SelectWhatToReview
              recents={recents}
              added={added}
              allBusinesses={all}
            />
          )
        },
      })}
    </Page>
  )
}

function SelectWhatToReview({
  recents,
  added,
  allBusinesses,
}: {
  recents: readonly BusinessT[]
  added: readonly AddedPlace[]
  allBusinesses: readonly (BusinessT | AddedPlace)[]
}) {
  const [reviews] = useReviews()

  return (
    <section className="">
      <div className="bg-neutral-100">
        <div className="h-16" />

        <header className="">
          <h3 className="font-black text-neutral-900 tracking-tight text-2xl text-center leading-tight mb-4">
            Write a review, make <br /> someone's trip
          </h3>

          <div className="h-4" />

          <p className="px-6 text-neutral-700 text-base text-center">
            Your insights help the community discover the best spots across the
            city. Share your experience and stand a chance to win.
          </p>
        </header>

        <div className="h-8" />

        <Dialog.Trigger handle={searchDialogHandle} className="contents">
          <div className="bg-white border border-neutral-400 rounded-s-full rounded-e-full py-3 px-4 mx-6 flex flex-row gap-2">
            <Lucide.Search className="size-5 stroke-neutral-800" />
            <span className="text-sm text-neutral-800">
              What would you like to review?
            </span>
          </div>
        </Dialog.Trigger>

        <div className="px-6">
          <>
            <div className="h-12" />
            <h3 className="tracking-tight text-neutral-800 text-lg font-bold mb-6">
              Added places
            </h3>
            {added.length === 0 ? (
              <Wouter.Link href={`/add-place`}>
                <article className="shadow-md bg-white border border-neutral-400 rounded-md h-32 flex flex-col justify-center items-center gap-1 p-4">
                  <Lucide.Plus className="text-neutral-800 size-5" />
                  <p className="text-sm text-neutral-800 font-medium">
                    Add a place
                  </p>
                </article>
              </Wouter.Link>
            ) : (
              <ul className="grid grid-cols-1 gap-4">
                {added.slice(0, 2).map((business) => {
                  return (
                    <li key={business.id}>
                      <Wouter.Link href={`/write-review/edit/${business.id}`}>
                        <article className="shadow-md bg-white border border-neutral-400 rounded-md h-32 grid grid-cols-[min-content_auto] gap-4 p-4">
                          <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-md overflow-hidden relative">
                            <img
                              src={business.logo}
                              className="size-full absolute top-0 left-0 object-cover object-center"
                            />
                          </div>
                          <div className="flex flex-col py-2 justify-center">
                            <h3 className="mb-2 text-neutral-800 tracking-tight leading-tight font-medium">
                              {business.name}
                            </h3>
                            <p className="mb-0 text-sm text-neutral-700 line-clamp-1">
                              {business.street}
                            </p>
                            <p className="text-sm text-neutral-700">
                              {business.town}, {business.city}
                            </p>
                          </div>
                        </article>
                      </Wouter.Link>
                    </li>
                  )
                })}
              </ul>
            )}
            <div className="h-4" />
          </>
        </div>

        <div className="h-8" />
      </div>

      <div className="h-16" />

      <div className="p-6 mx-6 border border-neutral-200 rounded-md">
        {recents.length !== 0 && (
          <>
            <h3 className="tracking-tight text-neutral-800 text-lg font-bold mb-6">
              Review your recents
            </h3>
            <ul className="grid grid-cols-1 gap-6">
              {recents.map((business) => {
                return (
                  <li key={business.id}>
                    <Wouter.Link href={`/write-review/edit/${business.id}`}>
                      <article className="h-20 grid grid-cols-[min-content_auto] gap-4">
                        <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-sm overflow-hidden relative">
                          <img
                            src={business.logo}
                            className="size-full absolute top-0 left-0 object-cover object-center"
                          />
                        </div>
                        <div className="flex flex-col py-2 justify-center">
                          <h3 className="mb-1 text-neutral-800 tracking-tight leading-tight font-medium">
                            {business.name}
                          </h3>
                          <p className="mb-0 text-xs text-neutral-700 line-clamp-1">
                            {business.street}
                          </p>
                          <p className="text-xs text-neutral-700">
                            {business.town}, {business.city}
                          </p>
                        </div>
                      </article>
                    </Wouter.Link>
                  </li>
                )
              })}
            </ul>
            <div className="h-4" />
          </>
        )}
      </div>

      <div className="h-16" />

      {0 < reviews.length && (
        <div className="px-6">
          <h3 className="tracking-tight text-neutral-800 text-lg font-bold mb-6">
            Your reviews
          </h3>

          <ul className="flex flex-col">
            {reviews.map((review) => {
              const business = allBusinesses.find(
                (b) => b.id === review.businessId,
              )
              if (!business) return null

              console.log(review.date)

              const date =
                review.date !== undefined && review.date !== ""
                  ? Temporal.PlainYearMonth.from(
                      review.date.replaceAll('"', ""),
                    )
                  : undefined

              return (
                <li key={review.id}>
                  <div className="flex flex-col">
                    <BusinessCard business={business as BusinessT} />

                    <div className="h-4" />

                    <ul className="flex flex-row gap-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <li key={i}>
                          <Lucide.Star
                            className={`size-4 stroke-neutral-800 ${
                              i < (review.rating ?? 0)
                                ? "fill-secondary"
                                : "fill-white"
                            }`}
                          />
                        </li>
                      ))}
                    </ul>

                    <div className="h-4" />

                    <h3 className="text-neutral-800 tracking-tight leading-tight font-semibold">
                      {review.title}
                    </h3>

                    <div className="h-2" />

                    {date !== undefined && (
                      <p className="text-neutral-700 text-sm">
                        {date.toLocaleString("en-US", {
                          calendar: date.calendarId,
                          year: "numeric",
                          month: "long",
                        })}
                      </p>
                    )}

                    <div className="h-2" />

                    <p className="text-neutral-700 text-sm">{review.review}</p>

                    <div className="h-12" />
                    <div className="h-px bg-neutral-200" />
                    <div className="h-12" />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
      <div className="h-16" />
    </section>
  )
}

function BusinessCard({ business }: { business: BusinessT }) {
  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

  return (
    <div className="grid grid-cols-[76px_auto] gap-4">
      <div className="bg-neutral-50 rounded-full relative overflow-hidden aspect-square border border-neutral-800">
        <img
          src={business.logo}
          alt={business.name}
          className="object-cover object-center top-0 left-0 size-full"
        />
      </div>

      <div className="py-2 flex flex-col justify-center gap-1.5">
        <div className="flex gap-0.5 items-center">
          <CategoryIcon className="shrink-0 size-3 stroke-neutral-700" />
          <p className="leading-none text-xs font-medium text-neutral-700">
            {business.category}
          </p>
        </div>
        <p className="text-lg text-neutral-800 font-semibold line-clamp-2 leading-tight tracking-tight">
          {business.name}
        </p>

        <div className="flex gap-0.5 items-center">
          <Lucide.MapPinned className="shrink-0 size-3 stroke-neutral-700" />
          <p className="leading-none text-xs font-medium text-neutral-700 whitespace-nowrap">
            {business.town}, {business.city}
          </p>
        </div>
      </div>
    </div>
  )
}
