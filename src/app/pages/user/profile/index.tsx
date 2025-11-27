import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"
import {
  ChevronRightIcon,
  ClockIcon,
  HeadsetIcon,
  HeartIcon,
  LockIcon,
  LogOutIcon,
  MapPinned,
  PhoneIcon,
  StarIcon,
  UserRoundIcon,
  type LucideIcon,
} from "lucide-react"
import { Link } from "wouter"

export function Profile() {
  return (
    <section className="h-svh flex flex-col">
      <Topbar />
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <div className="p-6 grow flex flex-col gap-16">
        <Hero>
          <HeroAvatar />
          <HeroContent />
        </Hero>

        <ul className="flex flex-col gap-8">
          <li>
            <ShowLocation location="Lagos" />
          </li>

          <li>
            <Item icon={HeartIcon} text="Saved" href="#" />
          </li>

          <li>
            <Item icon={LockIcon} text="Change password" href="#" />
          </li>

          <li>
            <Item icon={ClockIcon} text="Recent activity" href="#" />
          </li>

          <Divider />

          <li>
            <Item icon={HeadsetIcon} text="Help Center" href="#" />
          </li>

          <li>
            <Item icon={PhoneIcon} text="Contact Us" href="#" />
          </li>

          <li>
            <Item icon={StarIcon} text="Rate Us" href="/rate-us" />
          </li>

          <Divider />

          <li>
            <Item icon={LogOutIcon} text="Sign out" href="/auth/sign-out" />
          </li>
        </ul>
      </div>
    </section>
  )
}

function Hero({ children }: React.PropsWithChildren<{}>) {
  return <div className="flex flex-row gap-6 items-center">{children}</div>
}

function HeroAvatar() {
  return (
    <div className="h-28 w-28 bg-neutral-50 border-1 border-neutral-100 rounded-full flex justify-center items-center">
      <UserRoundIcon className="size-16 text-neutral-200" />
    </div>
  )
}

function HeroContent() {
  return (
    <div className="flex flex-col gap-4 grow">
      <header className="flex flex-col">
        <h1 className="font-sora font-bold text-base text-neutral-700 capitalize">
          johnattah doe
        </h1>

        <p className="font-sora font-light text-sm text-neutral-400">
          johnattah.doe@gmail.com
        </p>
      </header>

      <Link
        href="#"
        className="bg-primary/90 px-6 py-2 rounded-xl w-min whitespace-nowrap"
      >
        <span className="font-sora text-sm text-white font-light">
          Edit Profile
        </span>
      </Link>
    </div>
  )
}

function Item({
  href,
  text,
  icon: Icon,
}: {
  href: string
  text: string
  icon: LucideIcon
}) {
  return (
    <Link href={href}>
      <div className="flex flex-row gap-4 justify-between items-center">
        <Icon className="size-5 text-neutral-500" />
        <div className="grow">
          <span className="font-sora text-neutral-500 text-base">{text}</span>
        </div>
        <ChevronRightIcon className="size-5 text-neutral-500" />
      </div>
    </Link>
  )
}

function ShowLocation({ location }: { location: string }) {
  return (
    <div className="flex flex-row gap-4 justify-between items-center">
      <MapPinned className="size-5 text-neutral-500" />
      <span className="grow font-sora text-neutral-500 text-base">
        Location
      </span>
      <span className="font-sora text-neutral-400 text-xs pr-2">
        {location}
      </span>
    </div>
  )
}

function Divider() {
  return <div className="h-px bg-neutral-200" />
}
