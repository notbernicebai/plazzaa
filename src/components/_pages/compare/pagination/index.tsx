import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

type P = {
  total: number
  page: number
  next: boolean
  prev: boolean
}

export function Pagination({ metadata }: { metadata: P }) {
  const [params] = Wouter.useSearchParams()

  return (
    <div className="flex flex-row gap-4 items-start justify-between">
      <PaginationPrev
        href={`/compare/marketplace/${metadata.page}?${params}`}
        disabled={!metadata.prev}
      />

      <ul className="flex flex-row gap-1 items-center justify-center flex-wrap grow">
        {Array(metadata.total)
          .fill(0)
          .map((_, i) => {
            return (
              <PaginationPage
                key={`item-${i}`}
                page={i + 1}
                active={i === metadata.page}
                href={`/compare/marketplace/${i + 1}?${params}`}
              />
            )
          })}
      </ul>

      <PaginationNext
        href={`/compare/marketplace/${metadata.page + 2}?${params}`}
        disabled={!metadata.next}
      />
    </div>
  )
}

function PaginationPage({
  page,
  active,
  href,
}: {
  page: number
  active: boolean
  href: string
}) {
  return (
    <li>
      <Wouter.Link
        href={href}
        className={`
          size-8 rounded-md border aspect-square flex justify-center items-center 
          ${active ? "text-white border-primary bg-primary" : "text-neutral-400 border-neutral-200"}
        `}
      >
        <span className="text-sm">{page}</span>
      </Wouter.Link>
    </li>
  )
}

function PaginationPrev({
  href,
  disabled,
}: {
  href: string
  disabled: boolean
}) {
  return (
    <Wouter.Link
      href={disabled ? "#" : href}
      className="h-8 px-2 rounded-md flex justify-center items-center"
    >
      <Lucide.ChevronLeft
        className={`size-6 ${disabled ? "stroke-neutral-100" : "stroke-neutral-300"}`}
      />
    </Wouter.Link>
  )
}

function PaginationNext({
  href,
  disabled,
}: {
  href: string
  disabled: boolean
}) {
  return (
    <Wouter.Link
      href={disabled ? "#" : href}
      className="h-8 px-2 rounded-md flex justify-center items-center"
    >
      <Lucide.ChevronRight
        className={`size-6 ${disabled ? "stroke-neutral-100" : "stroke-neutral-300"}`}
      />
    </Wouter.Link>
  )
}
