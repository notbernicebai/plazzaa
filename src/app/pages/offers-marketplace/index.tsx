import * as Wouter from "wouter"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

import { FeaturedOffer } from "@/components/_pages/offers-marketplace/featured-offer"

import { OffersList } from "@/components/_pages/offers-marketplace/offers-list"
import { Navigation } from "@/components/_pages/offers-marketplace/navigation"
import { Search } from "@/components/_pages/offers-marketplace/search-bar"
import { useToken } from "@/stores/token"

export function OffersMarketplace() {
  const [token] = useToken()

  if (token === null) {
    return (
      <Wouter.Redirect
        to="/auth/sign-in?redirect=/offers-marketplace/all"
        replace
      />
    )
  }

  return (
    <section className="min-h-svh flex flex-col">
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
