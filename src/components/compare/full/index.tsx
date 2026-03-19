import { Popover } from "@base-ui/react"

export function Full({ children }: React.PropsWithChildren<{}>) {
  return (
    <Popover.Root>
      <Popover.Trigger
        onClick={(event) => {
          event.stopPropagation()
          event.preventDefault()
        }}
      >
        {children}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner
          align="end"
          alignOffset={0}
          side="bottom"
          sideOffset={8}
          className="z-1"
        >
          <Popover.Popup>
            <div className="border-0 border-red-400 bg-red-100 rounded-2xl py-2 px-4 flex flex-col gap-1 w-60">
              <Popover.Title>
                <span className="text-sm text-red-600 font-normal leading-none">
                  You can only compare up to 4 businesses at a time.
                </span>
              </Popover.Title>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
