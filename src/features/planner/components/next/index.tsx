import * as Lucide from "lucide-react"

export function Next({ handleClick }: { handleClick: () => void }) {
  return (
    <button
      onClick={() => {
        handleClick()
      }}
      className="w-min px-4 py-2 rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center bg-white border border-neutral-600"
    >
      <span className="whitespace-nowrap text-sm text-neutral-900 font-medium">
        Next
      </span>
      <Lucide.ArrowRight className="stroke-neutral-800 size-3.5" />
    </button>
  )
}
