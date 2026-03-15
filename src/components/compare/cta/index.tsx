import * as Wouter from "wouter"

import { Chip } from "@/components/chip"

export function CompareCta() {
  return (
    <Wouter.Link href="/compare/marketplace">
      <article className="rounded-xl p-4 border border-neutral-200 bg-white w-72 flex flex-col gap-3">
        <div className="flex justify-center items-center basis-1/3">
          <img
            src="/graphics/b7nyqgpx.png"
            alt="find and compare"
            className="h-28 object-cover rounded-2xl"
          />
        </div>

        <header className="flex flex-col gap-2 basis-2/3 items-center text-center">
          <h3 className="font-sora font-medium text-neutral-600 leading-none">
            Compare Businesses
          </h3>

          <p className="font-sora text-neutral-400 text-sm">
            Make informed decisions with side by side comparisons. Compare
            prices, menus, ratings and more.
          </p>

          <div className="h-1" />

          <Chip color="plain" size="sm" fill="dark">
            <span className="px-2">Compare</span>
          </Chip>
        </header>
      </article>
    </Wouter.Link>
  )
}
