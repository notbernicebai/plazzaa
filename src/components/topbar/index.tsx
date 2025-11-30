import { Link as LinkWouter } from "wouter"
import { ChevronLeftIcon, UserRoundIcon } from "lucide-react"

import * as Logo from "@/components/logo"
import { Menu } from "@/components/menu"
import { useCity } from "@/hooks"

type TopbarProps = {}
export function _({}: TopbarProps) {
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
        <div className="place-self-end flex flex-row gap-4 justify-between items-center">
          <UserRoundIcon className="size-6 text-neutral-400" />
          <Menu color="neutral" />
        </div>
      </section>
    </div>
  )
}

export function Topbar() {
  const city = useCity()

  return (
    <div>
      <section className="w-full py-6 px-4 flex flex-row items-center justify-between">
        <div className="">
          <LinkWouter href={`/discover/${city}`}>
            <Logo.Root>
              <Logo.Icon bg="fill-primary" letter="fill-white" size="md" />
              <Logo.Text size="md" color="black" />
            </Logo.Root>
          </LinkWouter>
        </div>
        <div className="place-self-end flex flex-row gap-4 justify-between items-center">
          <LinkWouter href="/user/profile">
            <UserRoundIcon className="size-6 text-neutral-400" />
          </LinkWouter>
          <Menu color="neutral" />
        </div>
      </section>
    </div>
  )
}
