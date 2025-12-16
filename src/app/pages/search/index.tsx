import { useEffect, useRef, useState, type ReactNode } from "react"
import { Link, Link as LinkWouter, useLocation, useSearchParams } from "wouter"
import { Form } from "@base-ui-components/react/form"
import { Field } from "@base-ui-components/react/field"
import { Input } from "@base-ui-components/react/input"
import { Controller, useForm } from "react-hook-form"
import {
  MapPinIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  StarIcon,
} from "lucide-react"

import * as Scroll from "@/components/scroll"

import { Topbar } from "@/components/topbar"
import { Pill } from "@/components/pill"
import * as RemoteData from "@/lib/remote-data"

import { Extract, Search as BusinessSearch } from "@/features/business/lib"

import { useBusinesses } from "@/features/business/stores"
import type { Business as B } from "@/features/business/types"
import { ICONS } from "@/config"
import { useEnvUnsafe } from "@/stores/env"

export * from "./filter"
export * from "./results"
export { Filters as ResultsFilters } from "./results/filter"

type FormValues = { term: string }

export function Search() {
  const [showCompletions, setShowCompletions] = useState(false)
  const [, setLocation] = useLocation()
  const [params, setParams] = useSearchParams()

  const term = params.get("term") ?? ""

  const defaultValues: FormValues = { term }

  const remoteData = useBusinesses()
  const data = RemoteData.map(remoteData, (businesses) => {
    const completions = BusinessSearch.forTerm(term, businesses)
    return { completions, businesses }
  })

  const {
    control,
    handleSubmit,
    watch,
    setFocus,
    formState: { errors },
  } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues,
  })

  useEffect(() => setFocus("term"), [setFocus])

  useEffect(() => {
    const { unsubscribe } = watch(({ term }) => {
      if (term === undefined) {
        return
      }

      const clone = new URLSearchParams(params)
      clone.set("term", term)
      setParams(clone, { replace: true })
    })
    return () => unsubscribe()
  }, [watch])

  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!showCompletions) return

    const root = document.getElementById("root")
    if (root === null) return

    function handler(event: PointerEvent) {
      if (ref.current === null) return
      const target = event.target as Element
      const clickedOutsideDropdown = !ref.current.contains(target)
      if (clickedOutsideDropdown) setShowCompletions(false)
    }

    root.addEventListener("click", handler)
    return () => root.removeEventListener("click", handler)
  }, [showCompletions])

  return (
    <section className="relative flex flex-col min-h-svh">
      <Scroll.Button.Top />
      <Topbar />

      <section className="p-6 pt-0">
        <div className="relative flex flex-col gap-8" ref={ref}>
          <Form
            className={`
              h-12
              flex justify-center items-stretch gap-2 
              bg-neutral-50 transition p-1 
              outline-2 outline-transparent 
              border-1 border-neutral-100 rounded-full 
              has-focus:shadow-md/10 has-focus:border-neutral-400 has-focus:outline-primary
              ${Object.entries(errors).length !== 0 && "!border-red-200 outline-transparent has-focus:outline-red-600"}
          `}
            onSubmit={handleSubmit(() =>
              setLocation(`/search/results?${params.toString()}`),
            )}
          >
            <div className="w-4" />
            <Controller
              name="term"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "Required",
                },
                pattern: {
                  value: /.*\S.*/,
                  message: "Invalid Search",
                },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                return (
                  <Field.Root className="flex grow justify-between items-center gap-2">
                    <Input
                      id={field.name}
                      {...field}
                      autoComplete="off"
                      placeholder="Search Plazzaa..."
                      onFocus={() => setShowCompletions(true)}
                      className="
                      w-0 grow 
                      font-sora text-base text-neutral-600 
                      border-none outline-none
                      placeholder:text-neutral-400
                      placeholder:truncate
                    "
                    />
                    {errors.slice(0, 1).map((error) => {
                      return (
                        <Pill key={error} color="red" size="sm">
                          {error}
                        </Pill>
                      )
                    })}
                  </Field.Root>
                )
              }}
            />
            {term === "" || 0 < Object.entries(errors).length ? (
              <ButtonFilter href={`/search/filters`} />
            ) : (
              <ButtonSearch />
            )}
          </Form>

          {RemoteData.fold3Unsafe(data, {
            onNone: (): ReactNode => <QuickLinksSkeleton />,
            onSuccess: ({ businesses, completions }): ReactNode => {
              if (showCompletions && 0 < completions.length) {
                return (
                  <CompletionPreview
                    businesses={completions}
                    href={`/search/results?${params.toString()}`}
                  />
                )
              }

              return <QuickLinks businesses={businesses} />
            },
          })}
        </div>
      </section>
    </section>
  )
}

