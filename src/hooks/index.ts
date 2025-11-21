import { useParams } from "wouter"

export function useCity(): string {
  const { city: cityParam } = useParams()
  const cityDefault = "Lagos"
  const cityCached = localStorage.getItem("discover_city")

  const city = cityParam ?? cityCached ?? cityDefault

  localStorage.setItem("discover_city", city)
  return formatCity(city)
}

function formatCity(city: string): string {
  const first = city.slice(0, 1)
  const rest = city.slice(1)
  return first.toUpperCase() + rest
}
