import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import { NavigationMenu } from "@/components/nav-menu"
import * as Icons from "@/assets/icons"
import SearchDialog from "../search"

type TopbarProps = {}
export function Topbar({}: TopbarProps) {
  return (
    <nav className="h-14 bg-white border-b border-neutral-200 flex items-center justify-between px-6">
      <div className="flex flex-row gap-0 items-center">
        <Wouter.Link href="/" className="">
          <div className="relative">
            <Icons.LogoPrimary className="size-6" />
            <span className="top-1/2 right-0 translate-x-19/20 -translate-y-1/2 absolute text-neutral-800 font-semibold text-xl font-fredoka tracking-tight">
              lazzaa
            </span>
          </div>
        </Wouter.Link>
      </div>

      <div className="flex items-center gap-4">
        <SearchDialog>
          <Lucide.Search className="size-5 stroke-neutral-600" />
        </SearchDialog>

        <div className="">
          <NavigationMenu color="neutral" />
        </div>
      </div>
    </nav>
  )
}
