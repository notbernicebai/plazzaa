export type MenuItem = Readonly<{
  id: string
  name: string
  description?: string
  priceSpecification: Readonly<{
    price: number
    priceCurrency: string
  }>
}>

export type Menu = readonly MenuItem[]
