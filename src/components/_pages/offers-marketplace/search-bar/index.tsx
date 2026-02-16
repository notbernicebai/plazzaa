import * as Wouter from "wouter"
import * as Lucide from "lucide-react"
import React from "react"
import { Chip } from "@/components/chip"

export function Search() {
  const [params] = Wouter.useSearchParams()
  const [, navigate] = Wouter.useLocation()
  const searchbar = React.useRef<HTMLInputElement>(null)

  const search = params.get("search") ?? ""

  return (
    <form
      onReset={() => {
        navigate(`/offers-marketplace/search/results`)
      }}
      onSubmit={(event) => {
        event.preventDefault()
        searchbar.current?.blur()
        const formData = new FormData(event.currentTarget)

        const search = formData.get("search")?.toString()

        if (search === undefined) {
          return
        }

        if (search === "") {
          navigate(`/offers-marketplace/search/results`)
          return
        }

        const params = new URLSearchParams([["search", search]])
        navigate(`/offers-marketplace/search/results?${params.toString()}`)
      }}
    >
      <div className="p-1 h-14 outline-2 flex items-center transition-all rounded-s-full rounded-e-full border-neutral-200 outline-transparent border-1 has-focus:outline-primary bg-neutral-50/50 has-focus:border-primary gap-1">
        <button type="submit" className="px-3">
          <Lucide.Search className="stroke-neutral-400 size-6" />
        </button>
        <input
          ref={searchbar}
          type="text"
          placeholder="search offers..."
          autoComplete="true"
          name="search"
          id="search"
          defaultValue={search}
          className="outline-none grow placeholder:text-neutral-400 placeholder:capitalize text-neutral-600 text-base"
        />

        {search !== "" && (
          <button type="reset">
            <Chip size="xxs" fill="light" color="red">
              clear
              <Lucide.X className="size-3" />
            </Chip>
          </button>
        )}

        <Wouter.Link
          href={`/offers-marketplace/search/results/filters?${params.toString()}`}
          type="submit"
          className="px-3"
        >
          <Lucide.SlidersHorizontal className="stroke-neutral-400 size-6" />
        </Wouter.Link>
      </div>
    </form>
  )
}
