import { ScrollArea } from "@base-ui/react/scroll-area"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RemoteData from "@/lib/remote-data"

import { useBusinesses } from "@/features/business/stores"

import { ICONS, WEEKDAYS } from "@/config"

import { Page } from "@/components/page"
import * as Logo from "@/components/logo"

import guides from "@/data/guides.json"
import { formatHours, getHours, isOpen } from "@/utils/business"

export function Home() {
  return (
    <Page>
      <main className="flex flex-col gap-6 my-4">
        <PreviewCategoriesCondensed />

        <PlanningCard />

        <ShareExeperience />

        <PreviewCategories />

        <Falconer />

        <Things />

        <Search />
      </main>
    </Page>
  )
}

function PreviewCategoriesCondensed() {
  return (
    <section className="pl-6 relative">
      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
          <ScrollArea.Content
            className="flex flex-row gap-2 mr-6"
            render={<ul></ul>}
          >
            {["Food", "Activities", "Beauty", "Stays", "Nightlife"].map(
              (item) => {
                const Icon = ICONS[item] ?? ICONS["default"]
                return (
                  <li key={item}>
                    <div className="snap-start px-3 py-2 rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-100 bg-neutral-100">
                      <Icon className="stroke-neutral-600 size-5" />
                      <span className="text-sm text-neutral-600 font-bold">
                        {item}
                      </span>
                    </div>
                  </li>
                )
              },
            )}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
      <div className="absolute top-0 right-0 h-full w-8 bg-linear-to-r from-white/0 to-white" />
    </section>
  )
}

function PlanningCard() {
  return (
    <section className="px-6">
      <article className="bg-neutral-50 rounded-xl border border-neutral-400 p-4 shadow-md">
        <div className="relative h-52 rounded-md bg-neutral-50 overflow-hidden mb-4">
          <img
            src={"/images/lagos.jpg"}
            className="size-full object-center object-cover absolute top-0 left-0"
          />
        </div>

        <h2 className="text-neutral-800 text-xl font-semibold mb-2">
          Planning something in <span className="">Lagos</span>?
        </h2>

        <p className="mb-6 text-base text-neutral-600 font-medium">
          Pick your vibe, budget, and group size. We’ll find and compare the
          best spots across Lagos for you.
        </p>

        <div className="bg-black py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center">
          <span className="text-base text-white font-bold">Let's Explore</span>
        </div>
      </article>
    </section>
  )
}

function ShareExperienceCondensed() {
  return (
    <section className="px-6">
      <article className="">
        <div className="border-0 border-neutral-400 rounded-xl p-6 bg-secondary">
          <p className="mb-6 text-base text-neutral-800 font-semibold">
            Write a review about your recent outing and stand a chance to win
            exciting rewards!
          </p>

          <button className="w-full bg-white py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center">
            <span className="text-base text-neutral-800 font-bold">
              Share Your Experience
            </span>
          </button>
        </div>
      </article>
    </section>
  )
}

function ShareExeperience() {
  return (
    <section className="px-6 mt-2 mb-6">
      <div className="flex flex-col bg-neutral-900 rounded-xl gap-4 py-6">
        <div className="grow py-4 px-6">
          <div className="mb-4 relative bg-neutral-50 overflow-hidden">
            <img
              src={"/images/share-your-experience-asset.png"}
              className="bg-neutral-900 size-full object-center object-contain"
            />
          </div>

          <div className="relative rounded-md bg-neutral-900 overflow-hidden">
            <img
              src={"/images/share-your-experience-assets/image-grid-one.png"}
              className="size-full object-center object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col mb-4 px-4">
          <p className="mb-4 text-white/90 text-lg text-center font-medium leading-6">
            Write a review about your recent outing and stand a chance to win!
          </p>
          <button className="text-sm whitespace-nowrap bg-secondary py-4 px-6 font-bold text-neutral-800 w-min rounded-s-full rounded-e-full mx-auto">
            Review & Win
          </button>
        </div>
      </div>
    </section>
  )
}

