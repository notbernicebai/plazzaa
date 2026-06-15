import { Footer } from "@/components/footer"
import { Topbar } from "@/components/topbar"

export function Page({ children }: React.PropsWithChildren<{}>) {
  return (
    <section className="">
      <div className="min-h-svh flex flex-col gap-4">
        <Topbar />
        {children}
      </div>
      <Footer />
    </section>
  )
}
