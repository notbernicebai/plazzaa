import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as Icons from "@/assets/icons"
import { searchDialogHandle } from "@/components/search"

import { Dialog } from "@base-ui/react/dialog"
import { sidebarDialogHandle } from "../sidebar"
import { useCompare } from "@/stores/compare"
import { compareDialogHandle } from "../compare/view-selected"

type TopbarProps = {}
export function Topbar({}: TopbarProps) {
  const compare = useCompare()

  return (
    <>
      <div className="h-14" />

      <nav className="fixed top-0 lef-0 w-full h-14 bg-white border-b border-neutral-200 grid grid-cols-3 px-6 z-1">
        <Wouter.Link href="/" className="contents">
          <div className="flex items-center justify-start">
            <div className="flex items-center">
              <Icons.LogoPrimary className="size-6" />
              <span className="-ml-1 text-neutral-800 font-semibold text-xl font-fredoka tracking-tight">
                lazzaa
              </span>
            </div>
          </div>
        </Wouter.Link>

        <div className="gap-2 flex items-center">
          {/* <Dialog.Trigger */}
          {/*   handle={sidebarDialogHandle} */}
          {/*   className="flex gap-1 justify-center items-center" */}
          {/* > */}
          {/*   <Lucide.TextAlignJustify className="size-5 text-neutral-600" /> */}
          {/* </Dialog.Trigger> */}
        </div>

        <div className="flex justify-end items-center gap-4">
          {0 < compare.items.length && (
            <Dialog.Trigger handle={compareDialogHandle}>
              <div className="relative bg-primary rounded-full p-1.5">
                <Lucide.GitCompareArrows className="size-5 stroke-white" />
                <span className="size-4 flex items-center justify-center text-xxs font-bold text-primary rounded-full bg-white border border-primary absolute top-0 right-0 -translate-y-1/3 translate-x-1/3">
                  {compare.items.length}
                </span>
              </div>
            </Dialog.Trigger>
          )}

          <Dialog.Trigger handle={searchDialogHandle}>
            <Lucide.Search className="size-5 stroke-neutral-600" />
          </Dialog.Trigger>

          <Dialog.Trigger
            handle={sidebarDialogHandle}
            className="flex gap-1 justify-center items-center"
          >
            <Lucide.TextAlignJustify className="size-5 text-neutral-600" />
          </Dialog.Trigger>
        </div>
      </nav>
    </>
  )
}
