import * as Lucide from "lucide-react"

export function OptionListItem({
  slug,
  title,
  isSelected,
  icon: Icon,
  handleClick,
}: {
  title: string
  slug: string
  isSelected?: boolean | undefined
  icon?: Lucide.LucideIcon | undefined
  handleClick?: (option: string) => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={() => handleClick?.(slug)}
        className="w-full flex flex-row py-6 gap-4 items-center"
      >
        {Icon && <Icon className="size-4 stroke-neutral-900" />}

        <p className="capitalize text-left grow text-sm text-neutral-900 font-medium">
          {title.toLowerCase()}
        </p>

        {isSelected && <Lucide.Check className="size-4 stroke-neutral-900" />}
      </button>
    </li>
  )
}

export function OptionList({ children }: React.PropsWithChildren) {
  return (
    <ul className="grid grid-cols-1 divide-y divide-neutral-200">{children}</ul>
  )
}
