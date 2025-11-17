import React from "react"
import { useParams } from "wouter"

export function useCity(): string {
  const { city: cityParam } = useParams()

  const cityDefault = "Lagos"
  const cityCached = localStorage.getItem("discover_city")

  React.useEffect(() => {
    if (cityParam === undefined) return
    localStorage.setItem("discover_city", cityParam)
  }, [cityParam])

  const city = cityParam ?? cityCached ?? cityDefault
  return formatCity(city)
}

function formatCity(city: string): string {
  const first = city.slice(0, 1)
  const rest = city.slice(1)
  return first.toUpperCase() + rest
}
