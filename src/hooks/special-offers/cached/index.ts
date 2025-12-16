import * as RemoteData from "@/lib/remote-data"
import React from "react"
import * as SpecialOffer from "@/types/special-offer"
import fetchSpecialOffers from "@/api/endpoints/catalog/promotions"

const KEEP_ALIVE = 2 * 60 * 1000
const EXP = "plazzaa:special_offers:exp"
const DATA = "plazzaa:special_offers:data"

function clear() {
  localStorage.removeItem(DATA)
  localStorage.removeItem(EXP)
}

export function usePromotions(
  api: string,
): RemoteData.RemoteData<unknown, readonly SpecialOffer.SpecialOffer[]> {
  const [exp, setExp] = React.useState<number>(() => {
    const cached = localStorage.getItem(EXP)

    if (cached === null) {
      return 0
    }

    try {
      return parseInt(cached)
    } catch {
      localStorage.removeItem(EXP)
      return 0
    }
  })

  type R = RemoteData.RemoteData<unknown, SpecialOffer.SpecialOffer[]>
  const [data, setData] = React.useState<R>(() => {
    if (exp < Date.now()) {
      return RemoteData.initial
    }

    const cachedData = localStorage.getItem(DATA)

    if (cachedData === null) {
      localStorage.removeItem(DATA)
      return RemoteData.initial
    }

    const parsed = SpecialOffer.Schema.array().safeParse(JSON.parse(cachedData))
    if (parsed.success) {
      return RemoteData.success(parsed.data)
    }

    clear()
    return RemoteData.initial
  })

  React.useEffect(() => {
    if (Date.now() < exp) {
      return
    }

    let discard = false

    setData(RemoteData.pending)

    fetchSpecialOffers(api)
      .then((specialOffers) => {
        if (discard) return
        const newExp = Date.now() + KEEP_ALIVE

        localStorage.setItem(EXP, newExp.toString())
        localStorage.setItem(DATA, JSON.stringify(specialOffers))

        setExp(newExp)
        setData(RemoteData.success(specialOffers))
      })
      .catch((error) => {
        if (discard) return
        setData(RemoteData.failure(error))
      })

    return () => {
      discard = true
    }
  })

  return data
}
