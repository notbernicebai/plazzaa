import * as Wouter from "wouter"

export function useSearchTerm() {
  const [params] = Wouter.useSearchParams()
  return params.get("search") ?? ""
}

const OFFERS_TABS = [
  "all",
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
  const { offersTab } = Wouter.useParams()

  if (!isOffersTab(offersTab)) {
    return null
  }

  return offersTab
}
