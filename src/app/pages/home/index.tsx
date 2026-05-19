import { ScrollArea } from "@base-ui/react/scroll-area"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as RemoteData from "@/lib/remote-data"

import { useBusinesses } from "@/features/business/stores"

import { ICONS } from "@/config"

import { Page } from "@/components/page"

import guides from "@/data/guides.json"
import { isOpen } from "@/utils/business"
import { useOffers } from "@/stores/special-offers"
import { searchDialogHandle } from "@/components/search"
import type { SpecialOffer as OfferT } from "@/types/special-offer"
import { Dialog } from "@base-ui/react/dialog"
import { useCity } from "@/stores/city"
import { useToken } from "@/stores/token"

export function Home() {
  return (
    <Page>
      <main>
        <div className="h-8" />

        <h1 className="text-center text-3xl font-black text-neutral-900 tracking-tight">
          Where to next?
        </h1>

        <div className="h-4" />

        <PreviewCategoriesCondensed />

        <div className="h-4" />

        <Search />

        <div className="h-8" />

        <Planning />

        <div className="h-8" />

        <ShareExeperience />

        <div className="h-16" />

        <DiscoverLocalBusinesses />

        <div className="h-10" />

        <FindThingsToDo />

        {/* <div className="h-10" /> */}

        {/* <CreateAccount /> */}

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

function PreviewCategoriesCondensed() {
  const [city] = useCity()

  return (
    <section className="pl-6 relative">
      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
          <ScrollArea.Content
            className="flex flex-row gap-6 mr-6"
            render={<ul></ul>}
          >
            {["Food", "Activities", "Beauty", "Stays", "Nightlife"].map(
              (item) => {
                const Icon = ICONS[item] ?? ICONS["default"]
                return (
                  <li key={item}>
                    <Wouter.Link href={`/discover/${city}/categories/${item}`}>
                      <div className="snap-start px-0 py-2 rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center">
                        <Icon className="stroke-neutral-600 size-5" />
                        <span className="text-sm text-neutral-700 font-normal tracking-tight border-b border-neutral-700">
                          {item}
                        </span>
                      </div>
                    </Wouter.Link>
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

function Search() {
  return (
    <section className="px-6">
      <Dialog.Trigger handle={searchDialogHandle}>
        <div className="rounded-xl border border-neutral-400 px-4 py-6 shadow-md">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-4 mb-4">
            <Lucide.Search className="size-5 stroke-neutral-700" />
            <p className="text-left text-sm text-neutral-500 line-clamp-1">
              Find places to go, things to do, cafes, hotels...
            </p>
          </div>

          <div>
            <div className="w-full bg-secondary py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-500 justify-center">
              <span className="text-sm text-neutral-800 font-bold">Search</span>
            </div>
          </div>
        </div>
      </Dialog.Trigger>
    </section>
  )
}

function ShareExeperience() {
  return (
    <section className="px-6">
      <div className="flex flex-col bg-neutral-900 rounded-lg gap-4 py-6">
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
          <Wouter.Link
            href="/write-review"
            className="text-sm whitespace-nowrap bg-secondary py-4 px-6 font-bold text-neutral-800 w-min rounded-s-full rounded-e-full mx-auto"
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

function DiscoverLocalBusinesses() {
  const businesses = useBusinesses()
  const [city] = useCity()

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
        onNone: () => <>loading local picks</>,
        onSuccess: (businesses) => {
          const inCity = businesses.filter((business) => business.city === city)
          const picksInCity = inCity.filter((business) =>
            business.tags.includes("Plazzaa Picks"),
          )

          return (
            <ScrollArea.Root className="">
              <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
                <ScrollArea.Content className="flex flex-row gap-2">
                  {(picksInCity.length === 0 ? inCity : picksInCity)
                    .slice(0, 6)
                    .map((business) => {
                      const CategoryIcon =
                        ICONS[business.category] ?? ICONS["default"]

                      const formatRating = new Intl.NumberFormat("en-NG", {
                        maximumFractionDigits: 1,
                        minimumFractionDigits: 1,
                      })

                      return (
                        <Wouter.Link
                          key={business.id}
                          href={`/business/${business.id}`}
                        >
                          <article className="snap-start w-72 rounded-lg border-0 border-neutral-200 p-0">
                            <div className="p-0">
                              <div className="relative h-48 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden">
                                <img
                                  alt={`${business.name}`}
                                  src={business.logo}
                                  className="size-full object-center object-cover absolute top-0 left-0"
                                />
                              </div>
                            </div>

                            <div className="p-0 pt-2">
                              <header className="mb-2 px-1">
                                <h3 className="leading-tight text-neutral-800 font-bold text-lg">
                                  {business.name}
                                </h3>

                                <div className="h-1" />

                                <div className="flex gap-1 items-center">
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
                                    <Lucide.Star className="shrink-0 size-4 stroke-neutral-800 fill-secondary" />

                                    <div className="flex gap-1 items-center border-b-0 border-neutral-600 w-min">
                                      <span className="whitespace-nowrap text-neutral-700 font-normal text-sm">
                                        4.9
                                      </span>
                                    </div>
                                  </div>

                                  <Lucide.CircleSmall className="size-1.5 stroke-neutral-700 fill-neutral-700" />

                                  <div className="flex flex-row items-center justify-start gap-1">
                                    <Lucide.Clock className="shrink-0 size-4 stroke-neutral-800" />

                                    <div className="flex gap-1 items-center border-b-0 border-neutral-600 w-min">
                                      <span className="whitespace-nowrap text-green-700 font-normal text-sm">
                                        Open
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="h-1" />

                                <div className="flex gap-1 items-center flex-wrap">
                                  <div className="flex flex-row items-center justify-start gap-1">
                                    <Lucide.Building2 className="shrink-0 size-4 stroke-neutral-800" />

                                    <div className="flex gap-1 items-center border-b-0 border-neutral-600">
                                      <span className="line-clamp-1 text-neutral-700 font-normal text-sm">
                                        {business.town}, {business.city},
                                        {business.street.replace(/(,|.)$/, "")}.
                                      </span>
                                    </div>
                                  </div>
                                </div>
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
                    })}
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

  return RemoteData.fold3Unsafe(offers, {
    onNone: () => <></>,
    onSuccess: (offers) => {
      return (
        <section className="px-6">
          <header className="mb-6">
            <h3 className="tracking-tight text-neutral-900 text-xl font-black mb-2">
              Access Exclusive offers
            </h3>
            <p className="text-sm text-neutral-600">
              Special prices and added perks across Lagos
            </p>
          </header>

          <ScrollArea.Root className="">
            <ScrollArea.Viewport className="w-full snap-x snap-mandatory">
              <ScrollArea.Content
                render={<ul />}
                className="flex flex-row gap-2"
              >
                {offers.map((offer) => (
                  <li key={offer.id}>
                    <Wouter.Link href={`offers-marketplace/offer/${offer.id}`}>
                      <OfferCard2 offer={offer} />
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

function CreateAccount() {
  const [token] = useToken()

  if (token !== null) {
    return (
      <section className="px-6">
        <Wouter.Link href="/user/my-plazzaa">
          <article className="bg-neutral-50 border border-neutral-200 rounded-lg grid min-h-72 grid-cols-[140px_auto] overflow-hidden shadow-lg">
            <div className="relative bg-neutral-900 overflow-hidden">
              <img
                src={"/images/man-in-pool.jpg"}
                className="size-full object-center object-cover absolute top-0 left-0"
              />
            </div>

            <div className="flex flex-col justify-center px-4 py-6">
              <div className="mb-6">
                <div className="px-2 py-1 bg-neutral-200/50 text-xs font-medium rounded-sm w-min whitespace-nowrap text-neutral-700">
                  Welcome back
                </div>
              </div>
              <header className="mb-6">
                <h3 className="leading-tight tracking-tight text-neutral-800 text-xl font-bold mb-4">
                  My Plazzaa
                </h3>

                <p className="text-sm text-neutral-800 font-semibold">
                  See saved businesses and personalized recommendations on your
                  My Plazzaa page.
                </p>
              </header>

              <div>
                <button className="mt-auto text-sm whitespace-nowrap bg-white border border-neutral-800 py-2 px-6 font-semibold text-neutral-800 w-min rounded-s-full rounded-e-full mx-auto">
                  View page
                </button>
              </div>
            </div>
          </article>
        </Wouter.Link>
      </section>
    )
  }

  return (
    <section className="px-6">
      <Wouter.Link href="/auth/sign-up">
        <article className="border border-neutral-200 rounded-lg grid min-h-64 grid-cols-[128px_auto] overflow-hidden">
          <div className="relative bg-neutral-900 overflow-hidden">
            <img
              src={"/images/attractive-woman.jpg"}
              className="size-full object-center object-cover absolute top-0 left-0"
            />
          </div>

          <div className="flex flex-col justify-center px-4 py-6">
            <div className="mb-6">
              <div className="px-2 py-1 bg-neutral-200/50 text-xs font-medium rounded-sm w-min whitespace-nowrap text-neutral-700">
                Unlock exclusive offers
              </div>
            </div>
            <header className="mb-6">
              <h3 className="leading-tight tracking-tight text-neutral-800 text-lg font-bold mb-4">
                Create an account
              </h3>

              <p className="text-sm text-neutral-800 font-normal">
                Earn rewards for your reviews and get access to exclusive offers
              </p>
            </header>

            <div>
              <button className="mt-auto text-sm whitespace-nowrap bg-neutral-900 py-2 px-6 font-semibold text-white w-min rounded-s-full rounded-e-full mx-auto">
                Join now
              </button>
            </div>
          </div>
        </article>
      </Wouter.Link>
    </section>
  )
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

// function OfferCard1({ offer }: { offer: OfferT }) {
//   const formatter = {
//     date: new Intl.DateTimeFormat("en-NG", {
//       month: "short",
//       day: "2-digit",
//     }),
//
//     price: new Intl.NumberFormat("en-NG", {
//       style: "currency",
//       currency: offer.originalPrice.priceCurrency,
//       currencyDisplay: "narrowSymbol",
//       roundingMode: "ceil",
//       roundingIncrement: 1000,
//       maximumFractionDigits: 0,
//     }),
//   }
//
//   const Icon = ICONS[offer.offeredBy.category] ?? ICONS["default"]
//
//   return (
//     <article
//       key={offer.id}
//       className="snap-start h-90 w-68 flex flex-col border border-neutral-200 rounded-lg"
//     >
//       <div className="relative h-44 rounded-md rounded-b-none overflow-hidden mb-2">
//         <img
//           alt={`${offer.name}`}
//           src={offer.offeredBy.logo}
//           className="size-full object-center object-cover absolute top-0 left-0"
//         />
//       </div>
//
//       <div className="flex justify-between px-2 mb-2">
//         <div className="flex gap-0.5 items-center">
//           <Icon className="shrink-0 size-3 stroke-neutral-700" />
//           <p className="leading-none text-xs font-medium text-neutral-700">
//             {offer.offeredBy.category}
//           </p>
//         </div>
//
//         <div className="flex gap-0.5 items-center">
//           <Lucide.Calendar className="shrink-0 size-3 stroke-neutral-700" />
//           <p className="leading-none text-xs font-medium text-neutral-700">
//             {offer.startDate && formatter.date.format(offer.startDate)}
//             {offer.endDate && <span> &mdash; </span>}
//             {offer.endDate && formatter.date.format(offer.endDate)}
//           </p>
//         </div>
//       </div>
//
//       <header className="flex flex-col px-2 mt-1 mb-2">
//         <h3 className="text-base text-neutral-800 font-bold line-clamp-1 leading-none">
//           {offer.name}
//         </h3>
//
//         <p className="text-sm font-medium text-neutral-600">
//           {offer.offeredBy.name}
//         </p>
//       </header>
//
//       <p className="px-2 mb-4 line-clamp-3 text-xs font-normal text-neutral-600">
//         {offer.description}
//       </p>
//
//       <div className="grow" />
//
//       <p className="mb-2 px-2 capitalize text-neutral-700 text-sm font-semibold">
//         {formatter.price.format(
//           offer.discountPrice?.price ?? offer.originalPrice.price,
//         )}
//       </p>
//     </article>
//   )
// }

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

  const Icon = ICONS[offer.offeredBy.category] ?? ICONS["default"]

  return (
    <article
      key={offer.id}
      className="snap-start h-104 w-72 flex flex-col rounded-lg"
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

          <div className="flex gap-0.5 items-center">
            <Lucide.Calendar className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700">
              {offer.startDate && formatter.date.format(offer.startDate)}
              {offer.endDate && <span> &mdash; </span>}
              {offer.endDate && formatter.date.format(offer.endDate)}
            </p>
          </div>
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

        {/* <p className="px-2 mb-4 line-clamp-3 text-xs font-normal text-neutral-600"> */}
        {/*   {offer.description} */}
        {/* </p> */}

        <div className="grow h-2" />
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

function Planning() {
  const [city] = useCity()

  return (
    <div className="px-6">
      <div className="gap-6 bg-secondary/40 rounded-md overflow-hidden grid grid-cols-[4fr_6fr] p-4">
        <div className="relative">
          <img
            className="absolute size-full top-0 left-0 object-center object-cover rounded-md -rotate-5"
            src={`/images/${city.toLowerCase()}.jpg`}
          />
        </div>
        <div className="py-2">
          <p className="font-black tracking-tight leading-none text-neutral-900 text-xl">
            Make plans <br /> in {city}
          </p>

          <div className="h-2" />

          <p className="text-sm text-neutral-700 font-medium">
            Answer a few questions and we'll find places across {city} that
            match your vibe and budget
          </p>

          <div className="h-4" />

          <div className="w-min px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center outline outline-secondary border border-neutral-600">
            <Lucide.Sparkles className="stroke-neutral-800 size-3.5" />
            <span className="whitespace-nowrap text-xs text-neutral-900 font-medium">
              Get started
            </span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className="px-6">
      <Wouter.Link href="/recommendations">
        <div className="bg-secondary/40 rounded-lg overflow-hidden">
          <div className="h-48 relative">
            <img
              className="absolute size-full top-0 left-0 object-center object-cover"
              src={`/images/${city.toLowerCase()}.jpg`}
            />
          </div>

          <div className=" px-4 py-2 pb-4">
            <p className="text-lg text-neutral-800 line-clamp-1 tracking-tight font-semibold text-left">
              Planning something in {city}?
            </p>
            {/* </div> */}
            <div className="h-1" />
            <p className="text-left text-sm text-neutral-800 tracking-tight font-normal">
              Answer a few questions and we'll find places across {city} that
              match your vibe and budget
            </p>
            <div className="h-4" />
            <ScrollArea.Root className="relative">
              <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden">
                <ScrollArea.Content
                  className="flex flex-row gap-1"
                  render={<ul></ul>}
                >
                  {[
                    "Birthday",
                    "Date Night",
                    "Outdoor Adventure",
                    "Group Hangout",
                  ].map((item) => {
                    const Icon = ICONS[item] ?? ICONS["default"]
                    return (
                      <li key={item}>
                        <div className="px-4 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-800 outline-1 outline-secondary">
                          <Icon className="stroke-neutral-800 size-5" />
                          <span className="text-sm text-neutral-800 font-normal whitespace-nowrap">
                            {item}
                          </span>
                        </div>
                      </li>
                    )
                  })}
                </ScrollArea.Content>
              </ScrollArea.Viewport>
            </ScrollArea.Root>
          </div>
        </div>
      </Wouter.Link>
    </section>
  )
}
