import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import * as Logo from "@/components/logo"
import { NavigationMenu } from "@/components/nav-menu"

type TopbarProps = {}
export function Topbar({}: TopbarProps) {
  return (
    <nav className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-4">
      <Wouter.Link href="/">
        <Logo.Root>
          <Logo.Icon bg="fill-primary" letter="fill-white" size="md" />
          <Logo.Text color="black" size="md" />
        </Logo.Root>
      </Wouter.Link>

      <div className="flex items-center">
        <Wouter.Link href="#">
          <div className="mr-2 py-2 px-4 bg-neutral-800 text-white font-bold text-xs rounded-s-full rounded-e-full">
            Join
          </div>
        </Wouter.Link>

        <Wouter.Link href="/search" className="p-2">
          <Lucide.Search className="size-5 stroke-neutral-600" />
        </Wouter.Link>

        <div className="p-2">
          <NavigationMenu color="neutral" />
        </div>
      </div>
    </nav>
  )

  // return (
  //   <div>
  //     <section className="w-full py-6 px-4 grid grid-cols-3">
  //       <button
  //         type="button"
  //         className="flex gap-1 items-center"
  //         onClick={() => history.back()}
  //       >
  //         <ChevronLeftIcon className="text-neutral-400 size-6" />
  //       </button>
  //
  //       <div className="place-self-center">
  //         <LinkWouter href={`/discover/${city}`}>
  //           <Logo.Root>
  //             <Logo.Icon bg="fill-primary" letter="fill-white" size="md" />
  //           </Logo.Root>
  //         </LinkWouter>
  //       </div>
  //
  //       <div className="place-self-end">
  //         <NavigationMenu color="neutral" />
  //       </div>
  //     </section>
  //   </div>
  // )
}
