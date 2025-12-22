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

export const Schema = Zod.object({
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

export type SpecialOffer = Zod.infer<typeof Schema>
