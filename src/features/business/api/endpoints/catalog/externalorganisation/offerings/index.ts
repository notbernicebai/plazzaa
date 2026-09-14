// import Zod from "zod"
import type { ApiError } from "@/lib/errors-v2/api"

import type { Business } from "@/features/business/api/types"
import * as Schemas from "@/features/business/api/schemas"

export async function fetchBusinesses(
  api: string,
): Promise<readonly Business[]> {
  const pageSize = 500
  const endpoint = `/catalog/externalorganisation`

  const headers = { "Content-Type": "application/json" }

  const responsesPending = Array(2)
    .fill(0)
    .map((_, startAt) => {
      const query = `startAt=${startAt * pageSize}&pageSize=${pageSize}&maxPageSize=${pageSize}`
      const path = `${api}${endpoint}?${query}`
      return fetch(path, { headers })
    })

  const responsesResolved = await Promise.all(responsesPending)

  const responsesSuccess = responsesResolved.filter((response) => response.ok)
  const responsesFailure = responsesResolved.filter((response) => !response.ok)

  responsesFailure.forEach((response) => {
    const code = response.status
    const url = response.url
    const method = "Get" as const
    const request = { url, method }

    const error: ApiError = { code, request }
    throw error
  })

  const jsonPending = responsesSuccess.map((response) => response.json())
  const jsonResolved = await Promise.all(jsonPending)

  console.log(jsonResolved)

  const parsedCollection = jsonResolved.map((item) =>
    Schemas.Collection.safeParse(item),
  )

  const parsedCollectionSuccess = parsedCollection
    .filter((item) => item.success)
    .map((item) => item.data.data)

  parsedCollection
    .filter((item) => !item.success)
    .forEach((item) => {
      throw item.error
    })

  const parsedBusinesses = parsedCollectionSuccess.flatMap((item) => {
    return item.map((item) => Schemas.Business.safeParse(item))
  })

  const parsedBusinessesSuccess = parsedBusinesses
    .filter((item) => item.success)
    .map((item) => item.data)

  // parsedBusinesses
  //   .filter((item) => !item.success)
  //   .forEach((item) => console.log(Zod.prettifyError(item.error)))

  return parsedBusinessesSuccess
}

export async function fetchBusinessesStatic() {
  const headers = { "Content-Type": "application/json" }
  const response = await fetch("/data/businesses.json", { headers })
  const json: Array<unknown> = await response.json()
  return json
}
