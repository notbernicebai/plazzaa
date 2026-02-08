import * as Wouter from "wouter"

import { Chip } from "@/components/chip"
import { ScrollArea } from "@base-ui-components/react/scroll-area"
import React from "react"

export function QuickFilters() {
  return (
    <ScrollArea.Root>
      <ScrollArea.Viewport className="snap-x snap-mandatory flex gap-2">
        <ScrollArea.Content className="contents">
          <ul className="contents">
            <li className="snap-start">
              <Today />
            </li>
            <li className="snap-start">
              <Weekend />
            </li>
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
    </ScrollArea.Root>
  )
}

function Item({ active, text }: { active: boolean; text: string }) {
  return (
    <Chip
      size="sm"
      color={active ? "clear" : "neutral"}
      fill={active ? "dark" : "light"}
    >
      {text}
    </Chip>
  )
}

function Today() {
  const [params, setParams] = Wouter.useSearchParams()

  const active = React.useMemo(() => {
    const days = params.getAll("day")
    return days.includes("today")
  }, [params.toString()])

  return (
    <button
      onClick={() => {
        params.delete("day")

        if (active) {
          params.delete("day", "today")
        } else {
          params.append("day", "today")
        }

        setParams(params)
      }}
    >
      <Item active={active} text="Available Today" />
    </button>
  )
}

function Weekend() {
  const [params, setParams] = Wouter.useSearchParams()

  const active = React.useMemo(() => {
    const days = params.getAll("day")
    return days.includes("weekend")
  }, [params.toString()])

  return (
    <button
      onClick={() => {
        params.delete("day")
        if (active) {
          params.delete("day", "weekend")
        } else {
          params.append("day", "weekend")
        }

        setParams(params)
      }}
    >
      <Item active={active} text="Weekend Offers" />
    </button>
  )
}
