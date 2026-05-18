import type { BusinessT } from "@/types/business"

export type Filter = {
  amenity: string[]
  tag: string[]
  payment: string[]
  city: string | null
  town: string[]
} & ({ category: null } | { category: string; subcategory: string[] })
// ({ city: null } | { city: string; town: string[] }) &

export const empty: Filter = {
  amenity: [],
  tag: [],
  payment: [],
  city: null,
  town: [],
  category: null,
}

export function fromParams(params: URLSearchParams): Filter {
  const city = params.get("city")
  const town = params.getAll("town")

  const category = params.get("category")
  const subcategory = params.getAll("subcategory")

  const amenity = params.getAll("amenity")
  const tag = params.getAll("tag")
  const payment = params.getAll("payment")

  // const withTown = city === null ? { city } : { city, town }
  const withSubcategory =
    category === null ? { category } : { category, subcategory }

  return {
    amenity,
    tag,
    payment,
    city,
    town,
    // ...withTown,
    ...withSubcategory,
  } as const
}

export function predicate(filter: Filter): (business: BusinessT) => boolean {
  return function (business: BusinessT): boolean {
    const city = filter.city === null ? true : filter.city === business.city

    const town =
      filter.town.length === 0 ? true : filter.town.includes(business.town)

    const category =
      filter.category === null ? true : filter.category === business.category

    const subcategory =
      filter.category === null
        ? true
        : filter.subcategory.length === 0
          ? true
          : filter.subcategory.some((_) => business.subcategories.includes(_))

    const tag =
      filter.tag.length === 0
        ? true
        : filter.tag.some((_) => business.tags.includes(_))

    const amenity =
      filter.amenity.length === 0
        ? true
        : filter.amenity.some((_) => business.amenities.includes(_))

    const payment =
      filter.payment.length === 0
        ? true
        : filter.payment.some((_) => business.payments.includes(_))

    return city && town && category && subcategory && tag && amenity && payment
  }
}

export function size(filter: Filter): number {
  const city = filter.city === null ? 0 : 1 + filter.town.length
  const category = filter.category === null ? 0 : 1 + filter.subcategory.length
  const amenity = filter.amenity.length
  const tag = filter.tag.length
  const payment = filter.payment.length

  return city + category + amenity + tag + payment
}

export function apply(
  filter: Filter,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  return businesses.filter(predicate(filter))
}

export function byCity(
  city: string,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  return businesses.filter((business) => business.city === city)
}

export function byCategory(
  category: string,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  return businesses.filter((business) => business.category === category)
}

export function byTown(
  town: string,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  return businesses.filter((business) => business.town === town)
}

export function byTag(
  tag: string,
  businesses: readonly BusinessT[],
): readonly BusinessT[] {
  return businesses.filter((business) => business.tags.includes(tag))
}
