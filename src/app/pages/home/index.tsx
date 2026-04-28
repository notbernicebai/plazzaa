import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import * as Logo from "@/components/logo"
import { Footer } from "@/components/footer"
import { NavigationMenu } from "@/components/nav-menu"
import { ICONS } from "@/config"

export function Home() {
  return (
    <>
      <nav className="h-14 bg-white border-b border-neutral-200 flex items-center justify-between px-4">
        <Logo.Root>
          <Logo.Icon bg="fill-primary" letter="fill-white" size="md" />
          <Logo.Text color="black" size="md" />
        </Logo.Root>

        <div className="flex item-center gap-2">
          <Wouter.Link href="/search">
            <Lucide.Search className="size-6 stroke-neutral-600" />
          </Wouter.Link>
          <NavigationMenu color="neutral" />
        </div>
      </nav>

      <main className="relative min-h-svh flex flex-col">
        <div className="flex flex-col gap-6 px-4 py-4 my-4">
          <div className="my-0">
            <h3 className="mb-4 text-neutral-700 group-data-active:text-primary text-xl font-bold">
              Find where to go
            </h3>

            <ul className="flex flex-row flex-wrap gap-y-2 gap-x-1 mb-2">
              {["Food", "Activities", "Beauty", "Stays", "Nightlife"].map(
                (item) => {
                  const Icon = ICONS[item] ?? ICONS["default"]
                  return (
                    <li key={item}>
                      <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                        <Icon className="stroke-neutral-600 size-5" />
                        <span className="text-sm text-neutral-600 font-bold">
                          {item}
                        </span>
                      </div>
                    </li>
                  )
                },
              )}
            </ul>
          </div>

          <Planning />

          <ShareYourExperience />
        </div>
      </main>
      <Footer />
    </>
  )
}

function Planning() {
  return (
    <article className="">
      <div className="rounded-xl border border-neutral-400 p-4 shadow-md">
        <div className="relative h-52 rounded-md bg-neutral-50 overflow-hidden mb-4">
          <img
            src={"/images/lagos.jpg"}
            className="size-full object-center object-cover absolute top-0 left-0"
          />
        </div>

        <div className="text-neutral-800 text-xl font-semibold mb-2">
          Planning something in <span className="">Lagos</span>?
        </div>

        <p className="mb-6 text-base text-neutral-600 font-medium">
          Pick your vibe, budget, and group size. We’ll find and compare the
          best spots across Lagos for you.
        </p>

        <div className="bg-black py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center">
          <span className="text-base text-white font-bold">Get Started</span>
        </div>
      </div>
    </article>
  )
}

function ShareYourExperience() {
  return (
    <article className="">
      <div className="border-0 border-neutral-400 rounded-xl p-6 bg-secondary">
        <p className="mb-6 text-base text-neutral-800 font-semibold">
          Tell us about your recent outing and stand a chance to win exciting
          rewards!
        </p>

        <button className="w-full bg-white py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center">
          <span className="text-base text-neutral-800 font-bold">
            Share Your Experience
          </span>
        </button>
      </div>
    </article>
  )
}
