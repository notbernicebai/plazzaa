import zod from "zod/v3";

export const Review = zod.object({
  id: zod.string().uuid(),
  createdOn: zod
    .string()
    .datetime({ local: true })
    .transform((d) => new Date(d)),
  reviewBody: zod.string(),
  reviewRating: zod.number(),
  reviewer: zod.object({
    name: zod.string(),
    email: zod.string().email(),
    telephone: zod.string(),
  }),
});
