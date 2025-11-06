import type { Business } from "@/features/business/types"

type Key = "rating"
type Ord = "asc" | "dsc"

type Sorting = readonly [Key, Ord]

export function fromParams(params: URLSearchParams): readonly Sorting[] {
  const sortings = params
    .getAll("sort")
    .map((_) => {
      const [key, order] = _.split("_")
      return [key, order] as const
    })
    .filter(isSort)

  return sortings
}

function isKey(key: unknown): key is Key {
  return key === "rating"
}

function isOrder(order: unknown): order is Ord {
  return order === "asc" || order === "desc"
}

export function isSort(sort: unknown): sort is Sorting {
  if (!Array.isArray(sort)) {
    return false
  }

  const [key, order] = sort
  return isKey(key) && isOrder(order)
}

type SortTarget = Readonly<Record<Key, number>>

export function compare([key, ord]: Sorting) {
  return function (a: SortTarget, b: SortTarget) {
    return ord === "asc" ? a[key] - b[key] : b[key] - a[key]
  }
}

export function apply(
  businesses: readonly Business[],
  by: readonly Sorting[],
): readonly Business[] {
  return by.reduce((p, c) => p.toSorted(compare(c)), businesses)
}
