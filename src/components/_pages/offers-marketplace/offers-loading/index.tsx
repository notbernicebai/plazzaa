import * as Lucide from "lucide-react"

export function OffersLoading() {
  return (
    <div className="grow flex items-center justify-center">
      <Lucide.LoaderCircle className="size-8 text-neutral-400 animate-spin" />
    </div>
  )
}
