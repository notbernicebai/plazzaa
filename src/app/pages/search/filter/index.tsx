import { useSearchParams } from "wouter"

import * as RemoteData from "@/lib/remote-data"
import { useBusinesses } from "@/features/business/stores"
import { Url, Extract, Filter as F } from "@/features/business/lib"

import * as Form from "@/components/filter"
import * as Filter from "@/features/business/components/filter"

import * as Scroll from "@/components/scroll"

export function SearchFilters() {
  const [params] = useSearchParams()
  const term = params.get("term")
  const base = "/search"

  const remoteData = useBusinesses()
  const data = RemoteData.map(remoteData, (businesses) => {
    const tags = Extract.tags(businesses)
    const payments = Extract.payments(businesses)
    const amenities = Extract.amenities(businesses)
    const cities = Extract.cities(businesses)
    const categories = Extract.categories(businesses)

    const category = params.get("category")
    const subcategories =
      category === null
        ? []
        : Extract.subcategories(F.byCategory(category, businesses))

    const city = params.get("city")

    const towns = city === null ? [] : Extract.towns(F.byCity(city, businesses))

    console.log(tags)

    return {
      tags,
      payments,
      amenities,
      categories,
      subcategories,
      cities,
      towns,
    }
  })

  return (
    <section className="min-h-svh">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Form.Form>
        <Form.Header.Root>
          <Form.Header.Back />
          <Form.Header.Content.Root>
            <Form.Header.Content.Title>Filter</Form.Header.Content.Title>
            <Form.Header.Content.Subtitle>
              {term === null ? (
                <span>Filter all businesses on Plazzaa</span>
              ) : (
                <>
                  <span>Filter search for </span>
                  <span className="font-semibold">"{term}"</span>
                </>
              )}
            </Form.Header.Content.Subtitle>
          </Form.Header.Content.Root>
          <Form.Header.Apply href={`${base}/results/?${params.toString()}`} />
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
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={24} />,
          onSuccess: ({ tags }): React.ReactNode => {
            return (
              <Filter.Field
                label="tags"
                param="tag"
                select="multiple"
                values={tags}
              />
            )
          },
        })}

        {RemoteData.fold3Unsafe(data, {
          onNone: (): React.ReactNode => <Form.Skeleton.Field count={3} />,
          onSuccess: ({ cities }): React.ReactNode => {
            return (
              <Filter.Field
                label="cities"
                param="city"
                select="single"
                values={cities}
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
                subfield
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
