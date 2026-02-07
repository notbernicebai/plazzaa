import * as Lucide from "lucide-react"
import type { SpecialOffer } from "@/types/special-offer"
import { calculateOfferDiscountPercentage } from "@/utils/offer"
import { Chip } from "@/components/chip"

export function DiscountChip({ offer }: { offer: SpecialOffer }) {
  const discountPercentage = calculateOfferDiscountPercentage(offer)

  if (discountPercentage === undefined) {
    return undefined
  }

  return (
    <Chip size="xs" color="secondary" fill="dark">
      <Lucide.BadgePercentIcon className="stroke-secondary fill-primary size-4" />
      {discountPercentage}% off
    </Chip>
  )
}
