import Zod from "zod/v4"
import * as ProblemDetail from "@/lib/http-problem-detail"

export default async function (api: string): Promise<Promotion[]> {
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
      .map((item) => PromotionSchema.safeParse(item))
      .filter((item) => item.success)
      .map((item) => item.data)
    return _
  } catch (error) {
    const message = "Response validation error at /core/userstores/me"
    throw new Error(message, { cause: error })
  }
}

const validateTimeString = Zod.string().transform((str, ctx) => {
  const date = new Date(str)

  if (isNaN(date.valueOf())) {
    ctx.issues.push({
      code: "custom",
      message: "Invalid date string",
      input: str,
    })

    return Zod.NEVER
  }

  return date
})

const PromotionSchema = Zod.object({
  id: Zod.uuid(),
  name: Zod.string(),
  description: Zod.string(),
  offeredBy: Zod.object({
    id: Zod.uuid(),
    name: Zod.string(),
  }),
  endDate: Zod.optional(validateTimeString),
  startDate: Zod.optional(validateTimeString),
  originalPrice: Zod.object({
    price: Zod.number(),
    priceCurrency: Zod.string(),
  }),
  discountPrice: Zod.optional(
    Zod.object({
      price: Zod.optional(Zod.number()),
      priceCurrency: Zod.optional(Zod.string()),
    }),
  ),
  recurrentDaysOfWeek: Zod.array(
    Zod.union([
      Zod.literal("MONDAY"),
      Zod.literal("TUESDAY"),
      Zod.literal("WEDNESDAY"),
      Zod.literal("THURSDAY"),
      Zod.literal("FRIDAY"),
      Zod.literal("SATURDAY"),
      Zod.literal("SUNDAY"),
    ]),
  ),
})

const ResponseSchema = Zod.object({
  data: Zod.array(Zod.unknown()),
})

type ResponseSchema = Zod.infer<typeof ResponseSchema>
type Promotion = Zod.infer<typeof PromotionSchema>
