import * as Lucide from "lucide-react"

export function Loading() {
  return (
    <div className="grow flex justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-2">
        <Lucide.LoaderCircle className="size-6 stroke-neutral-400 animate-spin" />
        <p className="text-neutral-400 text-sm">Loading business profile</p>
      </div>
    </div>
  )
}
