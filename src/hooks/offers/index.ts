import { fromParams, isEmpty, removeParams } from "@/lib/offers"
import * as Wouter from "wouter"

export function useSearchTerm() {
  const [params] = Wouter.useSearchParams()
  return params.get("search") ?? ""
}

const OFFERS_TABS = [
  "all",
  "new",
  "today",
  "weekend",
  "coming-soon",
  "expiring-soon",
] as const
type OffersTab = (typeof OFFERS_TABS)[number]

function isOffersTab(value: unknown): value is OffersTab {
  return OFFERS_TABS.includes(value as OffersTab)
}

export function useOffersTab(): OffersTab | null {
  const { tab } = Wouter.useParams()

  if (tab === undefined) {
    return "all"
  }

  if (!isOffersTab(tab)) {
    return null
  }

  return tab
}

export function useOffersFilters() {
  const [params, setParams] = Wouter.useSearchParams()

  const filters = fromParams(params)

  return [
    isEmpty(filters) ? null : filters,
    () => setParams(removeParams(params)),
  ] as const
}
