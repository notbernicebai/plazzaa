import type { Menu } from "@/features/menu/types"
import type { ApiError } from "@/lib/errors-v2/api"
import { Schema } from "@/features/menu/api/schemas"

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
