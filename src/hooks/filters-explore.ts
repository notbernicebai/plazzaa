import { useEffect } from "react";
import { useLocation, useSearch } from "wouter";

import type { Business, FiltersExplore } from "../types";

function getFilters(): FiltersExplore {
  const filters = useSearch();
  const params = new URLSearchParams(filters);

  return {
    city: "Lagos",
    town: params.get("town") ?? "All",
  };
}

function setFilters(filters: FiltersExplore) {
  const params = new URLSearchParams();

  for (const [k, v] of Object.entries(filters)) params.set(k, v);

  const [baseUrl, setLocation] = useLocation();
  useEffect(() => setLocation(`${baseUrl}?${params}`, { replace: true }));
}

export function applyFilters(
  businesses: readonly Business[],
  { town, city }: FiltersExplore,
) {
  return businesses.filter((o) => {
    let keep = true;
    keep &&= city === o.city;
    keep &&= town === "All" || o.town === town;
    return keep;
  });
}

export function useFiltersExplore() {
  return [getFilters(), setFilters, applyFilters] as const;
}
