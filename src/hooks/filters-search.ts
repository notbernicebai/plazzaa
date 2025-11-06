import { useEffect } from "react";
import { useLocation, useSearch } from "wouter";

import type { Business, FiltersSearch } from "../types";

export function create(filters: Partial<FiltersSearch>): FiltersSearch {
  return { ...empty(), ...filters };
}

export function empty(): FiltersSearch {
  return {
    amenities: [],
    categories: [],
    cities: [],
    paymentOptions: [],
    subcategories: [],
    themes: [],
    towns: [],
  };
}

export function concat(a: FiltersSearch, b: FiltersSearch): FiltersSearch {
  return {
    amenities: [...a.amenities, ...b.amenities],
    categories: [...a.categories, ...b.categories],
    cities: [...a.cities, ...b.cities],
    paymentOptions: [...a.paymentOptions, ...b.paymentOptions],
    subcategories: [...a.subcategories, ...b.subcategories],
    themes: [...a.themes, ...b.themes],
    towns: [...a.towns, ...b.towns],
  };
}

function useGetFilters(): FiltersSearch {
  const filters = useSearch();
  const params = new URLSearchParams(filters);

  return {
    amenities: params.getAll("amenity"),
    categories: params.getAll("category"),
    cities: params.getAll("city"),
    paymentOptions: params.getAll("paymentOption"),
    subcategories: params.getAll("subcategory"),
    themes: params.getAll("tag"),
    towns: params.getAll("town"),
  };
}

const PARAMETER_NAMES: Record<keyof FiltersSearch, string> = {
  amenities: "amenity",
  categories: "category",
  cities: "city",
  paymentOptions: "paymentOption",
  subcategories: "subcategory",
  themes: "tag",
  towns: "town",
};

export function toString(filters: FiltersSearch): string {
  const params = new URLSearchParams();

  for (const [k, vs] of Object.entries(filters)) {
    for (const v of vs.values()) {
      const key = PARAMETER_NAMES[k as keyof FiltersSearch];
      params.append(key, v);
    }
  }

  return params.toString();
}

function useSetFilters(filters: FiltersSearch) {
  const [baseUrl, setLocation] = useLocation();
  const params = toString(filters);
  useEffect(() => setLocation(`${baseUrl}?${params}`, { replace: true }));
}

export function useFilters() {
  return [useGetFilters(), useSetFilters, applyFilters] as const;
}

export function applyFilters(
  {
    towns,
    cities,
    themes,
    categories,
    subcategories,
    amenities,
    paymentOptions,
  }: FiltersSearch,
  businesses: readonly Business[],
) {
  return businesses
    .filter((o) => {
      if (categories.length === 0) return true;

      const xs: Map<string, string[]> = new Map(
        categories.map((c) => [
          c,
          subcategories
            .filter((_) => _.split(":")[0] === c)
            .map((_) => _.split(":")[1]),
        ]),
      );

      if (xs.size === 0) return true;

      const sc = xs.get(o.businessCategory[0]);

      if (sc === undefined) return false;

      if (sc.length === 0) return true;

      return o.businessSubCategory.some((_) => sc.includes(_));
    })
    .filter((o) => {
      if (themes.length === 0) return true;
      return themes.some((_) => o.themes.map((_) => _.name).includes(_));
    })
    .filter((o) => {
      if (towns.length === 0) return true;
      return o.town && towns.includes(o.town);
    })
    .filter((o) => {
      if (cities.length === 0) return true;
      return o.city && cities.includes(o.city);
    })
    .filter((o) => {
      if (amenities.length === 0) return true;
      if (o.amenities === undefined) return false;
      return o.amenities.some(({ name }) => amenities.includes(name));
    })
    .filter((o) => {
      if (paymentOptions.length === 0) return true;
      if (o.paymentOptions === undefined) return false;
      return o.paymentOptions.some((name) => paymentOptions.includes(name));
    });
}
