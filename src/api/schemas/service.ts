import zod from "zod/v3";

export const Service = zod.object({
  id: zod.string().uuid(),
  name: zod.string(),
  description: zod.string().optional(),
  // .transform((value): string => value ?? "no description"),
  priceSpecification: zod.object({
    price: zod.number(),
    priceCurrency: zod.string(),
  }),
});
