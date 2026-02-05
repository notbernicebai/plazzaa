import type { SpecialOffer } from "@/types/special-offer"

export function calculateOfferDiscountPercentage(
  offer: SpecialOffer,
): number | undefined {
  const original = offer.originalPrice.price
  const discount = offer.discountPrice?.price

  if (discount === undefined || original === 0) return

  return Math.round((discount * 100) / original)
}
