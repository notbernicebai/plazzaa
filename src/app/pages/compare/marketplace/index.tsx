import * as React from "react"
import * as Wouter from "wouter"

import * as RD from "@/lib/remote-data"

import { useBusinesses } from "@/features/business/stores"

import { Topbar } from "@/components/topbar"

import { Searchbar } from "@/components/_pages/compare/searchbar"
import { Comparebar } from "@/components/_pages/compare/comparebar"
import { Card } from "@/components/_pages/compare/card"
import { Pagination } from "@/components/_pages/compare/pagination"

import * as BusinessUtils from "@/utils/business"
import { Preview } from "@/components/_pages/compare/preview"

export function Marketplace() {
  const { page: pageParam = "1" } = Wouter.useParams()
  const [params] = Wouter.useSearchParams()
  const businesses = useBusinesses()

  const searchValue = params.get("search") ?? ""

  const searched = RD.map(businesses, (businesses) => {
    return BusinessUtils.search(searchValue, businesses)
  })

  const withPagination = RD.map(searched, (businesses) => {
    const page = parseInt(pageParam) - 1

    const size = 70
    const start = page * size
    const end = start + size
    const total = Math.ceil(businesses.length / size)
    const prev = 0 < page
    const next = page < total - 1

    const data = businesses.slice(start, end)

    return {
      data: {
        page: data,
        full: businesses,
      },
      pagination: {
        page,
        next,
        prev,
        total,
      },
    }
  })

  React.useEffect(() => {
    setTimeout(() => {
      scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      })
    }, 300)
  }, [pageParam])

  return (
    <section className="min-h-svh flex flex-col relative">
      <Topbar />

      <div className="grow flex flex-col">
        <div className="flex items-center justify-center pt-8 pb-4">
          <img src="/graphics/b7nyqgpx.png" className="object-cover h-44" />
        </div>

        <header className="px-4 py-2 flex flex-col gap-1">
          <h1 className="capitalize text-center text-neutral-600 text-2xl font-semibold">
            find and compare
          </h1>

          <p className="text-neutral-500 text-base text-center">
            Make informed decisions with side-by-side comparisons
          </p>
        </header>

        <div className="px-4 py-4">
          <Searchbar />
        </div>

        {RD.fold3Unsafe(withPagination, {
          onNone: (): React.ReactNode => {
            return null
          },
          onSuccess: ({ data, pagination }): React.ReactNode => {
            if (data.page.length === 0) {
              return null
            }

            return (
              <div className="flex flex-col gap-8 py-8">
                <div className="flex flex-col gap-4">
                  <div className="text-sm text-neutral-400 text-center">
                    Showing {data.page.length} of {data.full.length} results
                  </div>

                  <div className="px-4">
                    <Pagination metadata={pagination} />
                  </div>
                </div>

                <ul className="px-4 flex flex-col gap-4 grow">
                  {data.page.map((business) => {
                    return (
                      <li key={business.id}>
                        <Card business={business} />
                      </li>
                    )
                  })}
                </ul>

                <div className="px-4">
                  <Pagination metadata={pagination} />
                </div>
              </div>
            )
          },
        })}

        <div className="h-28" />
      </div>

      <Comparebar />
      <Preview />
    </section>
  )
}
