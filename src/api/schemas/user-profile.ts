import zod from "zod/v3";

export const UserProfile = zod.object({
  email: zod.string().email(),
  gender: zod.string(),
  id: zod.string().uuid(),
  lastLoginOn: zod
    .string()
    // .datetime(), // for some reason this is not a valid date time investigate later 2025-05-11T21:10:24.628609
    .transform((v) => new Date(v)),
  locationsOfInterests: zod.object({ name: zod.string() }).array(),
  loginStatus: zod.union([zod.literal("MEMBER"), zod.literal("FIRST")]),
  name: zod.string(),
  ownerId: zod.string(),
  serviceTypesInterestedIn: zod
    .object({ name: zod.string(), category: zod.string() })
    .array(),
  telephone: zod.string(),
  userAccountId: zod.string(),
  username: zod.string(),
});
