import * as Wouter from "wouter"
import { Badge } from "@/components/badge"
import { useEnvUnsafe } from "@/stores/env"
import { analytics } from "@/api/analytics"

export function OffersCta() {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <Wouter.Link
      onClick={() => {
        analytics.trackEvent("#OffersCtaClicked")
      }}
      href="/offers-marketplace/all"
    >
      <div className="rounded-xl p-4 border-0 border-neutral-100 bg-neutral-50 w-80 shadow-sm h-full">
        <div className="flex gap-1">
          <div className="grow">
            <h3 className="font-sora font-medium text-neutral-700 leading-none">
              Hot Deals <br />
              in Town
            </h3>

            <div className="h-2" />

            <p className="font-sora text-neutral-400 text-xs">
              From restaurants to spas — enjoy special offers happening near you
              right now.
            </p>
          </div>

          <div className="shrink-0 flex justify-center items-center">
            <img
              src={`${APP_ROOT}/images/offers-cta-graphic.jpg`}
              alt="see our offers"
              className="size-20 object-cover"
            />
          </div>
        </div>

        <div className="h-4" />

        <div className="w-min">
          <Badge color="black" size="md">
            See Offers
          </Badge>
        </div>
      </div>
    </Wouter.Link>
  )
}
