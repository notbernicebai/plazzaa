import Zod from "zod/v4"
import * as ProblemDetail from "@/lib/http-problem-detail"

export default async function (
  api: string,
  token: string,
): Promise<ResponseSchema["data"]> {
  const endpoint = `${api}/core/userprofiles/me`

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
    const { data } = ResponseSchema.parse(json)
    return data
  } catch (error) {
    const message = "Response validation error at /core/userprofiles/me"
    throw new Error(message, { cause: error })
  }
}

const ResponseSchema = Zod.object({
  data: Zod.object({
    id: Zod.uuid(),
    email: Zod.email(),
    name: Zod.string(),
    telephone: Zod.string(),
  }),
})

type ResponseSchema = Zod.infer<typeof ResponseSchema>
