import { ArrowRightIcon } from "lucide-react"
import { Link as WouterLink } from "wouter"

export function CompleteOnboarding() {
  return (
    <WouterLink href="/user/onboarding/step-1">
      <div className="bg-primary/5 border-1 border-primary/10 rounded-xl p-4">
        <h3 className="font-sora font-semibold text-neutral-700 leading-none">
          Complete your <br />
          onboarding
        </h3>
        <div className="h-2" />

        <p className="font-sora text-neutral-400 text-sm">
          So we can always bring what you love to your feed
        </p>

        <div className="h-4" />

        <div className="flex flex-row gap-1 items-center justify-between">
          <p className="font-sora font-semibold text-sm text-neutral-600">
            Get Started
          </p>
          <ArrowRightIcon className="size-4 text-neutral-600" />
        </div>
      </div>
    </WouterLink>
  )
}
