import Zod from "zod/v4"

export const Schema = Zod.object({
  data: Zod.array(Zod.unknown()),
})
