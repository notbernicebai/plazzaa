import * as RD from "@/lib/remote-data"
import { useBusinesses } from "@/features/business/stores"
import * as Card from "@/components/business/card"
import { Topbar } from "@/components/topbar"

export function CardRedesign() {
  const businesses = useBusinesses()
  const business = RD.map(businesses, (businesses) => {
    // const id = "510fc058-49b7-457a-b436-6d0c4e9e581b"
    // const id = "bd84f76d-91e5-40ff-bedd-3bbdd549c00f"
    const id = "95d74a78-5935-4975-adeb-a297a354378c"
    return businesses.find((b) => b.id === id) ?? businesses[0]
  })

  return (
    <section className="min-h-svh">
      <Topbar />
      <div className="p-4 max-w-6xl mx-auto flex flex-col gap-8">
        <header className="flex flex-col justify-center pb-6">
          <h1 className="text-3xl text-center font-bold text-neutral-700 tracking-tight">
            Business Card <br />
          </h1>
          <span className="text-primary font-semibold text-lg text-center">
            {" "}
            Redesign
          </span>
        </header>

        {RD.fold3Unsafe(business, {
          onNone: () => (
            <div className="flex flex-col items-center justify-center p-20 gap-4">
              <div className="size-10 animate-spin border-4 border-primary border-t-transparent rounded-full" />
              <span className="text-neutral-400 font-medium">
                Fetching businesses...
              </span>
            </div>
          ),
          onSuccess: (business) => (
            <div className="flex flex-col items-center gap-4">
              {/* <Card.A key={0} business={business} /> */}
              <Card.B key={1} business={business} />
            </div>
          ),
        })}
      </div>
    </section>
  )
}
