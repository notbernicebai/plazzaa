import { createContext, useContext, useEffect, useState } from "react";

import { StatusError } from "../components/StatusError";
import { StatusLoading } from "../components/StatusLoading";

import { fetchAllBusinesses, fetchAllCategories, fetchAllThemes } from "../api";

import {
  failure,
  pending,
  PendingResult,
  success,
} from "../lib/awaited-result";
import { prop } from "../lib/record-helpers";
import { getBy, group, preferentialSortByName } from "../lib/array-helpers";

import { useBaseUrl } from "./env";
import { Amenity, Business, Category, PaymentOption, Theme } from "../types";
import { FullPage } from "../components/FullPage";

const AMENITIES = [
  "Air Conditioning",
  "Live Music",
  "Outdoor Seating",
  "Parking",
  "Reservations",
  "Restrooms",
  "Televisions",
] as const;

const PAYMENT_OPTIONS = ["CARD", "CASH", "MOBILE", "TRANSFER"] as const;

type Model = Readonly<{
  themes: readonly Theme[];
  businesses: readonly Business[];
  categories: readonly Category[];
  amenities: readonly Amenity[];
  paymentOptions: readonly PaymentOption[];
}>;

type Store = { model: Model };
const ContextData = createContext<Store | null>(null);

export function useContextData() {
  const context = useContext(ContextData);

  if (context === null) {
    const errorMessage = "[NULL CONTEXT]: missing Data provider";
    throw new Error(errorMessage);
  }

  return context;
}

export function ProviderData({ children }: { children: React.ReactNode }) {
  const baseUrl = useBaseUrl();

  const [result, setResult] =
    useState<PendingResult<Model, unknown>>(pending());

  useEffect(() => {
    const promisedBusinesses = fetchAllBusinesses(baseUrl);
    const promisedCategories = fetchAllCategories(baseUrl);
    const promisedThemes = fetchAllThemes(baseUrl);
    const promised = Promise.all([
      promisedBusinesses,
      promisedCategories,
      promisedThemes,
    ]);

    promised
      .then(([businesses, categories, themes]) => {
        setResult(
          success({
            themes,
            businesses,
            categories,
            amenities: AMENITIES,
            paymentOptions: PAYMENT_OPTIONS,
          }),
        );
      })
      .catch((error) => setResult(failure(error)));
  }, [baseUrl]);

  if (result.status === "pending") {
    return (
      <FullPage>
        <StatusLoading text={"loading..."} />
      </FullPage>
    );
  }

  if (result.status === "failure") {
    return (
      <FullPage>
        <StatusError text={"could not fetch application data"} />
      </FullPage>
    );
  }

  return (
    <ContextData.Provider value={{ model: result.value }}>
      {children}
    </ContextData.Provider>
  );
}

function useSelector<Selected>(selector: (model: Model) => Selected) {
  const { model } = useContextData();
  return selector(model);
}

export function useBusiness(id: string): Business {
  return useSelector(({ businesses }) => getBy("id")(businesses, id));
}

export function useBusinesses(): readonly Business[] {
  return useSelector(prop("businesses"));
}

export function useBusinessesGrouped(
  groups: readonly string[],
  belongs: (business: Business, group: string) => boolean,
): Map<string, readonly Business[]> {
  return useSelector(({ businesses }) => group(businesses, groups, belongs));
}

export function useTowns(): readonly string[] {
  return useSelector(({ businesses }) => {
    const towns = Array.from(new Set(businesses.map((o) => o.town)));
    return towns.toSorted(new Intl.Collator("en").compare);
  });
}

export function useCities(): readonly string[] {
  return useSelector(({ businesses }) => {
    const cities = Array.from(new Set(businesses.map((o) => o.city)));
    return cities.toSorted(new Intl.Collator("en").compare);
  });
}

// export function useCategories(
//   ordering: readonly string[] = [],
// ): readonly Category[] {
//   return useSelector(({ categories }) =>
//     preferentialSortByName(categories, ordering),
//   );
// }

export function useCategory(name: string): Category {
  return useSelector(({ categories }) => getBy("name")(categories, name));
}

export function useThemes(ordering: readonly string[] = []): readonly Theme[] {
  return useSelector(({ themes }) => preferentialSortByName(themes, ordering));
}

export function useTheme(name: string): Theme {
  return useSelector(({ themes }) => getBy("name")(themes, name));
}

export function useAmenities(): readonly Amenity[] {
  return useSelector(prop("amenities"));
}

export function usePaymentOptions(): readonly PaymentOption[] {
  return useSelector(prop("paymentOptions"));
}

export function useCategories(
  ordering: readonly string[] = [],
): Record<string, readonly string[]> {
  return useSelector(({ categories }) => {
    const sorted = preferentialSortByName(categories, ordering);
    const entries = sorted.map(({ name, types }) => {
      return [name, types.map(prop("name"))] as const;
    });

    return Object.fromEntries(entries);
  });
}
