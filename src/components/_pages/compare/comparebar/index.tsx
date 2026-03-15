import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import { useCompare } from "@/stores/compare"

import { Shortlist } from "./shortlist"
import { handle } from "../preview"
import { Dialog } from "@base-ui/react"

export function Comparebar() {
  const compare = useCompare()

  if (compare.items.length === 0) {
    return null
  }

  return (
    <div className="z-1 p-2 flex flex-col gap-2 fixed bottom-0 justify-end w-screen">
      <div
        data-compare-bar
        className={`border ${true ? "border-neutral-200" : "border-primary"}  rounded-e-full rounded-s-full p-4 bg-white backdrop-blur-md`}
      >
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row justify-center items-center gap-1.5">
            {compare.items.map((business) => {
              return (
                <div
                  key={business.id}
                  className="aspect-square relative size-12 rounded-full border-2 border-primary"
                >
                  <Dialog.Trigger handle={handle} payload={business}>
                    <img
                      className="absolute inset-0 rounded-full h-full w-full object-cover"
                      src={business.logo}
                      alt={business.name}
                    />
                  </Dialog.Trigger>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      compare.toggle(business)
                    }}
                    className="translate-x-1/3 -translate-y-1/3 absolute top-0 right-0 bg-red-100 rounded-full p-0.5 border border-red-100"
                  >
                    <Lucide.Trash2 className="stroke-red-400 size-3.5" />
                  </button>
                </div>
              )
            })}
            {Array(4 - compare.items.length)
              .fill(0)
              .map((_, i) => {
                return (
                  <div
                    key={`empty-${i}`}
                    className="bg-neutral-50 aspect-square relative size-12 rounded-full border-dashed opacity-50 border-2 border-neutral-200 flex items-center justify-center"
                  >
                    <Lucide.Plus className="size-5 stroke-neutral-300" />
                  </div>
                )
              })}

            <Shortlist
              businesses={compare.items}
              handleDelete={(business) => compare.toggle(business)}
              handleClear={() => compare.clear()}
            />
          </div>

          <div className="flex flex-row items-center justify-center gap-1">
            {compare.items.length === 0 ? (
              <div className="border border-neutral-100 relative capitalize rounded-e-full rounded-s-full font-medium bg-neutral-50 py-2 px-4 text-neutral-300 text-sm flex flex-row gap-1">
                compare
              </div>
            ) : (
              <Wouter.Link
                href="/compare/side-by-side"
                className="relative capitalize rounded-e-full rounded-s-full font-medium bg-primary py-2 px-4 text-white text-sm flex flex-row gap-1 border border-primary"
              >
                compare
                <span className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 text-xs text-primary bg-white border border-primary rounded-full size-5 font-bold flex items-center justify-center">
                  {compare.items.length}
                </span>
              </Wouter.Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
