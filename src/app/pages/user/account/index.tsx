import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"

export function Account() {
  return (
    <section className="h-svh flex flex-col">
      <Topbar />
      <Scroll.Auto.Top />
      <Scroll.Button.Top />
    </section>
  )
}
