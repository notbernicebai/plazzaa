import { Topbar } from "@/components/topbar"
import { WithControls as Header } from "@/components/header"

import * as Scroll from "@/components/scroll"

export function MyPlazzaa() {
  return (
    <section className="relative flex flex-col">
      <Topbar />
      <Scroll.Button.Top />

      <section className="p-4 flex flex-col gap-2">
        <div className="flex flex-col justify-center items-center gap-2">
          <Header.Root>
            <Header.Content>
              <Header.Title>My Plazzaa</Header.Title>
              <Header.Subtitle>
                Your curated collection of favourite places
              </Header.Subtitle>
            </Header.Content>
          </Header.Root>
        </div>
      </section>
    </section>
  )
}
