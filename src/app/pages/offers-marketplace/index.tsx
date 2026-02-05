import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

import { Search } from "@/components/_pages/offers-marketplace/search-bar"
import { FeaturedOffer } from "@/components/_pages/offers-marketplace/featured-offer"
import { Navigation } from "@/components/_pages/offers-marketplace/navigation"

import { OffersList } from "@/components/_pages/offers-marketplace/offers-list"

export function OffersMarketplace() {
  return (
    <section className="min-h-screen flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <div className="grow flex flex-col gap-6 p-4">
        <header>
          <h1 className="text-center text-neutral-600 text-xl font-semibold">
            Special Offer Deals
          </h1>
        </header>

        <FeaturedOffer />
        <Search />
        <Navigation />
        <OffersList />
      </div>
    </section>
  )
}
