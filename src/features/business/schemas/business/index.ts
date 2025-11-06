import Zod from "zod/v4"

import { type Business } from "../../types"

function hasNoDuplicates<T>(value: T[]): boolean {
  return new Set(value).size === value.length
}

export const Schema = Zod.object({
  id: Zod.uuid(),
  category: Zod.string(),
  description: Zod.string(),
  subcategories: Zod.array(Zod.string()),
  name: Zod.string(),
  street: Zod.string(),
  telephone: Zod.string(),
  town: Zod.string(),
  city: Zod.string(),
  logo: Zod.string(),
  rating: Zod.number(),
  amenities: Zod.array(Zod.string()).refine(hasNoDuplicates, {
    message: "Duplicate values found",
  }),
  payments: Zod.array(Zod.string()).refine(hasNoDuplicates, {
    message: "Duplicate values found",
  }),
  tags: Zod.array(Zod.string()).refine(hasNoDuplicates, {
    message: "Duplicate values found",
  }),
}) satisfies Zod.ZodType<Business>
