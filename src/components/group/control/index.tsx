import { Badge } from "@/components/badge"
import { ChevronRightIcon } from "lucide-react"

export * as Skeleton from "./skeleton"

export function ViewMore() {
  return (
    <div>
      <Badge color="neutral" size="md">
        <ChevronRightIcon className="text-neutral-400 size-4" />
      </Badge>
    </div>
  )
}
