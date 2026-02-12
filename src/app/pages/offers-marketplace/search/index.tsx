import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

export function OffersSearch() {
  const [, navigate] = Wouter.useLocation()

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <form
        onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)

          const search = formData.get("search")?.toString()

          if (search === undefined || search === "") {
            return
          }

          const params = new URLSearchParams([["search", search]])
          navigate(`/offers-marketplace/search/results?${params.toString()}`)
        }}
      >
        <div className="flex flex-col gap-8 p-4">
          <div className="h-14 outline-none flex items-center transition-all rounded-s-full rounded-e-full border-neutral-100 border-3 bg-neutral-50 has-focus:border-primary gap-2">
            <input
              type="text"
              placeholder="search offers..."
              autoComplete="true"
              name="search"
              id="search"
              className="px-6 outline-none grow placeholder:text-neutral-400 placeholder:capitalize text-neutral-600 text-base"
            />
            <button type="submit" className="px-3">
              <Lucide.Search className="stroke-neutral-400 size-6" />
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}
