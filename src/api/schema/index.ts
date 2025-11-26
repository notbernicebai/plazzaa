import Zod from "zod/v4"

export const LoginResponse = Zod.object({
  data: Zod.object({
    accessToken: Zod.string(),
  }),
})
