import * as Wouter from "wouter"

import { Chip } from "@/components/chip"

export function RecommendationsCta() {
  return (
    <Wouter.Link href="/recommendations">
      <article className="rounded-xl p-4 border border-neutral-200 bg-white w-72 flex flex-col gap-3">
        <div className="flex justify-center items-center basis-1/3">
          <img
            src="/graphics/ts7gfp-5.png"
            alt="get a recommendation"
            className="h-28 object-cover rounded-2xl"
          />
        </div>

        <header className="flex flex-col gap-2 basis-2/3 items-center text-center">
          <h3 className="capitalize font-sora font-medium text-neutral-600 leading-none">
            get a recommendation
          </h3>

          <p className="font-sora text-neutral-400 text-sm">
            Tell us a few things like your mood, budget and vibe &mdash; we’ll
            suggest the perfect spot.
          </p>

          <div className="" />

          <Chip color="plain" size="sm" fill="dark">
            <span className="px-2">Find A Match</span>
          </Chip>
        </header>
      </article>
    </Wouter.Link>
  )
}
