import Zod from "zod/v4"
import { RECOMMENDATION_MAPPINGS } from "@/config"

type RecommendationKey = keyof typeof RECOMMENDATION_MAPPINGS

function isRecommendationKey(value: string): value is RecommendationKey {
  return Object.keys(RECOMMENDATION_MAPPINGS).includes(value)
}

export function getRecommendedTagsFromStore(
  store: Readonly<Record<string, string>>,
): readonly string[] | null {
  const key = "user:onboarding:v0.0.0:step_2:what_are_your_preferred_activities"
  const json = store[key]

  if (json === undefined) return null

  const __ = Zod.array(Zod.string()).safeParse(JSON.parse(json))

  if (__.success === false) return null

  const tags = __.data
    .filter(isRecommendationKey)
    .flatMap((k) => RECOMMENDATION_MAPPINGS[k])

  return [...new Set(tags)]
}

export function getRecommendedCityFromStore(
  store: Readonly<Record<string, string>>,
): string | null {
  const key = "user:onboarding:v0.0.0:step_1:city"
  const json = store[key]

  if (json === undefined) return null

  const __ = Zod.string().safeParse(JSON.parse(json))

  if (__.success === false) return null

  const city = __.data

  return city[0].toUpperCase() + city.slice(1)
}

export function getRecommendedSettingsFromStore(
  store: Readonly<Record<string, string>>,
): {
  city: string
  tags: readonly string[]
} | null {
  const city = getRecommendedCityFromStore(store)
  const tags = getRecommendedTagsFromStore(store)

  if (tags === null || city === null) return null

  return { city, tags }
}
