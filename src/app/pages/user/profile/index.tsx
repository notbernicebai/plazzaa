import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"
import {
  ChevronRightIcon,
  ClockIcon,
  LockIcon,
  MapPinned,
  StarIcon,
  UserRoundIcon,
  UserRoundX,
  type LucideIcon,
} from "lucide-react"
import { Link, Redirect } from "wouter"
import { Edit } from "./edit"
import { useToken } from "@/stores/token"
import * as RemoteData from "@/lib/remote-data"
import * as ProblemDetail from "@/lib/http-problem-detail"
import { CompleteOnboardingMinimal } from "@/components/card/complete-onboarding"
import { useProfile } from "@/stores/user/profile"
import { useStore } from "@/stores/user/store"

export function Profile() {
  const [token, setToken] = useToken()
  const [profile] = useProfile()
  const [store] = useStore()

  const completedOnboarding = RemoteData.map(store, (store) => {
    const completionStatus = store["user:onboarding:v0.0.0:completion_status"]
    return completionStatus === "1"
  })

  console.log(completedOnboarding)

  if (token === null) {
    return <Redirect to="/auth/sign-in" replace />
  }

  if (RemoteData.isFailure(profile)) {
    const error = profile.error

    if (ProblemDetail.isProblemDetail(error) && error.status === 401) {
      setToken(null)
      return <></>
    }
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <div className="p-6 grow flex flex-col">
        <Hero>
          <HeroAvatar />
          <HeroContent>
            {RemoteData.fold3Unsafe(profile, {
              onNone: () => <HeroHeaderSkeleton />,
              onSuccess: ({ name, email }) => (
                <HeroHeader name={name} email={email} />
              ),
            })}
            <EditProfile />
          </HeroContent>
        </Hero>

        <div className="h-8" />

        {RemoteData.fold3Unsafe(completedOnboarding, {
          onNone: () => <></>,
          onSuccess: (status) => {
            if (status) return <></>
            return <CompleteOnboardingMinimal redirect="/user/profile" />
          },
        })}

        <div className="h-8" />

        <ul className="flex flex-col gap-8">
          <li>
            <ShowLocation
              location={localStorage.getItem("discover_city") ?? "Lagos"}
            />
          </li>

          <li>
            <Item
              icon={ClockIcon}
              text="Update Preferences"
              href="/user/onboarding/step-1?redirect=/user/profile"
            />
          </li>

          <li>
            <Item
              icon={LockIcon}
              text="Change password"
              href="/auth/password/forgot"
            />
          </li>

          <Divider />

          <li>
            <Item icon={StarIcon} text="Rate Us" href="/rate-us" />
          </li>

          <Divider />

          <li>
            <Item icon={UserRoundX} text="Sign out" href="/auth/sign-out" />
          </li>
        </ul>
      </div>
    </section>
  )
}

Profile.Edit = Edit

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

function HeroContent({ children }: React.PropsWithChildren<{}>) {
  return <div className="flex flex-col gap-4 grow">{children}</div>
}

type HeroHeaderProps = { name: string; email: string }
function HeroHeader({ name, email }: HeroHeaderProps) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="font-sora font-bold text-base text-neutral-700 capitalize">
        {name}
      </h1>

      <p className="font-sora font-light text-sm text-neutral-400">{email}</p>
    </header>
  )
}

function HeroHeaderSkeleton() {
  return (
    <header className="flex flex-col gap-1">
      <span className="block h-6 w-32 bg-neutral-100 border-1 border-neutral-200 animate-pulse rounded-lg" />

      <span className="block h-5 w-48 bg-neutral-100 border-1 border-neutral-200 animate-pulse rounded-md" />
    </header>
  )
}

function EditProfile() {
  return (
    <Link
      href="/user/profile/edit"
      className="bg-primary/90 px-6 py-2 rounded-xl w-min whitespace-nowrap"
    >
      <span className="font-sora text-sm text-white font-light">
        Edit Profile
      </span>
    </Link>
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
