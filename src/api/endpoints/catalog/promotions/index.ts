import Zod from "zod/v4"
import * as ProblemDetail from "@/lib/http-problem-detail"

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

const WeekdaySchema = Zod.union([
  Zod.literal("MONDAY"),
  Zod.literal("TUESDAY"),
  Zod.literal("WEDNESDAY"),
  Zod.literal("THURSDAY"),
  Zod.literal("FRIDAY"),
  Zod.literal("SATURDAY"),
  Zod.literal("SUNDAY"),
])

export type Weekday = Zod.infer<typeof WeekdaySchema>

export function isWeekday(value: unknown): value is Weekday {
  return WeekdaySchema.safeParse(value).success
}

export const OfferSchema = Zod.object({
  id: Zod.uuid(),
  name: Zod.string(),
  description: Zod.string(),
  category: Zod.optional(Zod.string()),
  createdOn: validateTimeString,
  offeredBy: Zod.object({
    id: Zod.uuid(),
    name: Zod.string(),
  }),
  endDate: Zod.optional(validateTimeString).transform((value) => {
    if (value?.getFullYear() === 2030) return undefined
    return value
  }),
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
  ).transform((value) => {
    if (value === undefined) {
      return undefined
    }

    const { price, priceCurrency } = value

    if (price === undefined || priceCurrency === undefined) {
      return undefined
    }

    return { price, priceCurrency }
  }),
  recurrentDaysOfWeek: Zod.array(WeekdaySchema).transform((value) => {
    const order: Record<Weekday, number> = {
      MONDAY: 0,
      TUESDAY: 1,
      WEDNESDAY: 2,
      THURSDAY: 3,
      FRIDAY: 4,
      SATURDAY: 5,
      SUNDAY: 6,
    }

    return [...value].sort((a, b) => order[a] - order[b])
  }),
})

const ResponseSchema = Zod.object({
  data: Zod.array(Zod.unknown()),
})

type ResponseSchema = Zod.infer<typeof ResponseSchema>
type Offer = Zod.infer<typeof OfferSchema>
