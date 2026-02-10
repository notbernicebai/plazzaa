import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

export function Search() {
  return (
    <Wouter.Link
      href="/offers-marketplace/search"
      className="bg-neutral-50 border-neutral-100 p-3 rounded-s-full rounded-e-full border-2 flex flex-row gap-0 items-center justify-between"
    >
      <span className="text-neutral-400 grow text-left px-2">
        Search offers...
      </span>
      <Lucide.Search className="stroke-neutral-400 size-6" />
    </Wouter.Link>
  )
}
