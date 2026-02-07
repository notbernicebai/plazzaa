import * as Wouter from "wouter"
import * as Lucide from "lucide-react"
import React from "react"

export function Search() {
  const [params, setParams] = Wouter.useSearchParams()

  function handleInput(value: string) {
    const clone = new URLSearchParams(params)
    clone.set("search", value)
    setParams(clone)
  }

  return (
    <SearchBar
      defaultValue={params.get("search") ?? ""}
      handleInput={handleInput}
    />
  )
}

export function SearchBar({
  defaultValue,
  handleInput,
}: {
  defaultValue: string
  handleInput: (value: string) => void
}) {
  const ref = React.useRef<HTMLInputElement | null>(null)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        ref.current?.blur()

        const formData = new FormData(event.currentTarget)
        const value = formData.get("value")

        if (value === null) {
          console.warn("search value is null")
          return
        }

        handleInput(value.toString())
      }}
      className="bg-neutral-50 border-neutral-100 transition-all rounded-s-full rounded-e-full border-2 has-focus:border-neutral-300 flex flex-row gap-0 items-center justify-center"
    >
      <button type="submit" className="m-1 p-2">
        <Lucide.Search className="text-neutral-400 size-5" />
      </button>

      <input
        ref={ref}
        className="outline-none text-neutral-600 grow"
        type="text"
        placeholder="Search offers..."
        name="value"
        id="value"
        defaultValue={defaultValue}
        onChange={(event) => {
          handleInput(event.target.value)
        }}
      />

      <Wouter.Link
        href="#"
        className="m-1 h-full rounded-full aspect-square  p-2 flex items-center justify-center"
      >
        <Lucide.SlidersHorizontalIcon className="size-5 text-primary stroke-3" />
      </Wouter.Link>
    </form>
  )
}
