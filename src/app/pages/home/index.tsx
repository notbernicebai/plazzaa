import { ScrollArea } from "@base-ui/react/scroll-area"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RemoteData from "@/lib/remote-data"

import { useBusinesses } from "@/features/business/stores"

import { ICONS } from "@/config"

import { Page } from "@/components/page"

import guides from "@/data/guides.json"
import { formatRating } from "@/utils/business"
import { useOffers, useOffersFromBusiness } from "@/stores/special-offers"
import type { SpecialOffer as OfferT } from "@/types/special-offer"
import { useCity } from "@/stores/city"
import { analytics } from "@/api/analytics"
import { isOfferNotExpired } from "@/utils/offer"
import { useSavedBusinesses } from "@/stores/user/saved/business"
import type { BusinessT } from "@/types/business"
import * as Icons from "@/assets/icons"
import { useToken } from "@/stores/token"
import { useStore } from "@/stores/user/store"
import { getRecommendedSettingsFromStore } from "@/utils/recommendations"

export function Home() {
  return (
    <Page>
      <main>
        <div className="h-8" />

        <RecommendationsCta />

        <div className="h-8" />

        <ShareExeperience />

        <div className="h-16" />

        <BusinessesPreview />

        <SavedBusinesses />

        <div className="h-10" />

        <FindThingsToDo />

        <div className="h-10" />

        <AccessExclusiveOffers />

        <div className="h-10" />

        <AddPlace2 />

        <div className="h-12" />

        <Guides />
      </main>
    </Page>
  )
}

function ShareExeperience() {
  const formatter = new Intl.NumberFormat(undefined, {
    currencyDisplay: "symbol",
    currency: "NGN",
    style: "currency",
    minimumFractionDigits: 0,
  })

  return (
    <section className="px-6">
      <div className="flex flex-col bg-neutral-900 rounded-lg gap-4 py-6">
        <div className="grow py-4 px-6">
          <div className="relative bg-neutral-50 overflow-hidden w-4/5 mx-auto">
            <img
              src={"/images/share-your-experience-asset.png"}
              className="bg-neutral-900 size-full object-center object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col mb-4 px-4">
          <p className="mb-4 text-white/90 text-base text-center font-medium leading-6">
            Write a review about your recent outing and stand a chance to win{" "}
            {formatter.format(20000)}!
          </p>
          <Wouter.Link
            href="/write-review"
            className="text-xs whitespace-nowrap bg-secondary py-3 px-5 font-bold text-neutral-800 w-min rounded-s-full rounded-e-full mx-auto"
            onClick={() => {
              const eventName = "#ShareExperienceCtaClicked"
              analytics.track(eventName, {}, () => {
                console.log("tracking event", eventName)
              })
            }}
          >
            Review & Win
          </Wouter.Link>
        </div>
      </div>
    </section>
  )
}

function FindThingsToDo() {
  const [city] = useCity()
  return (
    <section className="px-6">
      <header className="mb-6">
        <h3 className="tracking-tight text-neutral-900 text-xl font-black mb-2">
          Find things to do by interest
        </h3>
        <p className="text-sm text-neutral-600">
          Whatever you are looking for, we've got it
        </p>
      </header>

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
          <ScrollArea.Content className="flex flex-row gap-2">
            {["Food", "Activities", "Beauty", "Stays", "Nightlife"].map(
              (category) => {
                return (
                  <Wouter.Link
                    href={`/discover/${city}/categories/${category}`}
                    key={category}
                  >
                    <article className="snap-start w-60 rounded-xl">
                      <div className="relative h-64 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden mb-2">
                        <img
                          alt={`Find businesses about ${category}`}
                          src={`/images/categories/${category.toLowerCase()}.jpg`}
                          className="size-full object-center object-cover absolute top-0 left-0"
                        />

                        <div className="bg-linear-to-b from-black/0 from-50% to-black absolute top-0 left-0 size-full" />

                        <header className="absolute bottom-0 left-0 p-2">
                          <h3 className="text-xl text-white font-bold capitalize">
                            {category}
                          </h3>
                        </header>
                      </div>
                    </article>
                  </Wouter.Link>
                )
              },
            )}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  )
}

function BusinessesPreview() {
  const [token] = useToken()

  if (token === null) {
    return <DiscoverLocalBusinesses />
  }

  return <RecommendedBusinesses />
}

