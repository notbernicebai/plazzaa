import * as RemoteData from "@/lib/remote-data"
import React from "react"
import * as SpecialOffer from "@/types/special-offer"
import fetchSpecialOffers from "@/api/endpoints/catalog/promotions"

export function useSpecialOffers(
  api: string,
): RemoteData.RemoteData<unknown, readonly SpecialOffer.SpecialOffer[]> {
  type R = RemoteData.RemoteData<unknown, SpecialOffer.SpecialOffer[]>
  const [data, setData] = React.useState<R>(RemoteData.initial)

  React.useEffect(() => {
    let discard = false
    setData(RemoteData.pending)

    fetchSpecialOffers(api)
      .then((specialOffers) => {
        if (discard) return
        setData(RemoteData.success(specialOffers))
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
