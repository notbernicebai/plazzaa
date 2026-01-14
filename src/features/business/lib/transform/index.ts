import type { Business } from "@/features/business/types"
import type { Business as BusinessApi } from "@/features/business/api/types"

export function toBusiness(business: BusinessApi): Business {
  const amenities = business.amenities.map((item) => item.name.trim())
  const [category] = business.businessCategory.map((item) => item.trim())
  const tags = business.themes
    .map((item) => item.name.trim())
    .filter((item) => !/discounts/i.test(item))
  const logo = business.logo.contentUrl.url

  const subcategories = business.businessSubCategory.map((item) => item.trim())
  const city = business.city.trim()
  const town = business.town.trim()
  const rating = business.rating
  const payments = business.paymentOptions
  const name = business.name.trim()
  const id = business.id
  const telephone = business.telephone.trim()
  const description = business.description.trim()
  const street = business.street.trim()

  return {
    amenities,
    category,
    subcategories,
    city,
    town,
    rating,
    payments,
    name,
    id,
    telephone,
    tags,
    logo,
    description,
    street,
  }
}
