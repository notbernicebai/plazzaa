import Zod from "zod/v4"

import type { Menu } from "@/types/menu"
import type { ApiError } from "@/lib/errors-v2/api"

export async function fetchMenu(api: string, id: string): Promise<Menu> {
  const endpoint = `/catalog/externalorganisation`
  const path = `${api}${endpoint}/${id}/offerings`
  const headers = { "Content-Type": "application/json" }

  const response = await fetch(path, { headers })

  if (!response.ok) {
    const error: ApiError = {
      code: response.status,
      request: {
        method: "Get",
        url: response.url,
      },
    }

    throw error
  }

  const json = await response.json()

  const inspect = Schema.safeParse(json)

  if (inspect.error !== undefined) {
    throw inspect.error
  }

  return inspect.data
}

export const Schema = Zod.object({
  data: Zod.tuple([
    Zod.object({
      services: Zod.array(
        Zod.object({
          id: Zod.string(),
          name: Zod.string(),
          description: Zod.string().optional(),
          priceSpecification: Zod.object({
            price: Zod.number(),
            priceCurrency: Zod.string(),
          }),
        }),
      ) satisfies Zod.ZodType<Menu>,
    }).transform((value) => value.services),
  ]).transform(([value]) => value),
}).transform((value) => value.data)
