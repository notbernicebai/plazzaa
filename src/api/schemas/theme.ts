import zod from "zod/v3";

export const Theme = zod.object({
  id: zod.string().uuid(),
  name: zod.string(),
});
