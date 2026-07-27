import type { ComponentPropsWithRef } from "react"

export * as Skeleton from "./skeleton"

type ShowMoreProps = ComponentPropsWithRef<"button">

export function ShowMore(props: ShowMoreProps) {
  return (
    <button
      {...props}
      className="font-medium rounded-s-full rounded-e-full border py-3 text-sm font-poppins mb-8"
    >
      Show More
    </button>
  )
}
