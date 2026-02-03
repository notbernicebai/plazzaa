import * as Wouter from "wouter"

import { useEnvUnsafe } from "@/stores/env"
import { Badge } from "@/components/badge"

export function RecommendationsCta() {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <Wouter.Link href="/recommendations">
      <div className="rounded-xl p-4 border border-neutral-100 bg-[#fffbed] w-80">
        <div className="flex gap-1">
          <div className="grow">
            <h3 className="font-sora font-semibold text-neutral-700 leading-none">
              Need a <br />
              recommendation?
            </h3>

            <div className="h-2" />

            <p className="font-sora text-neutral-400 text-xs">
              Tell us a few things like your mood, budget and vibe - we’ll
              suggest the perfect spot.
            </p>
          </div>

          <div className="shrink-0 flex justify-center items-center">
            <img
              src={`${APP_ROOT}/images/recommendations-card-graphic.png`}
              alt="thumbs up"
              className="size-24 object-cover"
            />
          </div>
        </div>

        <div className="h-2" />

        <div className="w-min">
          <Badge color="yellow" size="md">
            Get a recommendation
          </Badge>
        </div>
      </div>
    </Wouter.Link>
  )
}
