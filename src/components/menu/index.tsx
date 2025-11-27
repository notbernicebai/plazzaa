import { Link as LinkWouter, useLocation } from "wouter"
import { Dialog } from "@base-ui-components/react"
import {
  ChartNoAxesGanttIcon,
  CompassIcon,
  ExternalLinkIcon,
  SearchIcon,
  StarIcon,
  UserRoundIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import { type PropsWithChildren } from "react"

import { useCity } from "@/hooks"

type MenuProps = { color: "neutral" | "white" }
export function Menu({ color }: MenuProps) {
  const city = useCity()
  const [wouterLocation] = useLocation()

  return (
    <Dialog.Root>
      <Dialog.Trigger className="flex gap-1 justify-center items-center">
        <ChartNoAxesGanttIcon
          className={`size-6 ${color === "neutral" ? "text-neutral-400" : "text-white"}`}
        />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Popup className="">
          <div className="fixed inset-0 bg-neutral-800 z-10 py-10 px-8">
            <div className="flex flex-col h-full gap-24 pb-8">
              <div className="grid grid-cols-3">
                <span />
                <span className="font-sora text-lg font-medium text-neutral-200 justify-self-center">
                  Menu
                </span>
                <Dialog.Close className="justify-self-end">
                  <XIcon className="size-6 text-neutral-200" />
                </Dialog.Close>
              </div>

              <Navigation>
                <NavigationItem
                  active={
                    wouterLocation.startsWith(`/discover`) &&
                    !wouterLocation.includes("/Plazzaa Picks")
                  }
                  icon={CompassIcon}
                  text="Discover"
                  href={`/discover/${city}`}
                />

                <NavigationItem
                  active={wouterLocation.startsWith("/search")}
                  icon={SearchIcon}
                  text="Search"
                  href="/search"
                />

                <NavigationItem
                  active={wouterLocation.startsWith(
                    "/discover/tags/Plazzaa Picks",
                  )}
                  icon={StarIcon}
                  text="Picks"
                  href={`/discover/${city}/tags/Plazzaa Picks`}
                />

                <NavigationItem
                  active={
                    wouterLocation.startsWith("/user") ||
                    wouterLocation.startsWith("/auth")
                  }
                  icon={UserRoundIcon}
                  text="Account"
                  href={`/auth/sign-in`}
                />
              </Navigation>

              <LinkWouter href="/rate-us">
                <div className="flex flex-row gap-2 justify-center items-center">
                  <div className="font-sora font-medium text-sm text-neutral-500 flex flex-row items-center justify-center">
                    Enjoying Plazzaa? Give us feedback
                  </div>
                  <ExternalLinkIcon className="text-neutral-500 size-4" />
                </div>
              </LinkWouter>

              <div className="font-sora font-medium text-xs text-neutral-500 flex flex-row items-center justify-center">
                {__APP_CODENAME__}/{__APP_VERSION__}
              </div>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

type ItemProps = {
  icon: LucideIcon
  text: string
  active: boolean
  href: string
}

export function NavigationItem({
  active,
  icon: Icon,
  text,
  href,
}: PropsWithChildren<ItemProps>) {
  return (
    <li>
      <div className="flex flex-row justify-between">
        <LinkWouter href={href} className="w-full">
          <div
            className={`
              grow
              flex gap-2 justify-center items-center 
              ${active ? "text-neutral-200" : "text-neutral-500"}
            `}
          >
            <Icon className="size-6" />
            <span className="font-sora font-medium text-xl">{text}</span>
          </div>
        </LinkWouter>
      </div>
    </li>
  )
}

function Navigation({ children }: PropsWithChildren<{}>) {
  return (
    <nav className="grow">
      <ul className="flex flex-col gap-8">{children}</ul>
    </nav>
  )
}
