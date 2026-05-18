import { useState } from "react"

import * as GL from "@/components/group-list"

import { Group } from "@/features/business/components/group"
import type { BusinessT } from "@/types/business/"
import { analytics } from "@/api/analytics"

type GroupListProps = {
  items: readonly (readonly [string, string, readonly BusinessT[]])[]
}

export function GroupList({ items }: GroupListProps) {
  const increment = 5
  const [show, setShow] = useState(5)

  return (
    <GL.Root>
      {items.slice(0, show).map(([name, href, businesses]) => {
        return (
          <GL.Group key={name}>
            <Group businesses={businesses} href={href} name={name} />
          </GL.Group>
        )
      })}

      {show < items.length && (
        <GL.Control.ShowMore
          onClick={() => {
            analytics.trackEvent("(Home Page) Show More Clicked")
            setShow(show + increment)
          }}
        />
      )}
    </GL.Root>
  )
}
