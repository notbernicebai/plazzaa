import Zod from "zod/v4"

import * as ProblemDetail from "@/lib/http-problem-detail"
import { deserialize, serialize, type Deserialized } from "@/utils/kv"

export async function post(
  api: string,
  token: string,
  record: Deserialized,
): Promise<Partial<Deserialized>> {
  const endpoint = `${api}/core/userstores/me`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      userData: serialize(record),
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
    const { data } = PostResponseSchema.parse(json)
    return deserialize(data.userData)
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
