import Zod from "zod/v4"
import * as ProblemDetail from "@/lib/http-problem-detail"
import { fromRecord } from "@/utils/user/store"
import type { Store } from "@/types/user/store"

export async function get(api: string, token: string): Promise<Store> {
  const endpoint = `${api}/core/userstores/me`

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    const problem = ProblemDetail.create({
      status: response.status,
      title: response.statusText,
      instance: endpoint,
      detail: "Something unexpected happened",
    })

    throw problem
  }

  try {
    const json = await response.json()
    const parsed = GetResponseSchema.parse(json)
    const normalized = normalize(parsed)
    const store = fromRecord(normalized)
    return store
  } catch (error) {
    const message = "Response validation error at /core/userstores/me"
    throw new Error(message, { cause: error })
  }
}

const GetResponseSchema = Zod.object({
  data: Zod.tuple([
    Zod.nullable(
      Zod.object({
        userData: Zod.array(
          Zod.object({
            key: Zod.string(),
            value: Zod.string(),
          }),
        ),
      }),
    ),
  ]),
})

type GetResponseSchema = Zod.infer<typeof GetResponseSchema>

type Normalized = Readonly<Record<string, string>>

function normalize(response: GetResponseSchema): Normalized {
  const item = response.data[0]

  if (item === null) return {}

  const record: Record<string, string> = {}

  return item.userData.reduce((prev, { key, value }) => {
    return { ...prev, [key]: value }
  }, record)
}
