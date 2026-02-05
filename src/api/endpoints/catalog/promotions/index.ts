import Zod from "zod/v4"
import * as ProblemDetail from "@/lib/http-problem-detail"
import { OfferSchema } from "@/types/special-offer"

export default async function (api: string): Promise<Offer[]> {
  const startAt = 0
  const pageSize = 300

  const endpoint = `/catalog/promotions`
  const query = `startAt=${startAt * pageSize}&pageSize=${pageSize}`
  const path = `${api}${endpoint}?${query}`

  const headers = { "Content-Type": "application/json" }

  const response = await fetch(path, { headers })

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
    const _ = data
      .map((item) => OfferSchema.safeParse(item))
      .filter((item) => item.success)
      .map((item) => item.data)
    return _
  } catch (error) {
    const message = "Response validation error at /core/userstores/me"
    throw new Error(message, { cause: error })
  }
}

const ResponseSchema = Zod.object({
  data: Zod.array(Zod.unknown()),
})

type ResponseSchema = Zod.infer<typeof ResponseSchema>
type Offer = Zod.infer<typeof OfferSchema>
