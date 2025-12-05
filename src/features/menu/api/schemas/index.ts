import Zod from "zod/v4"

import type { Menu } from "@/features/menu/types"

export const Schema = Zod.object({
  data: Zod.tuple([
    Zod.object({
      services: Zod.array(
        Zod.object({
          id: Zod.string(),
          name: Zod.string(),
          description: Zod.string().optional(),
          priceSpecification: Zod.object({
            price: Zod.number(),
            priceCurrency: Zod.string(),
          }),
        }),
      ) satisfies Zod.ZodType<Menu>,
    }).transform((value) => value.services),
  ]).transform(([value]) => value),
}).transform((value) => value.data)