function RecommendedBusinesses() {
  const businesses = useBusinesses()

  const [store] = useStore()

  const recommendedSettings = RemoteData.map(
    store,
    getRecommendedSettingsFromStore,
  )

  const recommendedBusinesses = RemoteData.bind(
    recommendedSettings,
    (settings) => {
      if (settings === null) return RemoteData.of(null)

      return RemoteData.bind(businesses, (businesses) => {
        const filtered = businesses
          .filter((b) => b.city === settings.city)
          .filter((b) => {
            return b.tags.some((tag) => settings.tags.includes(tag))
          })

        return RemoteData.of(filtered)
      })
    },
  )

  const hasCompletedOnboarding = RemoteData.map(store, (store) => {
    const completionStatus = store["user:onboarding:v0.0.0:completion_status"]
    return completionStatus === "1"
  })

  const data = RemoteData.bind(recommendedBusinesses, (businesses) => {
    return RemoteData.bind(hasCompletedOnboarding, (hasCompletedOnboarding) => {
      return RemoteData.of({
        hasCompletedOnboarding,
        businesses,
      })
    })
  })

  return (
    <section className="px-6">
      <header className="mb-6">
        <Wouter.Link
          href="/user/my-plazzaa/recommendations"
          className="contents"
        >
          <div className="flex justify-between gap-0 items-start mb-6">
            <header className="">
              <h3 className="tracking-tight text-neutral-900 text-xl font-black mb-2">
                Recommended for you
              </h3>

              <p className="text-sm text-neutral-600">
                Handpicked spots tailored to you
              </p>
            </header>

            <div className="shrink-0 mt-2 size-7 rounded-full flex items-center justify-center border border-neutral-600">
              <Lucide.ArrowRight className="shrink-0 size-5 stroke-neutral-700" />
            </div>
          </div>
        </Wouter.Link>
      </header>

      {RemoteData.fold3Unsafe(data, {
        onNone: () => {
          return (
            <div className="flex items-center justify-center py-8">
              <Lucide.Loader2 className="animate-spin size-6 stroke-neutral-400" />
            </div>
          )
        },
        onSuccess: ({ businesses, hasCompletedOnboarding }) => {
          if (hasCompletedOnboarding && businesses !== null) {
            return (
              <ScrollArea.Root className="">
                <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
                  <ScrollArea.Content className="flex flex-row gap-2">
                    {businesses.slice(0, 6).map((business) => (
                      <BusinessCard key={business.id} business={business} />
                    ))}
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
              </ScrollArea.Root>
            )
          }

          if (!hasCompletedOnboarding) {
            return (
              <article className="flex flex-col items-center justify-center bg-neutral-50 rounded-lg border border-neutral-200 px-4 py-8 mx-0">
                <Lucide.Sparkles className="size-8 stroke-secondary mb-3" />
                <h4 className="text-neutral-900 font-bold mb-2">
                  Unlock Recommendations
                </h4>
                <p className="text-sm text-neutral-600 text-center mb-6">
                  Complete your profile onboarding so we can start curating
                  personalized spots just for you.
                </p>
                <Wouter.Link
                  href="/user/onboarding/step-1"
                  className="bg-neutral-900 px-6 py-2.5 rounded-full text-white text-xs font-semibold"
                >
                  Complete Onboarding
                </Wouter.Link>
              </article>
            )
          }

          return undefined
        },
      })}
    </section>
  )
}

function DiscoverLocalBusinesses() {
  const [city] = useCity()
  const businesses = useBusinesses()

  return (
    <section className="px-6">
      <header className="mb-6">
        <h3 className="tracking-tight text-neutral-900 text-xl font-black mb-2">
          Discover local businesses
        </h3>
        <p className="text-sm text-neutral-600">
          Find hidden spots and gems in your area
        </p>
      </header>

      {RemoteData.fold3Unsafe(businesses, {
        onNone: () => {
          // places better loading ui here
          return undefined
        },
        onSuccess: (businesses) => {
          const inCity = businesses.filter((business) => business.city === city)
          const picksInCity = inCity
          {
            /* .filter((business) => */
          }
          {
            /*   business.tags.includes("Plazzaa Picks"), */
          }
          {
            /* ) */
          }

          return (
            <ScrollArea.Root className="">
              <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
                <ScrollArea.Content className="flex flex-row gap-2">
                  {(picksInCity.length === 0 ? inCity : picksInCity)
                    .slice(0, 12)
                    .map((business) => (
                      <BusinessCard business={business} />
                    ))}
                </ScrollArea.Content>
              </ScrollArea.Viewport>
            </ScrollArea.Root>
          )
        },
      })}
    </section>
  )
}

