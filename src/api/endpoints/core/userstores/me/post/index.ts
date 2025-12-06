import Zod from "zod/v4"

import * as ProblemDetail from "@/lib/http-problem-detail"
import type { Store } from "@/types/user/store"
import { fromRecord } from "@/utils/user/store"

type Details = Record<string, string>

export async function post(
  api: string,
  token: string,
  details: Details,
): Promise<Store> {
  const endpoint = `${api}/core/userstores/me`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      userData: serialize(details),
    }),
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
    const parsed = PostResponseSchema.parse(json)
    const normalized = normalize(parsed)
    const store = fromRecord(normalized)
    return store
  } catch (error) {
    const message = "Response validation error at /core/userstores/me"
    throw new Error(message, { cause: error })
  }
}

const PostResponseSchema = Zod.object({
  data: Zod.object({
    userData: Zod.array(
      Zod.object({
        key: Zod.string(),
        value: Zod.string(),
      }),
    ),
  }),
})

type PostResponseSchema = Zod.infer<typeof PostResponseSchema>

function normalize(response: PostResponseSchema): Normalized {
  const item = response.data

  const record: Record<string, string> = {}

  return item.userData.reduce((prev, { key, value }) => {
    return { ...prev, [key]: value }
  }, record)
}

type Normalized = Readonly<Record<string, string>>
type Serialized = readonly Readonly<Record<"key" | "value", string>>[]

function serialize(record: Normalized): Serialized {
  return Object.entries(record).map(([key, value]) => ({ key, value }))
}
