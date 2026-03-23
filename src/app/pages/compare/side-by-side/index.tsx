import * as Wouter from "wouter"
import * as Lucide from "lucide-react"
import * as React from "react"
import { ScrollArea, Select } from "@base-ui/react"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"
import type { Business } from "@/features/business/types"
import { useCompare } from "@/stores/compare"

import * as Offer from "@/components/offer"
import * as Menu from "@/components/menu"

import { Chip } from "@/components/chip"

type Point = "menu" | "offers" | "location" | "overview" | "amenities"

const points: Readonly<Record<Point, string>> = {
  overview: "Overview",
  menu: "Menu",
  offers: "Offers",
  location: "Location",
  amenities: "Amenities",
} as const

export function SideBySide() {
  const [point, setPoint] = React.useState<Point>("overview")

  const compare = useCompare()

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />

      <Topbar />

      <div className="grow flex flex-col gap-6 p-4">
        <header className="gap-4 flex flex-row justify-between items-center">
          <h1 className="text-neutral-600 text-xl font-semibold">Compare</h1>

          <Select.Root
            items={points}
            defaultValue="overview"
            onValueChange={(value) => {
              setPoint(value as Point)
            }}
          >
            <Select.Trigger className="flex flex-row gap-2 justify-between items-center py-2 px-2 border border-neutral-200 rounded-lg w-42">
              <Select.Value className="text-neutral-600 text-sm font-semibold" />
              <Select.Icon className="">
                <Lucide.ChevronDown className="stroke-neutral-400 size-5" />
              </Select.Icon>
            </Select.Trigger>

            <Select.Portal>
              <Select.Backdrop />
              <Select.Positioner sideOffset={4}>
                <Select.ScrollUpArrow />
                <Select.Popup className="bg-white border border-neutral-200 rounded-lg w-42 p-1">
                  <Select.List className=" flex flex-col gap-1">
                    {Object.entries(points).map(([slug, label]) => {
                      return (
                        <Select.Item
                          key={slug}
                          value={slug}
                          className="flex flex-row py-1 px-2 text-neutral-500 text-sm data-selected:text-white data-selected:bg-primary/80 rounded-lg"
                        >
                          <Select.ItemText className="">
                            {label}
                          </Select.ItemText>
                        </Select.Item>
                      )
                    })}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </header>

        {compare.items.length === 0 ? (
          <NoItems />
        ) : (
          <CompareList>
            {compare.items.map((item, index) => {
              return (
                <Card
                  key={item.id}
                  point={point}
                  business={item}
                  index={index}
                />
              )
            })}
            {Array(compare.max - compare.items.length)
              .fill(0)
              .map((_, i) => {
                return (
                  <button
                    key={`empty-${i}`}
                    data-slider-card={compare.items.length + i}
                    className="snap-start flex flex-col gap-2 items-center justify-center border border-dashed border-neutral-200 rounded-3xl"
                    onClick={() => {
                      history.back()
                    }}
                  >
                    <Lucide.Plus className="stroke-neutral-400 size-6" />
                    <span className="text-neutral-400 text-sm">
                      Add Another Business
                    </span>
                  </button>
                )
              })}
          </CompareList>
        )}
      </div>
    </section>
  )
}

function NoItems() {
  return (
    <Wouter.Link href="/search/results" className="contents">
      <div className="grow gap-4 flex flex-col items-center justify-center pb-28">
        <div className="flex justify-center items-center flex-col gap-2 pt-4">
          <div className="flex justify-center items-center">
            <img
              src="/graphics/rsbckttu.png"
              alt="no items on offer"
              className="h-60 object-cover rounded-2xl"
            />
          </div>
          <span className="text-neutral-400 text-lg font-medium">
            Nothing to compare
          </span>
          <Chip color="neutral" fill="light" size="sm">
            <Lucide.Plus className="size-4.5 stroke-3" />
            Add
          </Chip>
        </div>
      </div>
    </Wouter.Link>
  )
}

