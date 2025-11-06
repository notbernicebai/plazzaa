import Zod from "zod/v4"

import type { Business } from "@/features/business/api/types"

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
        contentUrl: { url: `${import.meta.env.BASE_URL}/images/missing.jpg` },
      },
  ),
}) satisfies Zod.ZodType<Business>
