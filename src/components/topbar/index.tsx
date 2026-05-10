import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import { NavigationMenu } from "@/components/nav-menu"
import * as Icons from "@/assets/icons"
import SearchDialog from "../search"

type TopbarProps = {}
export function Topbar({}: TopbarProps) {
  return (
    <nav className="h-14 bg-white border-b border-neutral-200 grid grid-cols-3 px-6">
      <div className="flex items-center">
        <NavigationMenu color="neutral" />
      </div>

      <Wouter.Link href="/" className="contents">
        <div className="flex items-center justify-center">
          <div className="flex items-center">
            <Icons.LogoPrimary className="size-6" />
            <span className="-ml-1 text-neutral-800 font-semibold text-xl font-fredoka tracking-tight">
              lazzaa
            </span>
          </div>
        </div>
      </Wouter.Link>

      <div className="flex justify-end items-center">
        <SearchDialog>
          <Lucide.Search className="size-5 stroke-neutral-600" />
        </SearchDialog>
      </div>
    </nav>
  )
}
