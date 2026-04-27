import Zod from "zod"

import { Schema as Business } from "./business"
export { Schema as Collection } from "./collection"

export { Business }

export const Schema = Zod.object({
  data: Zod.array(Business),
}).transform((value) => value.data)
