import type { BusinessT } from "@/types/business"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

export function Book({ business }: { business: BusinessT }) {
  return (
    <article className="gap-4 p-6 rounded-xl bg-primary flex flex-col shadow-lg justify-between">
      <header className="flex flex-col gap-1">
        <h3 className="text-xl text-white font-extrabold">
          Make a reservation
        </h3>

        <p className="text-white/80 font-normal text-sm line-clamp-4">
          Our simple booking process helps the business set the perfect stage
          for your visit.
        </p>
      </header>

      <div className="flex flex-row gap-4">
        <Wouter.Link href={`/business/${business.id}/booking`}>
          <div className="border border-neutral-400 bg-white w-min rounded-s-full rounded-e-full px-6 py-2 flex flex-row gap-1 items-center justify-center">
            <Lucide.Calendar className="stroke-neutral-700 size-4" />
            <span className="whitespace-nowrap text-neutral-700 text-sm font-semibold  text-center">
              Book Now
            </span>
          </div>
        </Wouter.Link>

        <a
          href={`tel:${business.telephone}`}
          className="text-white flex flex-row gap-1 justify-center items-center"
        >
          <div className="tracking-tighter">&mdash;&mdash;</div>
          <div />
          <Lucide.Phone className="fill-white stroke-white size-3.5" />
          <span className="capitalize text-white text-sm font-semibold">
            call us
          </span>
        </a>
      </div>
    </article>
  )
}
