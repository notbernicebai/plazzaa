import * as Wouter from "wouter"
import * as Lucide from "lucide-react"
import React from "react"
import { Chip } from "@/components/chip"

export function Searchbar() {
  const [params] = Wouter.useSearchParams()
  const [, navigate] = Wouter.useLocation()
  const searchbar = React.useRef<HTMLInputElement>(null)

  const value = params.get("search") ?? ""

  const baseUrl = "/compare/marketplace/1"

  return (
    <form
      onReset={() => {
        navigate(baseUrl)
      }}
      onSubmit={(event) => {
        event.preventDefault()
        searchbar.current?.blur()

        const formData = new FormData(event.currentTarget)
        const search = formData.get("search")?.toString()

        if (search === undefined) {
          console.warn("unable to retrieve `search` value from form")
          return
        }

        if (search === "") {
          console.warn("[noop] empty search string submitted")
          return
        }

        const params = new URLSearchParams([["search", search]])
        navigate(`/compare/marketplace/1?${params.toString()}`)
      }}
    >
      <div className="p-1 h-14 outline-1 flex items-center transition-all rounded-s-full rounded-e-full border-neutral-200 outline-transparent border has-focus:outline-primary bg-white has-focus:border-primary gap-1">
        <input
          ref={searchbar}
          type="text"
          placeholder="Find businesses to compare..."
          autoComplete="true"
          name="search"
          defaultValue={value}
          id="search"
          className="pl-4 outline-none grow placeholder:text-neutral-400  text-neutral-600 text-base"
        />

        {value !== "" && (
          <button type="reset">
            <Chip size="xxs" fill="light" color="red">
              clear
              <Lucide.X className="size-3" />
            </Chip>
          </button>
        )}

        <button type="submit" className="px-3">
          <Lucide.Search className="stroke-neutral-400 size-6" />
        </button>
      </div>
    </form>
  )
}
