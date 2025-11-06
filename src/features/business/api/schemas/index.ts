import Zod from "zod"
import type { Business } from "@/features/business/api/types"

export { Schema as Business } from "./business"
export { Schema as Collection } from "./collection"

export const Schema = Zod.object({
  data: Zod.array(
    Zod.object({
      amenities: Zod.array(Zod.object({ name: Zod.string() })),
      businessCategory: Zod.tuple([Zod.string()], Zod.string()),
      businessSubCategory: Zod.array(Zod.string()),
      city: Zod.string(),
      description: Zod.string(),
      id: Zod.uuid(),
      name: Zod.string(),
      paymentOptions: Zod.array(Zod.string()),
      street: Zod.string(),
      telephone: Zod.string(),
      themes: Zod.array(Zod.object({ id: Zod.uuid(), name: Zod.string() })),
      town: Zod.string(),
      rating: Zod.number().min(0).max(5),
      logo: Zod.object({
        contentUrl: Zod.object({ url: Zod.string() }),
      }),
    }) satisfies Zod.ZodType<Business>,
  ),
}).transform((value) => value.data)
