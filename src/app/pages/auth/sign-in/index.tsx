import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"

export function SignIn() {
  return (
    <section className="h-svh flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Sign In</Header.Title>
          <Header.Subtitle>Welcome back! Sign in to continue</Header.Subtitle>
        </Header.Root>
      </section>
    </section>
  )
}
