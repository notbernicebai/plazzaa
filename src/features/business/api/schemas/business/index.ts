import Zod from "zod/v4"

import type { Business } from "@/features/business/api/types"
import type { PriceSpecification } from "@/types/price-specification"

const PriceSpecificationSchema = Zod.optional(
  Zod.nullable(
    Zod.object({
      price: Zod.optional(Zod.nullable(Zod.number())),
      priceCurrency: Zod.optional(Zod.string()),
    }),
  ),
).transform((val): PriceSpecification | null => {
  if (
    val === undefined ||
    val === null ||
    typeof val.price !== "number"
  ) {
    return null
  }
  return {
    price: val.price,
    priceCurrency: val.priceCurrency ?? "NGN",
  }
})

export const Schema = Zod.object({
  amenities: Zod.array(Zod.object({ name: Zod.string() })),
  businessCategory: Zod.tuple([Zod.string()], Zod.string()),
  businessSubCategory: Zod.array(Zod.string()),
  city: Zod.string(),
  description: Zod.optional(Zod.string()).transform(
    (_) => _ ?? "No Description",
  ),
  id: Zod.uuid(),
  name: Zod.string(),
  paymentOptions: Zod.array(Zod.string()),
  street: Zod.string(),
  telephone: Zod.string(),
  themes: Zod.array(Zod.object({ id: Zod.uuid(), name: Zod.string() })),
  town: Zod.string(),
  rating: Zod.number().min(0).max(5),
  logo: Zod.optional(
    Zod.object({
      contentUrl: Zod.object({ url: Zod.string() }),
    }),
  ).transform(
    (_) =>
      _ ?? {
        contentUrl: { url: `${import.meta.env.BASE_URL}images/missing.jpg` },
      },
  ),
  openingHours: Zod.array(
    Zod.object({
      closes: Zod.string(),
      opens: Zod.string(),
      dayOfWeek: Zod.union([
        Zod.literal("MONDAY"),
        Zod.literal("TUESDAY"),
        Zod.literal("WEDNESDAY"),
        Zod.literal("THURSDAY"),
        Zod.literal("FRIDAY"),
        Zod.literal("SATURDAY"),
        Zod.literal("SUNDAY"),
      ]),
    }),
  ),
  minGroupSize: Zod.optional(Zod.nullable(Zod.number())),
  maxGroupSize: Zod.optional(Zod.nullable(Zod.number())),
  ambienceTypes: Zod.optional(Zod.array(Zod.string())).default([]),
  averageSpent: PriceSpecificationSchema,
  costOfReservation: PriceSpecificationSchema,
  imageGallery: Zod.optional(
    Zod.nullable(
      Zod.record(
        Zod.string(),
        Zod.object({
          id: Zod.optional(Zod.string()),
          name: Zod.optional(Zod.string()),
          contentSize: Zod.optional(Zod.string()),
          contentUrl: Zod.object({
            url: Zod.string(),
            altText: Zod.optional(Zod.string()),
          }),
        }),
      ),
    ),
  ).default({}),
  occasions: Zod.optional(Zod.array(Zod.string())).default([]),
  vibeTypes: Zod.optional(Zod.array(Zod.string())).default([]),
}) satisfies Zod.ZodType<Business>
