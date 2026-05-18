import * as G from "@/components/group"

import { Card } from "@/features/business/components"
import type { BusinessT } from "@/types/business/"
import { Link } from "wouter"

type GroupProps = {
  businesses: readonly BusinessT[]
  href: string
  name: string
}

export function Group({ businesses, href, name }: GroupProps) {
  return (
    <G.Root>
      <Link href={href}>
        <G.Header>
          <G.Title title={name} />
          <G.Control.ViewMore />
        </G.Header>
      </Link>

      <G.List>
        {businesses.slice(0, 5).map((b) => (
          <G.Item key={b.id}>
            <div className="size-60">
              <Card business={b} />
            </div>
          </G.Item>
        ))}
      </G.List>
    </G.Root>
  )
}
