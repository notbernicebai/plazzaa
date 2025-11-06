import type { PropsWithChildren } from "react"
import { ChevronLeftIcon } from "lucide-react"
import { Link as LinkWouter } from "wouter"

import * as Clickable from "@/components/clickable"

export * as Content from "./content"

type RootProps = {}
export function Root({ children }: PropsWithChildren<RootProps>) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center justify-center gap-2">
      {children}
    </div>
  )
}

export function Back() {
  return (
    <div>
      <Clickable.Badge
        as="button"
        type="button"
        color="neutral"
        size="md"
        onClick={() => history.back()}
      >
        <ChevronLeftIcon className="text-neutral-600 size-4" />
      </Clickable.Badge>
    </div>
  )
}

type ApplyProps = { href: string }
export function Apply({ href }: ApplyProps) {
  //=====================================================================//
  // for some reason this triggers a page refresh when filters are applied
  // CODE SMELL: Expected output is lost if the base of the href changes //
  // const trackAppliedFilters = () => {
  //   //------ Construct a map of the applied filters ------//
  //
  //   //---------------------- Get just the query params --------------------//
  //   const params = href.split("/search/results/?")[1]
  //
  //   // Build a map of the distinct (key: string, values: unknown[]) of the filters to be applied
  //   // const filterMap: Map<string, string[]> = new Map();
  //   const paramsArr = params.split("&")
  //
  //   const filterMap = paramsArr.reduce(
  //     (acc, curr) => {
  //       const [key, value] = curr.split("=")
  //       if (!acc.has(key)) {
  //         acc.set(key, [value])
  //       } else {
  //         acc.set(key, [...(acc.get(key) as string[]), value])
  //       }
  //
  //       return acc
  //     },
  //     new Map() as Map<string, string[]>,
  //   )
  //
  //   const filterObj = Object.fromEntries(filterMap)
  //
  //   analytics.trackEvent("Filter Applied", filterObj)
  // }
  //=====================================================================//

  return (
    <div>
      <LinkWouter
        href={href}
        className="bg-primary text-white text-xxs font-sora px-5 py-2 rounded-md"
      >
        Apply
      </LinkWouter>
    </div>
  )
}
