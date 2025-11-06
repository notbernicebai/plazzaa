type Key = "rating"
type Ord = "asc" | "dsc"

export function set(
  params: URLSearchParams,
  [key, ord]: [Key, Ord],
): URLSearchParams {
  const clone = new URLSearchParams(params)
  const cleared = clear(clone)
  clone.set("sort", `${key}_${ord}`)
  return cleared
}

export function clear(params: URLSearchParams): URLSearchParams {
  const clone = new URLSearchParams(params)
  clone.delete("sort")
  return clone
}

export function reset(params: URLSearchParams): URLSearchParams {
  return clear(params)
}
