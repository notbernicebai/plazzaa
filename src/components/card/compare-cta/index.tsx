import * as Wouter from "wouter"
import { useEnvUnsafe } from "@/stores/env"
import { analytics } from "@/api/analytics"

export function CompareCta() {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <Wouter.Link
      onClick={() => {
        analytics.trackEvent("#OffersCtaClicked")
      }}
      href="/search/results"
    >
      <div className="rounded-xl p-4 border border-blue-100 bg-blue-50 w-80 shadow-sm h-full flex items-center">
        <div className="flex gap-1 items-center">
          <div className="grow">
            <h3 className="font-sora font-medium text-neutral-700 leading-none">
              Compare <br />
              Businesses
            </h3>

            <div className="h-2" />

            <p className="font-sora text-neutral-400 text-xs">
              Select up to 4 businesses to compare prices, menu, ratings and
              more. Make informed decisions with side by side comparisons.
            </p>
          </div>

          <div className="shrink-0 flex justify-center items-center size-20 self-center">
            <img
              src={`${APP_ROOT}/images/compare-cta-graphic.png`}
              alt="see our offers"
              className="size-20 object-cover"
            />
          </div>
        </div>
      </div>
    </Wouter.Link>
  )
}
