import Zod from "zod/v4"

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
  recurrentDaysOfWeek: Zod.array(WeekdaySchema),
})

export type SpecialOffer = Readonly<Zod.infer<typeof OfferSchema>>
