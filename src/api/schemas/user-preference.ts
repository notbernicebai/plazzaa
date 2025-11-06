import zod from "zod/v3";

export const UserPreference = zod.object({
  id: zod.string().uuid(),
  resourceId: zod.string().uuid(),
  resourceType: zod.literal("EXTERNAL_ORGANISATION"),
});
