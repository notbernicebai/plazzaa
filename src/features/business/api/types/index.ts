import type { PriceSpecification } from "@/types/price-specification"
import type { Weekday } from "@/types/weekday"

export type Business = {
  amenities: Readonly<Record<"name", string>[]>
  businessCategory: [string, ...string[]]
  businessSubCategory: readonly string[]
  city: string
  description: string
  id: string
  logo: { contentUrl: { url: string } }
  name: string
  paymentOptions: readonly string[]
  rating: number
  street: string
  telephone: string
  themes: Readonly<Record<"id" | "name", string>[]>
  town: string
  openingHours: readonly { opens: string; closes: string; dayOfWeek: Weekday }[]
  minGroupSize?: number | null
  maxGroupSize?: number | null
  ambienceTypes?: readonly string[]
  averageSpent?: PriceSpecification | null
  costOfReservation?: PriceSpecification | null
  imageGallery?: Readonly<
    Record<
      string,
      {
        id?: string
        name?: string
        contentSize?: string
        contentUrl: { url: string; altText?: string }
      }
    >
  > | null
  occasions?: readonly string[]
  vibeTypes?: readonly string[]
}
