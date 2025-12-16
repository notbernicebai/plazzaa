import { Profile } from "./profile"
import { Onboarding } from "./onboarding"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"
import { Redirect } from "wouter"
import { useToken } from "@/stores/token"

export function User() {
  const [token] = useToken()

  if (token === null) {
    return <Redirect to="/auth/sign-in" replace />
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />
      <Scroll.Auto.Top />
      <Scroll.Button.Top />
    </section>
  )
}

User.Profile = Profile
User.Onboarding = Onboarding
