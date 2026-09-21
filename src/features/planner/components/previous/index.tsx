import { Button } from "@base-ui/react/button"
import * as Lucide from "lucide-react"

export function Previous({
  disabled,
  handleClick,
}: {
  disabled?: boolean
  handleClick: () => void
}) {
  return (
    <Button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className="data-disabled:opacity-40 flex items-center gap-1"
    >
      <Lucide.ArrowLeft className="stroke-neutral-800 size-3" />
      <span className="tracking-tight text-xs text-neutral-700 font-normal ">
        Previous question
      </span>
    </Button>
  )
}
