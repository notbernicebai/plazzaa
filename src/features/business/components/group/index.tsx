import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as G from "@/components/group"

import { Card } from "@/features/business/components"
import type { BusinessT } from "@/types/business/"

type GroupProps = {
  businesses: readonly BusinessT[]
  href: string
  name: string
}

export function Group({ businesses, href, name }: GroupProps) {
  return (
    <G.Root>
      <Wouter.Link href={href} className="contents">
        <div className="flex justify-between gap-0 items-start mb-2">
          <header className="">
            <h3 className="tracking-tight text-neutral-900 text-xl font-black">
              {name}
            </h3>
          </header>

          <div className="size-7 rounded-full flex items-center justify-center border border-neutral-600">
            <Lucide.ArrowRight className="size-5 stroke-neutral-700" />
          </div>
        </div>
      </Wouter.Link>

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
