import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as Icons from "@/assets/icons"
import { searchDialogHandle } from "@/components/search"

import { Dialog } from "@base-ui/react/dialog"
import { sidebarDialogHandle } from "@/components/sidebar/handle"
import { useCity } from "@/stores/city"
import { selectCityDialogHandle } from "@/components/city/handle"

export function Topbar() {
  const [city] = useCity()

  return (
    <>
      <div className="h-14" />

      <nav className="fixed top-0 lef-0 w-full h-14 bg-white border-b border-neutral-200 flex gap-3 flex-row px-6 z-1">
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

        <div className="grow"></div>

        {/* <div className="flex items-center"> */}
        {/*   <div className="rounded-s-full rounded-e-full border border-neutral-300 flex flex-row gap-1 items-center h-10 w-32 px-2"> */}
        {/*     <Lucide.Search className="size-5 stroke-neutral-600" /> */}
        {/*     <p className="text-xs text-neutral-600">Search...</p> */}
        {/*   </div> */}
        {/* </div> */}

        <Dialog.Trigger className="contents" handle={selectCityDialogHandle}>
          <div className="flex items-center justify-start">
            <div className="rounded-md flex gap-1 px-2 py-1.5 bg-neutral-100">
              <Lucide.MapPinned className="size-3.5 stroke-neutral-600" />
              <p className="text-xs font-semibold text-neutral-700">{city}</p>
            </div>
          </div>
        </Dialog.Trigger>

        <Dialog.Trigger className="contents" handle={searchDialogHandle}>
          <div className="flex gap-1 justify-center items-center">
            <Lucide.Search className="size-5 stroke-neutral-600" />
          </div>
        </Dialog.Trigger>

        <Dialog.Trigger handle={sidebarDialogHandle} className="contents">
          <div className="flex gap-1 justify-center items-center">
            <Lucide.Menu className="h-5 text-neutral-800" />
          </div>
        </Dialog.Trigger>
      </nav>
    </>
  )
}
