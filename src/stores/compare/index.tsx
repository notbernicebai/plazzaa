import type { BusinessT } from "@/types/business"
import * as React from "react"

const max = 4

type CompareError = "Overflow"

type T = {
  max: number
  clear: () => void
  getIndex: (business: string) => number | undefined
  includes: (business: string) => boolean
  full: boolean
  items: readonly BusinessT[]
  toggle: (
    business: BusinessT,
    callback?: (
      error: null | CompareError,
      next?: readonly BusinessT[],
    ) => void,
  ) => void
}

const Context = React.createContext<null | T>(null)

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [map, setMap] = React.useState<
    Map<string, { business: BusinessT; index: number }>
  >(new Map())

  const items = React.useMemo(() => {
    return Array.from(map.values()).map((item) => item.business)
  }, [map])

  const full = React.useMemo(() => {
    return map.size === max
  }, [map])

  function includes(business: string): boolean {
    return map.has(business)
  }

  function clear() {
    setMap(() => new Map())
  }

  function toggle(
    business: BusinessT,
    callback?: (
      error: null | CompareError,
      next?: readonly BusinessT[],
    ) => void,
  ): void {
    setMap((map) => {
      if (map.size === max && !includes(business.id)) {
        callback?.("Overflow")
        return map
      }

      const clone = new Map(map)
      const index = clone.size

      clone.has(business.id)
        ? clone.delete(business.id)
        : clone.set(business.id, { business, index })

      callback &&
        callback(
          null,
          Array.from(clone.values()).map((item) => item.business),
        )

      return clone
    })
  }

  function getIndex(business: string): number | undefined {
    return map.get(business)?.index
  }

  return (
    <Context.Provider
      value={{ clear, getIndex, includes, items, toggle, max, full }}
    >
      {children}
    </Context.Provider>
  )
}

export function useCompare() {
  const context = React.useContext(Context)

  if (context === null) {
    throw new Error("missing provider Compare")
  }

  return context
}
