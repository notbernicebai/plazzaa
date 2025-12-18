import React from "react"
import type { Menu as MenuT, MenuItem } from "../types"
import { XIcon } from "lucide-react"

type ItemProps = { item: MenuItem }
export function Item({ item }: ItemProps) {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  })

  return (
    <li className="border-b-1 border-neutral-100">
      <article className="px-8 py-6 flex flex-col gap-2">
        <h2 className="font-sora text-neutral-600 font-medium text-base">
          {item.name}
        </h2>
        <p className="font-sora text-neutral-400 text-sm">{item.description}</p>
        <div className="font-sora text-primary text-base font-bold">
          {formatter.format(item.priceSpecification.price)}
        </div>
      </article>
    </li>
  )
}

type ListProps = {}
export function List({ children }: React.PropsWithChildren<ListProps>) {
  return <ul className="grow flex flex-col">{children}</ul>
}

type ShowMoreProps = { handleClick: () => void }
export function ShowMore({ handleClick }: ShowMoreProps) {
  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full border-b-1 border-neutral-300 flex flex-col justify-center items-center py-4"
    >
      <span className="font-sora text-neutral-400 text-xs">Show More</span>
    </button>
  )
}

type MenuProps = { menu: MenuT }
export function Menu({ menu }: MenuProps) {
  const [count, setCount] = React.useState(5)

  return (
    <>
      <List>
        {menu.length === 0 ? (
          <NoItems />
        ) : (
          <>
            {menu.slice(0, count).map((item) => {
              return <Item key={item.id} item={item} />
            })}
          </>
        )}
      </List>
      {count < menu.length && (
        <ShowMore handleClick={() => setCount(count + 5)} />
      )}
    </>
  )
}

export function Skeleton() {
  return (
    <>
      <ul className="flex flex-col">
        {[0, 1, 2, 3, 4].map((index) => {
          return (
            <li key={index} className="border-b-1 border-neutral-100">
              <article className="px-8 py-4 flex flex-col gap-2">
                <div className="w-40 h-6 bg-neutral-100 border-neutral-200 border-1 rounded-sm animate-pulse" />
                <div className="flex flex-col gap-1">
                  <div className="w-full h-4 bg-neutral-100 border-neutral-200 border-1 rounded-xs animate-pulse" />
                  <div className="w-1/2 h-4 bg-neutral-100 border-neutral-200 border-1 rounded-xs animate-pulse" />
                </div>
                <div className="w-30 h-6 bg-neutral-100 border-neutral-200 border-1 rounded-xs animate-pulse" />
              </article>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-col justify-center items-center py-4">
        <div className="w-16 h-4 bg-neutral-100 border-neutral-200 border-1 rounded-xs animate-pulse" />
      </div>
    </>
  )
}

function NoItems() {
  return (
    <section className="grow px-8 py-6 flex flex-col items-center justify-center gap-2">
      <XIcon className="text-neutral-500 size-8" />
      <h3 className="font-sora font-semibold text-lg text-neutral-600">
        No Menu Items
      </h3>
      <span className="font-sora text-netural-300 text-sm text-center text-neutral-500">
        Unfortunately this business does not currently have any menu items
        listed. Check back later.
      </span>
    </section>
  )
}
