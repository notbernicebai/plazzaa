import { Link as LinkWouter } from "wouter"
import { ChevronLeftIcon } from "lucide-react"

import * as Logo from "@/components/logo"
import { NavigationMenu } from "@/components/nav-menu"
import { useCity } from "@/hooks"

type TopbarProps = {}
export function Topbar({}: TopbarProps) {
  const city = useCity()

  return (
    <div>
      <section className="w-full py-6 px-4 grid grid-cols-3">
        <button
          type="button"
          className="flex gap-1 items-center"
          onClick={() => history.back()}
        >
          <ChevronLeftIcon className="text-neutral-400 size-6" />
        </button>

        <div className="place-self-center">
          <LinkWouter href={`/discover/${city}`}>
            <Logo.Root>
              <Logo.Icon bg="fill-primary" letter="fill-white" size="md" />
            </Logo.Root>
          </LinkWouter>
        </div>

        <div className="place-self-end">
          <NavigationMenu color="neutral" />
        </div>
      </section>
    </div>
  )
}
