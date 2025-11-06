import zod from "zod/v3";

export const PlazzaaResponse = zod.object({ data: zod.unknown() });

export const PlazzaaResponseCollection = zod.object({
  data: zod.unknown().array(),
});
