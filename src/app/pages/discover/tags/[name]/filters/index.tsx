import { useParams, useSearchParams } from "wouter"

import * as RemoteData from "@/lib/remote-data"
import { useBusinesses } from "@/features/business/stores"
import { Url, Extract, Filter as F } from "@/features/business/lib"

import * as Form from "@/components/filter"
import * as Filter from "@/features/business/components/filter"

import * as Scroll from "@/components/scroll"
import { PathParameterError } from "@/lib/errors/ui"
import { useCity } from "@/hooks"

export function Filters() {
  const city = useCity()
  const [params] = useSearchParams()
  const { name } = useParams()

  if (name === undefined) {
    const tag = "missing"
    const details = { tag } as const
    const parameter = "name"
    const schema = `/discover/:city/tags/:name/filters`
    throw new PathParameterError(parameter, schema, details)
  }

  const base = `/discover/${city}/tags/${name}`

  const remoteData = useBusinesses()
  const data = RemoteData.map(remoteData, (businesses) => {
    const payments = Extract.payments(businesses)
    const amenities = Extract.amenities(businesses)
    const categories = Extract.categories(businesses)

    const category = params.get("category")
    const subcategories =
      category === null
        ? []
        : Extract.subcategories(F.byCategory(category, businesses))

    const towns = Extract.towns(F.byCity(city, businesses))

    return {
      payments,
      amenities,
      categories,
      subcategories,
      towns,
    }
  })

  return (
    <section className="min-h-screen">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Form.Form>
        <Form.Header.Root>
          <Form.Header.Back />
          <Form.Header.Content.Root>
            <Form.Header.Content.Title>Filter Tag</Form.Header.Content.Title>
            <Form.Header.Content.Subtitle>
              <span>Filter business tagged </span>
              <span className="capitalize font-semibold">{name}</span>
            </Form.Header.Content.Subtitle>
          </Form.Header.Content.Root>

          <Form.Header.Apply href={`${base}/?${params.toString()}`} />
        </Form.Header.Root>

        <Form.Reset
          href={`${base}/filters?${Url.Filter.reset(params).toString()}`}
        />

        {RemoteData.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={6} />,
          onSuccess: ({ categories }): React.ReactNode => {
            return (
              <Filter.Field
                label="categories"
                param="category"
                select="single"
                values={categories}
              />
            )
          },
        })}

        {RemoteData.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={15} />,
          onSuccess: ({ subcategories }): React.ReactNode => {
            return (
              <Filter.Field
                label="subcategories"
                param="subcategory"
                select="multiple"
                values={subcategories}
                subfield
              />
            )
          },
        })}

        {RemoteData.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={10} />,
          onSuccess: ({ towns }): React.ReactNode => {
            return (
              <Filter.Field
                label="towns"
                param="town"
                select="multiple"
                values={towns}
              />
            )
          },
        })}

        {RemoteData.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={15} />,
          onSuccess: ({ amenities }): React.ReactNode => {
            return (
              <Filter.Field
                label="amenities"
                param="amenity"
                select="multiple"
                values={amenities}
              />
            )
          },
        })}

        {RemoteData.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={15} />,
          onSuccess: ({ payments }): React.ReactNode => {
            return (
              <Filter.Field
                label="payments"
                param="payment"
                select="multiple"
                values={payments}
              />
            )
          },
        })}
      </Form.Form>

      <div className="h-6" />
    </section>
  )
}
