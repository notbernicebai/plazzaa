import { LinkBadge } from "@/components/link"
import { ArrowRightIcon } from "lucide-react"

import { Link as WouterLink } from "wouter"
import { useEnvUnsafe } from "@/stores/env"

export function Recommendations() {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <div className="rounded-xl p-5 border border-neutral-100 bg-[#fffbed]">
      <div className="flex gap-2">
        <div className="grow">
          <h3 className="font-sora font-semibold text-neutral-700 leading-none">
            Need a <br />
            recommendation?
          </h3>

          <div className="h-2" />

          <p className="font-sora text-neutral-400 text-xxs">
            Tell us a few things like your mood, budget and vibe - we’ll suggest
            the perfect spot.
          </p>
        </div>

        <div className="shrink-0 flex justify-center items-center">
          <img
            src={`${APP_ROOT}/images/thumbs-up-compressed.webp`}
            alt="thumbs up"
            className="size-16"
          />
        </div>
      </div>

      <div className="h-4" />

      <LinkBadge color="yellow" size="md" href="/recommendations">
        Get a recommendation
      </LinkBadge>
    </div>
  )
}

export function RecommendationsMinimal() {
  return (
    <WouterLink href="/recommendations">
      <div className="rounded-xl p-4 border-1 border-neutral-100 bg-[#fffbed]">
        <h3 className="font-sora font-semibold text-neutral-700 leading-none">
          Need a <br />
          recommendation?
        </h3>

        <div className="h-2" />

        <p className="font-sora text-neutral-400 text-sm">
          Tell us what you like, and we'll find the perfect spot.
        </p>

        <div className="h-4" />

        <div className="flex flex-row gap-1 items-center justify-between">
          <p className="font-sora font-semibold text-sm text-neutral-600">
            Find Spots
          </p>
          <ArrowRightIcon className="size-4 text-neutral-600" />
        </div>
      </div>
    </WouterLink>
  )
}
