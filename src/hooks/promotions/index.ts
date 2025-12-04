import * as RemoteData from "@/lib/remote-data"
import React from "react"
import * as Promotion from "@/types/promotion"
import fetchPromotions from "@/api/endpoints/catalog/promotions"

export function usePromotions(
  api: string,
): RemoteData.RemoteData<unknown, readonly Promotion.Promotion[]> {
  type R = RemoteData.RemoteData<unknown, Promotion.Promotion[]>
  const [data, setData] = React.useState<R>(RemoteData.initial)

  React.useEffect(() => {
    let discard = false
    setData(RemoteData.pending)

    fetchPromotions(api)
      .then((promotions) => {
        if (discard) return
        setData(RemoteData.success(promotions))
      })
      .catch((error) => {
        if (discard) return
        setData(RemoteData.failure(error))
      })

    return () => {
      discard = true
    }
  }, [api])

  return data
}
