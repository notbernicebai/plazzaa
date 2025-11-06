import zod from "zod/v3";

export const JwtData = zod.object({
  accessToken: zod.string(),
  expiresIn: zod.string(),
  refreshToken: zod.string(),
  refreshExpiresIn: zod.string(),
});
