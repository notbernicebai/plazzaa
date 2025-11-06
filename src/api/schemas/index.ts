import zod, { ZodTypeAny } from "zod/v3";

export function partionParse<Schema extends ZodTypeAny>(
  schema: Schema,
  values: unknown[],
): [zod.infer<Schema>[], unknown[]] {
  const valid: zod.infer<Schema>[] = [];
  const invalid: unknown[] = [];

  for (const value of values) {
    const parsed = schema.safeParse(value);
    parsed.success
      ? valid.push(parsed.data)
      : invalid.push({ value, error: parsed.error });
  }

  return [valid, invalid];
}

export function logPartionStatus<Valid, Invalid>(
  name: string,
  [valid, invalid]: [Valid[], Invalid[]],
): [Valid[], Invalid[]] {
  const upper = name.toUpperCase();
  const errorMessage = `[${upper} | PARSING ERROR]: ${invalid.length} invalid businesses`;
  const successMessage = `[${upper} | PARSING SUCCESS]: ${invalid.length} valid businesses`;
  console.warn(errorMessage);
  console.log(successMessage);
  return [valid, invalid];
}

export { JwtData } from "./jwt-data";
export { UserProfile } from "./user-profile";
export { UserPreference } from "./user-preference";
export { Business } from "./business";
export { Category } from "./category";
export { EnvironmentVariables } from "./env";
export { Theme } from "./theme";
export { Review } from "./review";
export { Service } from "./service";
export { PlazzaaResponse, PlazzaaResponseCollection } from "./plazzaa-response";
