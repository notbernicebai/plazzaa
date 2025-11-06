import zod from "zod/v3";

export const EnvironmentVariables = zod.object({
  BASE_URL: zod.string(),
  SUB_DOMAIN: zod.string(),
});
