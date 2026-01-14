const id: unique symbol = Symbol("ProblemDetail")

export interface ProblemDetail {
  [id]: true
  type: "about:blank"
  title: string
  status: number
  instance: string
  detail: string
}

export function create(
  details: Omit<ProblemDetail, typeof id | "type">,
): ProblemDetail {
  return {
    [id]: true,
    type: "about:blank",
    status: details.status,
    title: details.title,
    instance: details.instance,
    detail: details.detail,
  }
}

export function isProblemDetail(value: unknown): value is ProblemDetail {
  const isObject = typeof value === "object"
  const isNotNull = value !== null
  const isBranded = (value as any)[id] === true
  return isObject && isNotNull && isBranded
}
