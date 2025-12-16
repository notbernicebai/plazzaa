import Zod from "zod/v4"
import type { ApiError } from "@/lib/errors-v2/api"

export default async function (api: string): Promise<ResponseSchema["data"]> {
  const pageSize = 100
  const endpoint = `/catalog/promotions`

  const headers = { "Content-Type": "application/json" }

  const responsesPending = Array(3)
    .fill(0)
    .map((_, startAt) => {
      const query = `startAt=${startAt * pageSize}&pageSize=${pageSize}`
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

  const parsedPromotions = jsonResolved.map((_) => ResponseSchema.safeParse(_))

  const parsedPromotionsSuccess = parsedPromotions
    .filter((item) => item.success)
    .flatMap((item) => item.data.data)

  // parsedPromotions
  //   .filter((item) => !item.success)
  //   .forEach((item) => console.log(Zod.prettifyError(item.error)))

  return parsedPromotionsSuccess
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

const ResponseSchema = Zod.object({
  data: Zod.array(
    Zod.object({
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
          price: Zod.number(),
          priceCurrency: Zod.string(),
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
    }),
  ),
})

type ResponseSchema = Zod.infer<typeof ResponseSchema>
