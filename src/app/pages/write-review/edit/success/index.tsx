import * as React from "react"
import * as Wouter from "wouter"

import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"

import { useBusinesses } from "@/features/business/stores"
import { useAddedPlaces } from "@/stores/added-places"

export function Success() {
  const [params] = Wouter.useSearchParams()
  const businessId = params.get("b")
  const [, setLocation] = Wouter.useLocation()

  const businesses = useBusinesses()
  const [addedPlaces] = useAddedPlaces()

  React.useEffect(() => {
    scrollTo({ behavior: "smooth", top: 0 })
  }, [businessId])

  const data = RemoteData.map(businesses, (businesses) => {
    const target =
      businessId === null
        ? undefined
        : (businesses.find((b) => b.id === businessId) ??
          addedPlaces.find((b) => b.id === businessId))

    return { target }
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
        onSuccess: ({ target }) => {
          if (target === undefined) {
            setLocation(`/write-review`)
            return null
          }

          return (
            <div className="flex flex-col p-6 bg-neutral-50">
              <div className="h-10" />

              <h3 className="font-black text-neutral-800 tracking-tight text-3xl text-center leading-tight mb-4">
                Thank you for <br />
                your review!
              </h3>

              <p className="text-neutral-700 text-base text-center mb-8">
                Your insights help the community discover the best spots
                across the city. We've received your review for{" "}
                <strong>{target.name}</strong>.
              </p>

              <div className="flex justify-center">
                <button
                  onClick={() => {
                    setLocation("/write-review")
                  }}
                  className="text-sm bg-neutral-900 py-3 px-6 font-medium text-white rounded-s-full rounded-e-full w-min whitespace-nowrap"
                >
                  Write another review
                </button>
              </div>

              <div className="h-20" />

              <BusinessPreviewCard business={target} />
            </div>
          )
        },
      })}
    </Page>
  )
}

function BusinessPreviewCard({
  business,
}: {
  business: Record<"name" | "logo" | "town" | "city" | "street", string>
}) {
  return (
    <article className="bg-white border-2 border-neutral-500 rounded-md min-h-34 grid grid-cols-[3fr_7fr] gap-4 p-4">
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
  )
}
