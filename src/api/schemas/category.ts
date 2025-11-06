import zod from "zod/v3";

export const Category = zod.object({
  name: zod.string(),
  id: zod.string().uuid(),
  types: zod
    .object({
      name: zod.string(),
      id: zod.string().uuid(),
    })
    .array(),
});
