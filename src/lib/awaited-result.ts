import zod from "zod/v3";

type Pending = Readonly<{ status: "pending" }>;
type Failure<E> = Readonly<{ status: "failure"; error: E }>;
type Success<T> = Readonly<{ status: "success"; value: T }>;

export type PendingResult<T, E> = Success<T> | Failure<E> | Pending;

export function success<T>(value: T): Success<T> {
  return { status: "success", value };
}

export function failure<E>(error: E): Failure<E> {
  return { status: "failure", error };
}

export function pending(): Pending {
  return { status: "pending" };
}

export function map<T, U, E>(
  result: PendingResult<T, E>,
  mapping: (value: T) => U,
): PendingResult<U, E> {
  if (isSuccess(result)) {
    return success(mapping(result.value));
  }

  return result;
}

export function mapFailure<T, U, E>(
  result: PendingResult<T, E>,
  mapping: (value: E) => U,
): PendingResult<T, U> {
  if (isFailure(result)) {
    return failure(mapping(result.error));
  }

  return result;
}

export function isPending(result: unknown): result is Pending {
  const parsed = zod
    .object({ status: zod.literal("pending") })
    .safeParse(result);

  return parsed.success;
}

export function isSuccess<T>(result: unknown): result is Success<T> {
  const parsed = zod
    .object({ status: zod.literal("success") })
    .safeParse(result);

  return parsed.success;
}

export function isFailure<E>(result: unknown): result is Failure<E> {
  const parsed = zod
    .object({ status: zod.literal("failure") })
    .safeParse(result);

  return parsed.success;
}