function AccessExclusiveOffers() {
  const offers = useOffers()
  const [city] = useCity()

  const active = RemoteData.map(offers, (offers) => {
    return offers.filter(
      (o) => o.offeredBy?.city === city && isOfferNotExpired(o),
    )
  })

  return RemoteData.fold3Unsafe(active, {
    onNone: () => <></>,
    onSuccess: (offers) => {
      if (offers.length === 0) return undefined

      return (
        <section className="px-6">
          <Wouter.Link href="/offers-marketplace/all" className="contents">
            <div className="flex justify-between gap-0 items-start mb-6">
              <header className="">
                <h3 className="tracking-tight text-neutral-900 text-xl font-black mb-2">
                  Access Exclusive offers
                </h3>

                <p className="text-sm text-neutral-600">
                  Special prices and added perks in Lagos
                </p>
              </header>

              <div className="mt-2 size-7 rounded-full flex items-center justify-center border border-neutral-600">
                <Lucide.ArrowRight className="size-5 stroke-neutral-700" />
              </div>
            </div>
          </Wouter.Link>

          <ScrollArea.Root className="">
            <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
              <ScrollArea.Content
                render={<ul />}
                className="flex flex-row gap-2"
              >
                {offers.map((offer) => (
                  <li key={offer.id}>
                    <Wouter.Link href={`offers-marketplace/offer/${offer.id}`}>
                      <OfferCard offer={offer} />
                    </Wouter.Link>
                  </li>
                ))}
              </ScrollArea.Content>
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>
      )
    },
  })
}

function Guides() {
  const [guide] = guides

  if (guide === undefined) {
    return undefined
  }

  return (
    <section className="bg-neutral-50 px-6 py-8">
      <div className="flex flex-row items-center gap-1">
        {/* <Lucide.AtSign className="size-4 text-neutral-800" /> */}
        <a
          href="https://theplazzaaguide.com"
          target="_blank"
          className="tracking-tight text-sm text-neutral-800 border-b border-neutral-800"
        >
          @theplazzaaguide
        </a>
      </div>

      <div className="grid grid-cols-[55fr_45fr] mt-6 mb-4 gap-1">
        <div className="relative aspect-[0.7] overflow-hidden rounded-md">
          <img
            src={guide.image[0]}
            className="size-full object-center object-cover absolute top-0 left-0"
          />
        </div>

        <div className="grid grid-rows-2 gap-1">
          <div className="relative overflow-hidden rounded-md">
            <img
              src={guide.image[1]}
              className="size-full object-center object-cover absolute top-0 left-0"
            />
          </div>
          <div className="relative overflow-hidden rounded-md">
            <img
              src={guide.image[2]}
              className="size-full object-center object-cover absolute top-0 left-0"
            />
          </div>
        </div>
      </div>

      <header className="mb-2">
        <h3 className="tracking-tight text-2xl font-bold text-neutral-900 mb-1">
          {guide.title}
        </h3>

        <p className="text-base text-neutral-800 font-semibold">
          {guide.subtitle}
        </p>
      </header>

      <p className="text-neutral-700 text-sm leading-relaxed mb-6">
        {guide.description}
      </p>

      <a
        href={guide.url}
        target="_blank"
        className="text-sm whitespace-nowrap bg-neutral-900 py-3 px-6 font-semibold text-white w-min rounded-s-full rounded-e-full mx-auto"
      >
        Read more
      </a>
    </section>
  )
}