function PreviewCategories() {
  const businesses = useBusinesses()

  return RemoteData.fold3Unsafe(businesses, {
    onNone: () => <></>,
    onSuccess: (businesses) => {
      return (
        <section className="px-6 my-4">
          <header className="mb-6">
            <h3 className="text-neutral-700 text-xl font-bold mb-2">
              Find things to do by interest
            </h3>
            <p className="text-sm text-neutral-600">
              Whatever you are looking for, we've got it
            </p>
          </header>

          <ScrollArea.Root className="">
            <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
              <ScrollArea.Content className="flex flex-row gap-2">
                {["food", "activities", "beauty", "stays", "nightlife"].map(
                  (category) => {
                    return (
                      <Wouter.Link href={`#`} key={category}>
                        <article className="snap-start w-60 rounded-xl">
                          <div className="relative h-64 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden mb-2">
                            <img
                              alt={`Find businesses about ${category}`}
                              src={`/images/categories/${category}.jpg`}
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
    },
  })
}

function Falconer() {
  const [guide] = guides

  if (guide === undefined) {
    return undefined
  }

  return (
    <section className="bg-neutral-100 p-6">
      <div className="flex flex-row items-center justify-between gap-0 mb-4">
        <a
          href="https://theplazzaaguide.com"
          target="_blank"
          className="underline leading-none text-sm font-semibold text-neutral-800"
        >
          @theplazzaaguide
        </a>

        <div className="flex flex-row gap-1">
          <div className="rounded-full border border-neutral-800 size-3 bg-neutral-800" />
          <div className="rounded-full border border-neutral-300 size-3" />
          <div className="rounded-full border border-neutral-300 size-3" />
        </div>
      </div>

      <div className="relative aspect-[1.2] overflow-hidden mb-6 rounded-md">
        <img
          src={guide.image}
          className="size-full object-center object-cover absolute top-0 left-0"
        />
      </div>

      <header className="mb-2">
        <h1 className="text-2xl font-bold text-neutral-800 mb-1">
          {guide.title}
        </h1>

        <p className="text-base text-neutral-700 font-semibold">
          {guide.subtitle}
        </p>
      </header>

      <p className="text-neutral-600 text-sm leading-relaxed mb-4">
        {guide.description}
      </p>

      <button className="text-sm whitespace-nowrap bg-neutral-800 py-3 px-6 font-bold text-white w-min rounded-s-full rounded-e-full mx-auto">
        Read more
      </button>
    </section>
  )
}

function Things() {
  const businesses = useBusinesses()

  return RemoteData.fold3Unsafe(businesses, {
    onNone: () => <></>,
    onSuccess: (businesses) => {
      return (
        <section className="px-6 my-4">
          <header className="mb-6">
            <h3 className="text-neutral-700 text-xl font-bold mb-2">
              Discover local businesses
            </h3>
            <p className="text-sm text-neutral-600">
              Turning and turning in the widening gyre
            </p>
          </header>

          <ScrollArea.Root className="">
            <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
              <ScrollArea.Content className="flex flex-row gap-2">
                {businesses
                  .filter((business) => business.city === "Lagos")
                  .slice(10)
                  .map((business) => {
                    const Icon = ICONS[business.category] ?? ICONS["default"]

                    const formatRating = new Intl.NumberFormat("en-NG", {
                      maximumFractionDigits: 1,
                      minimumFractionDigits: 1,
                    })

                    return (
                      <Wouter.Link
                        key={business.id}
                        href={`/business/${business.id}`}
                      >
                        <article className="snap-start w-72 rounded-lg border border-neutral-200">
                          <div className="p-2">
                            <div className="relative h-48 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden">
                              <img
                                alt={`${business.name}`}
                                src={business.logo}
                                className="size-full object-center object-cover absolute top-0 left-0"
                              />

                              <div className="absolute top-2 right-2 flex flex-row gap-1.5 items-center justify-center">
                                <button className="size-9 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                                  <Lucide.Heart className="stroke-neutral-700 size-5 fill-white" />
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="p-2 pt-0">
                            <header className="mb-2 px-1">
                              <div className="flex flex-row items-center gap-1 mb-1">
                                <div className="flex gap-0.5 items-center">
                                  <Icon className="shrink-0 size-3 stroke-neutral-700" />
                                  <p className="leading-none text-xs font-medium text-neutral-700">
                                    {business.category}
                                  </p>
                                </div>

                                <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

                                <div className="flex gap-0.5 items-center">
                                  <Lucide.MapPinned className="shrink-0 size-3 stroke-neutral-700" />
                                  <p className="leading-none text-xs font-medium text-neutral-700 whitespace-nowrap">
                                    {business.town}
                                  </p>
                                </div>
                              </div>

                              <h3 className="text-base text-neutral-700 font-bold mb-1 line-clamp-1">
                                {business.name}
                              </h3>

                              <div className="flex gap-1 justify-start items-center">
                                <div className="flex gap-0.5 items-center">
                                  <Lucide.Clock className="size-3 stroke-neutral-700" />

                                  {isOpen(business) && (
                                    <p className="leading-none text-xs text-green-600 font-medium">
                                      Open
                                    </p>
                                  )}

                                  {!isOpen(business) && (
                                    <p className="leadning-none text-xs text-red-600 font-medium">
                                      Closed
                                    </p>
                                  )}
                                </div>

                                <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

                                <div className="flex gap-1 items-center">
                                  <p className="leading-none text-xs font-semibold text-neutral-800">
                                    {formatRating.format(business.rating)}
                                  </p>

                                  <ul className="flex flex-row gap-0.5">
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-white" />
                                    </li>
                                    <li>
                                      <Lucide.Star className="size-3 stroke-neutral-800 fill-white" />
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </header>

                            <div className="h-px bg-neutral-200 mt-4 mb-2" />

                            <p className="leading-relaxed text-xs text-neutral-600 line-clamp-2 p-2 mb-2">
                              {business.description}
                            </p>
                          </div>
                        </article>
                      </Wouter.Link>
                    )
                  })}
              </ScrollArea.Content>
            </ScrollArea.Viewport>
          </ScrollArea.Root>
        </section>
      )
    },
  })
}

function Search() {
  return (
    <section className="px-6">
      <article className="bg-neutral-50 rounded-xl border border-neutral-200 px-4 py-6">
        <div className="flex items-center gap-2 border-b border-neutral-200 pb-4 mb-4">
          <Lucide.Search className="size-5 stroke-neutral-800" />
          <p className="text-neutral-400 text-sm line-clamp-1">
            Find places to go, things to do, cafes, hotels...
          </p>
        </div>

        <div>
          <div className="w-full bg-secondary py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-400 justify-center">
            <span className="text-sm text-neutral-800 font-bold">Search</span>
          </div>
        </div>
      </article>
    </section>
  )
}
