import * as RemoteData from "@/lib/remote-data"

import { useMenu } from "@/stores/menu"

import { Card } from "../card"
import { Empty } from "../empty"
import { Skeleton } from "../skeleton"

export function List({ business }: { business: { id: string } }) {
  const menu = useMenu(business.id)
  return (
    <ul className="grid grid-cols-1 gap-4">
      {RemoteData.fold3Unsafe(menu, {
        onNone: () => {
          return [0, 1, 2].map((i) => <Skeleton key={i} />)
        },
        onSuccess: (menu) => {
          if (menu.length === 0) {
            return <Empty />
          }

          return menu.map((item) => {
            return <Card key={item.id} item={item} />
          })
        },
      })}
    </ul>
  )
}