function OfferCard({ offer }: { offer: OfferT }) {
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
      className="snap-start h-112 w-72 flex flex-col rounded-lg"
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
          <h3 className="text-base text-neutral-900 font-bold line-clamp-1 leading-none">
            {offer.name}
          </h3>

          <div className="h-1" />

          <p className="text-sm text-neutral-800 font-normal line-clamp-1">
            from <span className="font-medium">{offer.offeredBy.name}</span>
          </p>

          <div className="h-2" />

          <p className="text-sm font-normal text-neutral-700 line-clamp-3">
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
                <p
                  key={day}
                  className="bg-neutral-100 rounded-xs p-1 leading-none text-xs font-medium text-neutral-700 capitalize"
                >
                  {mapping[day]}
                </p>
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

function AddPlace2() {
  return (
    <section className="px-6">
      <Wouter.Link href="/add-place">
        <article className="relative bg-neutral-50 border border-neutral-200 h-140 rounded-md overflow-hidden">
          <img
            src="/images/categories/nightlife.jpg"
            className="absolute top-0 left-0 object-cover object-center size-full"
          />
          <div className="absolute top-0 left-0 size-full bg-linear-to-b from-black/0 from-20% to-black/80" />

          <div className="px-4 py-6 absolute bottom-0 w-full">
            <h3 className="text-white font-bold tracking-tight leading-none text-4xl mb-2">
              Found a <br />
              hidden gem?
            </h3>
            <p className="text-white/90 mb-4">
              Help others discover your favourite local gems by adding them to
              Plazzaa.
            </p>
            <button className="text-sm whitespace-nowrap bg-white py-3 px-6 font-semibold text-neutral-800 w-min rounded-s-full rounded-e-full mx-auto">
              Add a place
            </button>
          </div>
        </article>
      </Wouter.Link>
    </section>
  )
}

function RecommendationsCta() {
  const [city] = useCity()

  return (
    <div className="px-6">
      <div className="gap-6 bg-secondary/40 rounded-md overflow-hidden grid grid-cols-[35fr_65fr] px-3 py-4">
        <div className="relative">
          <img
            className="shadow-lg shadow-neutral-400 absolute size-full top-0 left-0 object-center object-cover rounded-md -rotate-5"
            src={`/images/${city.toLowerCase()}.jpg`}
          />
        </div>
        <div className="py-2">
          <p className="font-black tracking-tight leading-none text-neutral-900 text-base">
            Get recommendations
          </p>

          <div className="h-2" />

          <p className="text-xs text-neutral-700 font-medium">
            Answer a few questions and we'll find places across {city} that
            match your vibe and budget
          </p>

          <div className="h-4" />

          <Wouter.Link
            href="/planner"
            className="w-min px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center shadow-md shadow-secondary border border-neutral-600"
            onClick={() => {
              const eventName = "#RecommendationsCtaClicked"
              analytics.track(eventName, {}, () => {
                console.log("tracking event", eventName)
              })
            }}
          >
            <Lucide.Sparkles className="stroke-neutral-800 size-3.5" />
            <span className="whitespace-nowrap text-xs text-neutral-900 font-medium">
              Start here
            </span>
          </Wouter.Link>
        </div>
      </div>
    </div>
  )
}

function SavedBusinesses() {
  const businesses = useBusinesses()
  const savedIds = useSavedBusinesses()

  const savedBusinesses = RemoteData.bind(savedIds, (ids) => {
    return RemoteData.bind(businesses, (businesses) => {
      return RemoteData.of(businesses.filter((b) => ids.includes(b.id)))
    })
  })

  return RemoteData.fold3(savedBusinesses, {
    onNone: () => {
      return undefined
    },
    onFailure: () => {
      return undefined
    },
    onSuccess: (businesses) => {
      return (
        <>
          <div className="h-8" />
          <section className="px-6">
            <Wouter.Link href="/user/my-plazzaa/saved" className="contents">
              <div className="flex justify-between gap-0 items-start mb-6">
                <header className="">
                  <h3 className="tracking-tight text-neutral-900 text-xl font-black mb-2">
                    Your saved spots
                  </h3>

                  <p className="text-sm text-neutral-600">
                    Pick up where you left of &mdash; dive back in
                  </p>
                </header>

                <div className="mt-2 size-7 rounded-full flex items-center justify-center border border-neutral-600">
                  <Lucide.ArrowRight className="size-5 stroke-neutral-700" />
                </div>
              </div>
            </Wouter.Link>

            <ScrollArea.Root className="">
              <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
                <ScrollArea.Content className="flex flex-row gap-2">
                  {businesses.slice(0, 6).map((business) => {
                    return <SavedBusinessCard business={business} />
                  })}
                </ScrollArea.Content>
              </ScrollArea.Viewport>
            </ScrollArea.Root>
          </section>
        </>
      )
    },
  })
}

function SavedBusinessCard({ business }: { business: BusinessT }) {
  const offers = useOffersFromBusiness(business.id)

  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

  return (
    <article
      key={business.id}
      className="flex flex-col snap-start p-0 w-72 h-120 border border-neutral-300 rounded-md overflow-hidden"
    >
      <div className="p-2">
        <div className="relative h-48 rounded-md overflow-hidden">
          <img
            alt={`${business.name}`}
            src={business.logo}
            className="size-full object-center object-cover absolute top-0 left-0"
          />
        </div>
      </div>

      <p className="px-3 text-lg text-neutral-800 font-bold line-clamp-2 leading-tight tracking-tight">
        {business.name}
      </p>

      <div className="h-2" />

      <div className="px-3 flex flex-row items-center gap-2">
        <div className="flex gap-1 items-center">
          <CategoryIcon className="shrink-0 size-4 stroke-neutral-700" />
          <p className="leading-none text-sm font-medium text-neutral-700">
            {business.category}
          </p>
        </div>

        <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

        <div className="flex gap-1 items-center">
          <Lucide.MapPinned className="shrink-0 size-4 stroke-neutral-700" />
          <p className="leading-none text-sm font-medium text-neutral-700 whitespace-nowrap">
            {business.town}, {business.city}
          </p>
        </div>
      </div>

      <div className="h-4" />

      <p className="text-sm text-neutral-700 font-normal line-clamp-4 px-3">
        {business.description}
      </p>

      <div className="h-6" />

      <div className="grow" />

      {RemoteData.fold3(offers, {
        onNone: () => undefined,
        onFailure: () => undefined,
        onSuccess: (offers) => {
          if (offers.length === 0) return undefined

          return (
            <div className="px-3 pb-4 flex">
              <div className="gap-1 flex items-center p-1.5 bg-neutral-100 border border-neutral-200 rounded-sm">
                <Lucide.BadgePercent className="size-4 stroke-primary fill-secondary" />
                <p className="text-xs">Offers available</p>
              </div>
            </div>
          )
        },
      })}

      <div className="h-px bg-neutral-200" />
      {/* <div className="h-4" /> */}

      <div className="flex flex-row gap-1 py-3 px-4">
        <Wouter.Link href={`/business/${business.id}`} className="contents">
          <div className="outline-2 outline-secondary/20 rounded-s-full rounded-e-full border border-neutral-600 px-4 h-9 flex items-center bg-white">
            <div className="text-xs text-neutral-800">View more</div>
          </div>
        </Wouter.Link>

        <div className="grow" />

        <Wouter.Link
          href={`/write-review/edit/${business.id}`}
          className="contents"
        >
          <div className="size-9 rounded-full bg-white flex items-center justify-center border border-neutral-600">
            <Lucide.Pencil className="size-3.5 stroke-neutral-700" />
          </div>
        </Wouter.Link>

        <div className="bg-white size-9 rounded-full flex items-center justify-center border border-neutral-600">
          <Icons.WhatsApp className="size-4 stroke-neutral-700" />
        </div>

        {/* <div className="size-9 rounded-full flex items-center justify-center border border-neutral-600"> */}
        {/*   <Lucide.Heart className="size-4 fill-red-500 stroke-neutral-700" /> */}
        {/* </div> */}
      </div>
    </article>
  )
}

function BusinessCard({ business }: { business: BusinessT }) {
  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

  return (
    <Wouter.Link key={business.id} href={`/business/${business.id}`}>
      <article className="snap-start w-72 rounded-lg border-0 border-neutral-200 p-0">
        <div className="p-0">
          <div className="relative h-48 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden">
            <img
              alt={`${business.name}`}
              src={business.logo}
              className="size-full object-center object-cover absolute top-0 left-0"
            />

            {business.vibes.length !== 0 && (
              <>
                <div className="top-0 lef-0 size-full absolute bg-linear-to-tr from-black/0 from-70% via-80% to-black" />

                <div className="absolute top-0 left-0 w-full flex flex-col justify-end items-end gap-1 p-2">
                  {business.vibes
                    .slice(0, 3)
                    .toSorted((a, b) => b.length - a.length)
                    .map((vibe) => (
                      <p
                        key={vibe}
                        className="text-xxs font-semibold text-white uppercase tracking-widest"
                      >
                        {vibe.toLowerCase()}
                      </p>
                    ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="p-0 pt-2">
          <header className="mb-2 px-1">
            <h3 className="leading-tight text-neutral-800 font-bold text-lg">
              {business.name}
            </h3>

            <div className="h-1" />

            <div className="flex gap-2 items-center">
              <div className="flex flex-row items-center justify-start gap-1">
                <Lucide.Star className="shrink-0 size-4 stroke-neutral-800 fill-secondary" />

                <div className="flex gap-1 items-center border-b-0 border-neutral-600 w-min">
                  <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                    {formatRating(business)}
                  </span>
                </div>
              </div>

              <Lucide.CircleSmall className="size-1.5 stroke-neutral-700 fill-neutral-700" />

              <div className="flex flex-row items-center justify-start gap-1">
                <CategoryIcon className="shrink-0 size-4 stroke-neutral-800" />

                <div className="flex gap-1 items-center border-b-0 border-neutral-600 w-min">
                  <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                    {business.category}
                  </span>
                </div>
              </div>

              <Lucide.CircleSmall className="size-1.5 stroke-neutral-400 fill-neutral-700" />

              <div className="flex flex-row items-center justify-start gap-1">
                <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" />

                <div className="flex gap-1 items-center border-b-0 border-neutral-600">
                  <span className="line-clamp-1 text-neutral-700 font-normal text-sm">
                    {business.town}
                  </span>
                </div>
              </div>

              {/* <div className="flex flex-row items-center justify-start gap-1"> */}
              {/*   <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" /> */}
              {/**/}
              {/*   {!isOpen(business) && ( */}
              {/*     <div className="flex gap-1 items-center border-b-0 border-neutral-600 w-min"> */}
              {/*       <span className="whitespace-nowrap text-red-700 font-normal text-sm"> */}
              {/*         Closed */}
              {/*       </span> */}
              {/*     </div> */}
              {/*   )} */}
              {/**/}
              {/*   {isOpen(business) && ( */}
              {/*     <div className="flex gap-1 items-center border-b-0 border-neutral-600 w-min"> */}
              {/*       <span className="whitespace-nowrap text-green-700 font-normal text-sm"> */}
              {/*         Open */}
              {/*       </span> */}
              {/*     </div> */}
              {/*   )} */}
              {/* </div> */}
            </div>

            {business.averageSpent !== null && (
              <>
                <div className="h-3" />

                <div className="bg-neutral-100 w-min flex items-center gap-1 p-1 rounded-sm">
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
              </>
            )}

            {/* <div className="h-1" /> */}

            {/* <div className="flex gap-1 items-center flex-wrap"> */}
            {/*   <div className="flex flex-row items-center justify-start gap-1"> */}
            {/*     <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" /> */}
            {/**/}
            {/*     <div className="flex gap-1 items-center border-b-0 border-neutral-600"> */}
            {/*       <span className="line-clamp-1 text-neutral-700 font-normal text-sm"> */}
            {/*         {business.town}, {business.city}, */}
            {/*         {business.street.replace(/(,|.)$/, "")}. */}
            {/*       </span> */}
            {/*     </div> */}
            {/*   </div> */}
            {/* </div> */}
          </header>

          {/* <div className="h-px bg-neutral-200 mx-1 mt-4 mb-2" /> */}
          {/**/}
          {/* <p className="mt-4 px-1 mb-2 line-clamp-3 text-xs font-normal text-neutral-600"> */}
          {/*   {business.description} */}
          {/* </p> */}
        </div>
      </article>
    </Wouter.Link>
  )
}

// function SavedBusinessCardWithMenu({ business }: { business: BusinessT }) {
//   const menu = useMenu(business.id)
//   const offers = useOffersFromBusiness(business.id)
//
//   return (
//     <Wouter.Link
//       key={business.id}
//       href={`/business/${business.id}`}
//       className="contents"
//     >
//       <article className="flex flex-col snap-start p-0 w-80 h-120 border border-neutral-300 rounded-md overflow-hidden">
//         <div className="grid grid-cols-[60px_auto] gap-4 p-4">
//           <div className="bg-neutral-50 rounded-full relative overflow-hidden aspect-square border border-neutral-800">
//             <img
//               src={business.logo}
//               alt={business.name}
//               className="object-cover object-center top-0 left-0 size-full"
//             />
//           </div>
//
//           <div className="text-left py-2 flex flex-col justify-center gap-1.5">
//             <p className="text-base text-neutral-800 font-bold line-clamp-2 leading-tight tracking-tight">
//               {business.name}
//             </p>
//             <div className="flex flex-col items-start gap-2">
//               {/* <div className="flex gap-1 items-center"> */}
//               {/*   <CategoryIcon className="shrink-0 size-4 stroke-neutral-700" /> */}
//               {/*   <p className="leading-none text-sm font-medium text-neutral-700"> */}
//               {/*     {business.category} */}
//               {/*   </p> */}
//               {/* </div> */}
//               {/**/}
//               {/* <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" /> */}
//
//               <div className="flex gap-1 items-center">
//                 <Lucide.MapPinned className="shrink-0 size-4 stroke-neutral-700" />
//                 <p className="leading-none text-sm font-medium text-neutral-700 whitespace-nowrap">
//                   {business.town}, {business.city}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//
//         <div className="h-16">
//           <p className="text-sm text-neutral-700 font-normal line-clamp-3 px-4">
//             {business.description}
//           </p>
//         </div>
//
//         <div className="h-6" />
//
//         <div className="px-4 justify-between flex flex-row gap-4 items-center">
//           <div className="flex items-center gap-1">
//             <Lucide.NotepadText className="size-3.5 stroke-neutral-700" />
//             <p className="text-sm font-semibold text-neutral-800">Menu</p>
//           </div>
//           {RemoteData.fold3(menu, {
//             onNone: () => undefined,
//             onFailure: () => undefined,
//             onSuccess: (menu) => {
//               if (menu.length <= 3) return undefined
//
//               return (
//                 <p className="bg-neutral-100 p-1 rounded-sm text-right text-xxs text-neutral-700 w-min whitespace-nowrap ml-auto font-medium">
//                   + {menu.length - 3} items
//                 </p>
//               )
//             },
//           })}
//         </div>
//
//         <div className="px-4">
//           <div className="h-2" />
//           <div className="h-px bg-neutral-200" />
//         </div>
//
//         {RemoteData.fold3(menu, {
//           onNone: () => undefined,
//           onFailure: () => undefined,
//           onSuccess: (menu) => {
//             return (
//               <div className="px-4">
//                 {menu.slice(0, 3).map((item) => {
//                   console.log(item)
//                   const formatter = new Intl.NumberFormat("en-NG", {
//                     style: "currency",
//                     currency: item.priceSpecification.priceCurrency,
//                     currencyDisplay: "narrowSymbol",
//                     roundingMode: "ceil",
//                     roundingIncrement: 1000,
//                     maximumFractionDigits: 0,
//                   })
//
//                   return (
//                     <div>
//                       <div className="py-3 flex flex-row justify-between gap-2">
//                         <p className="text-sm text-neutral-700 font-normal tracking-tight">
//                           {item.name.replace(/(\[Discount\]|\(Discount\))/, "")}
//                         </p>
//
//                         <p className="w-min whitespace-nowrap text-neutral-700 text-xs font-normal h-5 flex items-center">
//                           {formatter.format(item.priceSpecification.price)}
//                         </p>
//                       </div>
//                       <div className="h-px bg-neutral-200" />
//                     </div>
//                   )
//                 })}
//
//                 <div className="h-3" />
//               </div>
//             )
//           },
//         })}
//
//         <div className="grow" />
//
//         {/* <div className="h-px bg-neutral-200" /> */}
//         {/* <div className="h-4" /> */}
//
//         <div className="flex flex-row gap-1 p-4 bg-neutral-50 border-t border-neutral-300">
//           <div className="outline-2 outline-secondary/20 rounded-s-full rounded-e-full border border-neutral-600 px-4 h-9 flex items-center bg-white">
//             <div className="text-xs text-neutral-800">View more</div>
//           </div>
//
//           <div className="grow" />
//
//           <div className="size-9 rounded-full bg-white flex items-center justify-center border border-neutral-600">
//             <Lucide.Pencil className="size-3.5 stroke-neutral-700" />
//           </div>
//
//           <div className="bg-white size-9 rounded-full flex items-center justify-center border border-neutral-600">
//             <Lucide.Phone className="size-3.5 stroke-neutral-700" />
//           </div>
//
//           {/* <div className="size-9 rounded-full flex items-center justify-center border border-neutral-600"> */}
//           {/*   <Lucide.Heart className="size-4 fill-red-500 stroke-neutral-700" /> */}
//           {/* </div> */}
//         </div>
//       </article>
//     </Wouter.Link>
//   )
// }
