import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

export function SearchBar({
  filterPage,
  handleChange,
  handleSubmit,
}: {
  filterPage: string
  handleChange?: (value: string) => void
  handleSubmit?: (value: string) => void
}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const value = formData.get("value")

        if (value === null) {
          console.warn("search value is null")
          return
        }

        handleSubmit?.(value.toString())
      }}
      className="bg-neutral-50 border-neutral-100 transition-all rounded-s-full rounded-e-full border-2 has-focus:border-neutral-300 flex flex-row gap-0 items-center justify-center"
    >
      <button type="submit" className="m-1 p-2">
        <Lucide.Search className="text-neutral-400 size-5" />
      </button>

      <input
        className="outline-none text-neutral-600 grow"
        type="text"
        placeholder="Search offers..."
        name="value"
        id="value"
        onChange={(event) => {
          handleChange?.(event.target.value)
        }}
      />

      <Wouter.Link
        href={filterPage}
        className="m-1 h-full rounded-full aspect-square  p-2 flex items-center justify-center"
      >
        <Lucide.SlidersHorizontalIcon className="size-5 text-primary stroke-3" />
      </Wouter.Link>
    </form>
  )
}
