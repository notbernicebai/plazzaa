import Zod from "zod"

export type ApiError = {
  code: number
  request: RequestDetails
}

type RequestDetails = {
  method: "Get"
  url: string
}

const RequestDetailsSchema = Zod.object({
  method: Zod.literal("Get"),
  url: Zod.string(),
}) satisfies Zod.ZodType<RequestDetails>

const ApiErrorSchema = Zod.object({
  code: Zod.number(),
  request: RequestDetailsSchema,
}) satisfies Zod.ZodType<ApiError>

export function isApiError(error: unknown): error is ApiError {
  return ApiErrorSchema.safeParse(error).success
}
