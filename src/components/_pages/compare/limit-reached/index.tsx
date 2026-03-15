import { Popover } from "@base-ui-components/react"

import { Chip } from "@/components/chip"

export function LimitReached({
  children,
  handleReset,
}: React.PropsWithChildren<{ handleReset: () => void }>) {
  return (
    <Popover.Root>
      <Popover.Trigger>{children}</Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner
          align="end"
          alignOffset={0}
          side="bottom"
          sideOffset={8}
          className="z-1"
        >
          <Popover.Popup>
            <div className="border border-neutral-200 bg-white rounded-2xl p-4 flex flex-col gap-1 w-84">
              <Popover.Title>
                <span className="text-base text-neutral-600 font-medium">
                  Compare List Full
                </span>
              </Popover.Title>
              <Popover.Description className="text-neutral-400 text-sm">
                You can only compare up to 4 businesses at a time. Remove an
                item or <span className="text-re-500">reset</span> the list.
              </Popover.Description>

              <div />

              <button onClick={handleReset}>
                <Chip size="xs" color="neutral" fill="light">
                  reset
                </Chip>
              </button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