function CompareList({ children }: React.PropsWithChildren<{}>) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState<number>(0)
  const [currentIndex, setCurrentIndex] = React.useState(0)

  React.useEffect(() => {
    const viewport = ref?.current

    if (viewport === null) {
      return
    }

    const width = viewport.getBoundingClientRect().width
    setWidth(width)

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries.find((entry) => entry.isIntersecting)

        if (target === undefined) {
          return
        }

        const index = target.target.getAttribute("data-slider-card") ?? 0
        setCurrentIndex(+index)
      },
      {
        root: viewport,
        threshold: 0.5,
      },
    )

    const cards = viewport.querySelectorAll("[data-slider-card]")

    Array.from(cards.entries()).forEach(([, card]) => {
      observer.observe(card)
    })
  }, [])

  React.useEffect(() => {}, [])

  return (
    <>
      <div className="flex flex-row gap-1 items-center justify-center">
        {Array(4)
          .fill(0)
          .map((_, i) => {
            if (currentIndex === i) {
              return (
                <div className="size-2 bg-primary border border-primary rounded-full transition-all"></div>
              )
            }

            return (
              <div className="size-2 bg-white border border-neutral-300 rounded-full transition-all"></div>
            )
          })}
      </div>
      <ScrollArea.Root>
        <ScrollArea.Viewport
          className="w-full snap-x snap-mandatory"
          ref={ref}
          data-slider-viewport
        >
          <ScrollArea.Content
            className="grid grid-cols-4 gap-2"
            style={{ width: `${width * 4 + 24}px` }}
          >
            {children}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </>
  )
}

function Card({
  point,
  business,
  index,
}: {
  point: Point
  business: Business
  index: number
}) {
  return (
    <article
      data-slider-card={index}
      className="flex flex-col border border-neutral-200 rounded-3xl snap-start"
    >
      <div className="w-full h-40 relative rounded-t-3xl overflow-hidden">
        <img
          alt={business.name}
          src={business.logo}
          className="absolute size-full object-cover object-center"
        />
      </div>
      <div className="grow p-4 flex flex-col gap-4">
        <header className="">
          <h3 className="text-neutral-700 font-semibold text-xl leading-none">
            {business.name}
          </h3>
          <Wouter.Link
            href={`/business/${business.id}/profile/home`}
            className="py-1"
          >
            <span className="whitespace-nowrap text-blue-500 text-sm font-medium">
              View Business
            </span>
          </Wouter.Link>
        </header>

        <div className="grow flex flex-col">
          {point === "overview" && <Overview business={business} />}
          {point === "location" && <Location business={business} />}
          {point === "offers" && <Offer.List business={business} lite />}
          {point === "menu" && <Menu.List business={business} />}
          {point === "amenities" && <Amenities business={business} />}
        </div>
      </div>

      <div className="h-2" />
    </article>
  )
}

function Overview({ business }: { business: Business }) {
  return <p className="text-sm text-neutral-500">{business.description}</p>
}

function Location({ business }: { business: Business }) {
  /**
   * @link https://developers.google.com/maps/documentation/urls/get-started#directions-action
   * */
  const name: string = encodeURIComponent(business.name)
  const address: string = encodeURIComponent(business.street)
  const mapsUrl: string = `https://www.google.com/maps/dir/?api=1&destination=${name},${address}`

  return (
    <a
      href={`${mapsUrl}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open google maps and show directions to ${name}`}
      className="contents"
    >
      <div className="grow flex flex-col justify-between gap-3 bg-white border border-neutral-200 p-2 rounded-lg">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-neutral-600 font-medium">
            {business.town}, {business.city}
          </p>
          <p className="text-sm text-neutral-400">{business.street}</p>
        </div>

        <Chip color="neutral" fill="light" size="xs">
          Open
        </Chip>
      </div>
    </a>
  )
}

function Amenities({ business }: { business: Business }) {
  return (
    <ul className="">
      {business.amenities.toSorted().map((item) => {
        return (
          <li
            key={item}
            className="py-4 border-b border-neutral-200 last:border-none"
          >
            <div className="text-neutral-400 text-sm">{item}</div>
          </li>
        )
      })}
    </ul>
  )
}