function ButtonSearch() {
  return (
    <button
      type="submit"
      className="h-full rounded-full bg-neutral-200/50 flex items-center justify-center gap-2 px-4"
    >
      <SearchIcon className="size-5 text-primary stroke-3" />
      <span className="font-sora text-primary font-medium text-xs">Search</span>
    </button>
  )
}

type ButtonFilterProps = { href: string }
function ButtonFilter({ href }: ButtonFilterProps) {
  return (
    <LinkWouter
      href={href}
      className="h-full rounded-full aspect-square bg-neutral-200/50 flex items-center justify-center"
    >
      <SlidersHorizontalIcon className="size-5 text-primary stroke-3" />
    </LinkWouter>
  )
}

function CompletionPreview({
  businesses,
  href,
}: {
  businesses: readonly B[]
  href: string
}) {
  if (businesses.length === 0) {
    return null
  }

  const formatter = new Intl.NumberFormat("en-NG", {
    style: "decimal",
    minimumFractionDigits: 1,
  })

  return (
    <div className="z-20 py-4 absolute top-full left-0 w-full">
      <div className="flex flex-col p-6 w-full bg-neutral-50/50 border-neutral-100 border-1 rounded-4xl">
        <ul className="flex flex-col gap-8">
          {businesses.slice(0, 4).map((business) => {
            return (
              <li
                key={business.id}
                className="flex flex-row gap-4 items-stretch"
              >
                <Link
                  href={`/business/${business.id}/profile/home`}
                  className="contents"
                >
                  <div className="border-1 border-neutral-200 rounded-2xl h-24 w-30 shrink-0">
                    <img
                      className="rounded-2xl h-full  w-full object-cover block"
                      src={`${business.logo}`}
                    />
                  </div>

                  <div className="grow flex flex-col gap-1">
                    <div className="flex flex-row justify-between items-center">
                      <address className="flex justify-start items-center gap-1">
                        <MapPinIcon className="text-neutral-400 size-3" />
                        <span className="text-xs font-sora  text-neutral-400 font-light not-italic truncate">
                          {business.town}, {business.city}
                        </span>
                      </address>

                      <div className="flex gap-1 items-center">
                        <StarIcon className="size-3 stroke-secondary fill-secondary" />
                        <span className="text-xs font-semibold font-sora">
                          {formatter.format(business.rating)}
                        </span>
                      </div>
                    </div>

                    <div className="font-sora text-neutral-600 text-sm font-medium line-clamp-1">
                      {business.name}
                    </div>

                    <p className="font-sora text-xs text-neutral-500 line-clamp-3">
                      {business.description}
                    </p>

                    <div />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>

        {4 < businesses.length && (
          <>
            <div className="h-6" />
            <LinkWouter
              href={href}
              className="w-full text-center font-sora font-medium text-sm text-neutral-400 capitalize"
            >
              see all {businesses.length} businesses
            </LinkWouter>
          </>
        )}
      </div>
    </div>
  )
}

type QuickLinksProps = { businesses: readonly B[] }

function QuickLinks({ businesses }: QuickLinksProps) {
  const { APP_ROOT } = useEnvUnsafe()
  const tags = Extract.tags(businesses)
  const cities = Extract.cities(businesses)
  const categories = Extract.categories(businesses)

  return (
    <div className="flex flex-col gap-8">
      <ul className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar snap-x snap-mandatory">
        <li className="snap-start">
          <Link href="/search/results">
            <div className="p-2 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
              <div className="capitalize font-sora text-sm text-neutral-400 whitespace-nowrap">
                All Businesses
              </div>
            </div>
          </Link>
        </li>

        {tags.map((name) => {
          return (
            <li key={name} className="snap-start">
              <Link href={`/search/results?tag=${name}`}>
                <div className="p-2 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
                  <div className="capitalize font-sora text-sm text-neutral-400 whitespace-nowrap">
                    {name}
                  </div>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-2">
        <div className="capitalize font-sora text-sm font-medium text-neutral-600">
          Categories
        </div>

        <ul className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar snap-x snap-mandatory">
          {categories.map((name) => {
            const Icon = ICONS[name] ?? ICONS["default"]

            return (
              <li key={name} className="snap-start">
                <Link href={`/search/results?category=${name}`}>
                  <div className="flex gap-2 items-center p-4 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
                    <Icon className="text-neutral-400 size-4" />
                    <div className="whitespace-nowrap capitalize font-sora text-sm text-neutral-400">
                      {name}
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-2">
        <ul className="flex flex-row gap-2 w-full">
          {cities.map((name) => {
            const image = name.toLowerCase()

            return (
              <li key={name} className="basis-1/2">
                <Link href={`/search/results?city=${name}`}>
                  <div
                    className={`relative aspect-square bg-neutral-50 border-1 border-neutral-100 rounded-2xl`}
                  >
                    <img
                      src={`${APP_ROOT}/images/${image}-compressed.webp`}
                      className="absolute h-full w-full top-0 left-0 rounded-2xl"
                    />
                    <div className="z-10 absolute top-0 left-0 p-4 h-full w-full bg-black/35 rounded-2xl flex justify-start items-end">
                      <span className="font-sora font-bold text-2xl text-white">
                        {name}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function QuickLinksSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-10">
        <div className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar">
          {Array(20)
            .fill(0)
            .map((_, index) => {
              const count = 5 + Math.floor(Math.random() * 8)
              const text = "x".repeat(count)
              return (
                <div key={index}>
                  <div className="p-2 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
                    <div className="capitalize font-sora text-sm text-transparent whitespace-nowrap">
                      {text}
                    </div>
                  </div>
                </div>
              )
            })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="capitalize font-sora text-sm font-medium text-neutral-600">
          Categories
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar">
            {Array(20)
              .fill(0)
              .map((_, index) => {
                const count = 5 + Math.floor(Math.random() * 8)
                const text = "x".repeat(count)
                return (
                  <div key={index}>
                    <div className="flex gap-2 items-center p-4 bg-neutral-50 border-1 border-neutral-100 rounded-lg">
                      <div className="text-transparent size-4" />
                      <div className="capitalize font-sora text-sm text-transparent">
                        {text}
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-row gap-2 w-full overflow-x-scroll no-scrollbar">
          {Array(2)
            .fill(0)
            .map((_, index) => {
              const count = 5 + Math.floor(Math.random() * 5)
              const text = "x".repeat(count)
              return (
                <div key={index} className="basis-1/2">
                  <div
                    className={`relative aspect-square bg-neutral-50 border-1 border-neutral-100 rounded-2xl`}
                  >
                    <div className="z-10 absolute top-0 left-0 p-4 h-full w-full rounded-2xl flex justify-start items-end">
                      <span className="font-sora font-bold text-2xl text-transparent bg-neutral-50 border-1 border-neutral-100 animate-pulse rounded-lg">
                        {text}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}
