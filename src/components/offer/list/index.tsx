import * as RemoteData from "@/lib/remote-data"

import { useOffersFromBusiness } from "@/stores/special-offers"

import { Card, CardLite } from "../card"
import { Empty } from "../empty"
import { Skeleton } from "../skeleton"

export function List({
  business,
  lite,
}: {
  business: { id: string }
  lite?: boolean
}) {
  const offers = useOffersFromBusiness(business.id)
  return (
    <ul className="grid grid-cols-1 gap-4">
      {RemoteData.fold3Unsafe(offers, {
        onNone: () => {
          return [0, 1, 2].map((i) => <Skeleton key={i} />)
        },
        onSuccess: (offers) => {
          if (offers.length === 0) {
            return <Empty />
          }

          return offers.map((offer) => {
            return lite ? (
              <CardLite key={offer.id} offer={offer} />
            ) : (
              <Card key={offer.id} offer={offer} />
            )
          })
        },
      })}
    </ul>
  )
}
