import * as Wouter from "wouter"

import { Chip } from "@/components/chip"

export function OffersCta() {
  return (
    <Wouter.Link href="/offers-marketplace/all">
      <article className="rounded-xl p-4 border border-neutral-200 bg-white w-72 flex flex-col gap-3">
        <div className="flex justify-center items-center basis-1/3">
          <img
            src="/graphics/dafjrzhb.png"
            alt="special offers and deals"
            className="h-28 object-cover rounded-2xl"
          />
        </div>

        <header className="flex flex-col gap-2 basis-2/3 items-center text-center">
          <h3 className="capitalize font-sora font-medium text-neutral-600 leading-none">
            hot deals in town
          </h3>

          <p className="font-sora text-neutral-400 text-sm">
            From restaurants to spas &mdash; enjoy special offers happening near
            you right now.
          </p>

          <div className="" />

          <Chip color="plain" size="sm" fill="dark">
            <span className="px-2">See Offers</span>
          </Chip>
        </header>
      </article>
    </Wouter.Link>
  )
}
