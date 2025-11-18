import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"

export function RateUs() {
  return (
    <section className="h-screen flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-2 grow">
        <Header.Root>
          <Header.Title>Rate Us</Header.Title>
          <Header.Subtitle>
            Tell us what you think about Plazzaa!
          </Header.Subtitle>
        </Header.Root>
      </section>
    </section>
  )
}
