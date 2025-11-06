import * as G from "@/components/group"
import * as GL from "@/components/group-list"

import { Skeleton } from "@/features/business/components"

export function GroupList({
  length,
  showMore,
}: {
  length?: number
  showMore?: boolean
}) {
  const sm = showMore ?? true

  return (
    <GL.Root>
      {Array(length ?? 5)
        .fill(0)
        .map((_, i) => {
          return (
            <GL.Group key={i}>
              <G.Root>
                <G.Header>
                  <G.Skeleton.Title />
                  <G.Control.Skeleton.ViewMore />
                </G.Header>

                <G.List>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <G.Item key={i}>
                      <div className="size-60">
                        <Skeleton.Card />
                      </div>
                    </G.Item>
                  ))}
                </G.List>
              </G.Root>
            </GL.Group>
          )
        })}

      {sm && <GL.Control.Skeleton.ShowMore />}
    </GL.Root>
  )
}
