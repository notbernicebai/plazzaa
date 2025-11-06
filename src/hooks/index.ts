import { PathParameterError } from "@/lib/errors/ui"
import { useParams } from "wouter"

export function useCity(): string {
  const { city } = useParams()

  if (city === undefined) {
    return "Lagos"
    const tag = "missing"
    const details = { tag } as const
    const parameter = "city"
    const schema = "/discover/:city"
    throw new PathParameterError(parameter, schema, details)
  }

  return city[0].toUpperCase() + city.slice(1)
}
