import * as Lucide from "lucide-react"

export function Skip({ handleClick }: { handleClick: () => void }) {
  return (
    <button onClick={handleClick} className="flex gap-1 items-center">
      <p className="whitespace-nowrap text-sm text-neutral-900 font-medium">
        Skip
      </p>

      <Lucide.ArrowRight className="size-3.5 stroke-neutral-900" />
    </button>
  )
}
